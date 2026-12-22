// The hero water: two currents drawn over one photograph of waves. Grey runs
// right, red runs left, and they meet along a slanted seam. The opening uses
// the same water, held dark until the two halves of the wordmark join at HIT.

/** Seconds from the start of the opening to the moment the wordmark closes. */
const HIT = 0.9;
/** Seconds until the ripple has died away and the water is back to normal. */
const END = 3.2;
/** Where the red meets the grey, as a fraction of the hero's width. */
const SEAM = 0.56;

const VERTEX = `
attribute vec2 p;
varying vec2 v;
void main() {
  v = p * .5 + .5;
  gl_Position = vec4(p, 0., 1.);
}`;

const FRAGMENT = `
precision highp float;
varying vec2 v;
uniform sampler2D tex;
uniform vec2 res, ctr;
uniform vec3 ptr;
uniform float t, seam, gap, hit;

const float SOFT = .22, FLOW = 1.5, SWELL = 1.4, CREEP = .3;

float n(vec2 p) {
  return sin(p.x * 1.7 + sin(p.y * 2.3 + t * .21)) * .5 + sin(p.y * 3.1 - p.x * 1.3 + t * .17) * .5;
}
// Mirrored lookup, so the photograph has no visible edge.
float smp(vec2 q) {
  return texture2D(tex, abs(mod(q + 1., 2.) - 1.)).r;
}

void main() {
  float asp = res.x / res.y, wide = 1.5;
  vec2 q = v;
  vec2 uv = asp > wide ? vec2(q.x, .5 + (q.y - .5) * wide / asp * .94) : vec2(.5 + (q.x - .5) * asp / wide, q.y);
  float edge = q.x - (q.y - .5) / max(asp, 1.) - seam + .045 * sin(t * .35 + q.y * 3.);
  float side = smoothstep(-.35, .35, edge + n(q * 3.) * .06);
  uv += SWELL * vec2(n(uv * 4. + t * .05) * .006, n(uv.yx * 5. - t * .13) * .010);

  // The ripple that spreads from the ribbon when the wordmark closes.
  vec2 away = (q - ctr) * vec2(asp, 1.), lie = normalize(vec2(1., 1.));
  float far = length(vec2(dot(away, lie) * .55, dot(away, vec2(lie.y, -lie.x))));
  float land = smoothstep(0., .06, hit);
  float ring = land * exp(-pow((far - hit * 1.15) * 5., 2.)) * exp(-hit * 2.) * min(1., .15 + asp * .6);
  uv -= away / max(length(away), .02) * ring * .032;

  // Two copies of the flow, cross-faded, so it never visibly restarts.
  vec2 dir = mix(vec2(-1., .16), vec2(1., .12), side) * .075 * FLOW;
  float a = fract(t * .07), b = fract(t * .07 + .5);
  float l = mix(smp(uv + dir * (a - .5)), smp(uv + dir * (b - .5) + vec2(.013, .0)), abs(a - .5) * 2.);

  // How much red: it follows the crests and leans toward the pointer.
  float sf = SOFT * (1. + 2.2 * smoothstep(.42, .12, q.y));
  float f1 = sin(q.y * 31. + sin(q.x * 5. + t * .11) * 1.6 + t * .05), f2 = sin(q.y * 17. - q.x * 4. - t * .08);
  float finger = (max(f1, 0.) * .6 + max(f2, 0.) * .4) * (.65 + .35 * sin(t * .23 + q.y * 9.)) * smoothstep(.12, .6, l);
  vec2 lean = (q - ptr.xy) * vec2(asp, 1.);
  float m = smoothstep(-sf, sf, edge + finger * CREEP * .62 + .42 * ptr.z * exp(-dot(lean, lean) * 9.) * (.45 + l)
    - .05 * CREEP + (l - .35) * CREEP * .55 + n(q * vec2(4., 7.)) * .05 * CREEP);
  m *= 1. - .8 * smoothstep(.42, .75, l) * smoothstep(.05, .75, n(q * vec2(4., 9.) + vec2(t * .03, 3.)));

  // Light: brighter at the seam, dark in the gap while the opening waits.
  float meet = exp(-edge * edge * 60.) * .35;
  float shore = abs(edge) - gap + (l - .4) * .3 + n(q * vec2(3., 8.)) * .05;
  float glint = (ring * .7 + land * 1.1 * exp(-edge * edge * 40. - far * far * 5.) * exp(-hit * 3.4))
    * (1. - smoothstep(.74, .88, q.y));
  l *= 1. + meet;
  l += (1. - l) * l * glint * 1.5;
  l *= mix(.17, 1., smoothstep(-.12, .2, shore)) * (1. + .35 * exp(-shore * shore * 40.) * step(0., gap));

  vec3 grey = vec3(.93, .94, .96) * l;
  vec3 r = mix(vec3(.92, .0, .13), vec3(1., .62, .62), smoothstep(.72, 1., l)) * l * 1.25 + vec3(.05, .0, .008);
  vec3 col = grey * pow(1. - m, 1.7) + r * pow(m, .85);
  float strike = land * exp(-edge * edge * 90. - dot(away, away) * 9.) * exp(-hit * 7.)
    * (1. - smoothstep(.76, .88, q.y)) * smoothstep(-.17, -.07, away.y) * min(1., .4 + asp * .5);

  // Keep the middle and the navigation strip dark enough to read text on.
  vec2 d = (q - vec2(.5, .47)) * vec2(1.25, 1.9);
  col *= mix(.24, 1., smoothstep(.18, .95, length(d)));
  col *= 1. - .72 * smoothstep(.8, .97, q.y);
  col += vec3(1., .93, .92) * strike * smoothstep(.12, .7, l) * .75;
  gl_FragColor = vec4(min(col, .96), 1.);
}`;

const UNIFORMS = ["res", "ctr", "ptr", "t", "seam", "gap", "hit"] as const;

export type Water = {
  /** Resolves once the water can be drawn, or has failed and hidden itself. */
  ready: Promise<void>;
  setPlaying: (playing: boolean) => void;
  /**
   * Start the opening. x and y are where the ribbon closes, from 0 to 1. The
   * clock gives the seconds since the letters set off, so both stay together.
   */
  begin: (x: number, y: number, clock: () => number) => void;
  /** Skip to the end of the opening. */
  finish: () => void;
  destroy: () => void;
};

/**
 * Draws the water into `canvas`. Without WebGL the canvas hides itself and the
 * still photograph behind it shows instead.
 */
export function createWater(canvas: HTMLCanvasElement, src: string, waitForOpening: boolean): Water {
  const host = canvas.parentElement!;
  const cleanup = new AbortController();
  const { signal } = cleanup;
  const gl = canvas.getContext("webgl", { antialias: false });
  const at = {} as Record<(typeof UNIFORMS)[number], WebGLUniformLocation | null>;
  const pointer = { x: 0.5, y: 0.5, z: 0, toX: 0.5, toY: 0.5, toZ: 0 };

  let playing = true;
  let visible = true;
  let running = false;
  let loaded = false;
  let clock: (() => number) | null = null;
  let opening = waitForOpening ? 0 : END;
  let ribbon = [0.42, 0.65];
  let time = waitForOpening ? 0 : 3;
  let last = 0;
  let quality = 1;
  let slowFrames = 0;

  const compile = (type: number, source: string) => {
    const shader = gl!.createShader(type)!;
    gl!.shaderSource(shader, source);
    gl!.compileShader(shader);
    if (!gl!.getShaderParameter(shader, gl!.COMPILE_STATUS)) {
      throw new Error(gl!.getShaderInfoLog(shader) ?? "Shader failed to compile");
    }
    return shader;
  };

  const draw = () => {
    if (!gl || !loaded) return;
    const scale = Math.min(devicePixelRatio || 1, 1.5) * quality;
    const width = Math.floor(canvas.clientWidth * scale);
    const height = Math.floor(canvas.clientHeight * scale);
    if (!width || !height) return;
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }
    const sinceHit = opening - HIT;
    const after = Math.max(0, sinceHit);
    // The red starts where the ribbon closes, then settles at SEAM.
    const start = Math.min(SEAM, Math.max(0.2, ribbon[0] - (ribbon[1] - 0.5) / Math.max(width / height, 1)));
    const settled = 1 - (1 - Math.min(1, after / 1.9)) ** 3;
    gl.viewport(0, 0, width, height);
    gl.uniform2f(at.res, width, height);
    gl.uniform2f(at.ctr, ribbon[0], ribbon[1]);
    gl.uniform3f(at.ptr, pointer.x, pointer.y, pointer.z);
    gl.uniform1f(at.t, time);
    gl.uniform1f(at.seam, start + (SEAM - start) * settled);
    gl.uniform1f(at.gap, sinceHit < 0 ? 0.62 * (1 - (opening / HIT) ** 1.25) : -Math.min(1, after / 0.22) * 0.45);
    gl.uniform1f(at.hit, sinceHit < 0 || opening >= END ? -1 : sinceHit);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  const frame = (now: number) => {
    if (!playing || !visible || signal.aborted) {
      running = false;
      return;
    }
    // A frame can be stamped slightly before the moment run() was called.
    const dt = Math.min(0.05, Math.max(0, now - last) / 1000);
    last = now;
    // Drop the resolution when the device cannot keep up.
    slowFrames = dt >= 0.045 ? slowFrames + 1 : 0;
    if (slowFrames > 12 && quality > 0.4) {
      quality *= 0.7;
      slowFrames = 0;
    }
    if (!document.hidden) {
      if (clock && opening < END) opening = clock();
      const rush = opening >= END ? 0 : opening < HIT ? 5 - (3 * opening) / HIT : 2 * Math.exp(-(opening - HIT) * 3);
      time += dt * (opening >= END ? 1 : (1 + rush) * (canvas.width < canvas.height ? 0.5 : 1));
      const follow = 1 - Math.exp(-dt * 3);
      pointer.x += (pointer.toX - pointer.x) * follow;
      pointer.y += (pointer.toY - pointer.y) * follow;
      pointer.z += (pointer.toZ - pointer.z) * (1 - Math.exp(-dt * (pointer.toZ ? 1.4 : 0.55)));
      draw();
    }
    requestAnimationFrame(frame);
  };
  const run = () => {
    if (running || !playing || !visible || !loaded || signal.aborted) return;
    running = true;
    last = performance.now();
    requestAnimationFrame(frame);
  };

  // The red leans toward the pointer or finger, then drifts back.
  host.addEventListener(
    "pointermove",
    (e) => {
      const box = canvas.getBoundingClientRect();
      const x = (e.clientX - box.left) / box.width;
      const y = 1 - (e.clientY - box.top) / box.height;
      if (pointer.z < 0.02) Object.assign(pointer, { x, y });
      Object.assign(pointer, { toX: x, toY: y, toZ: 1 });
    },
    { passive: true, signal },
  );
  for (const name of ["pointerleave", "pointercancel", "pointerup"] as const) {
    host.addEventListener(
      name,
      (e) => {
        if (name !== "pointerup" || e.pointerType !== "mouse") pointer.toZ = 0;
      },
      { signal },
    );
  }

  const inView = new IntersectionObserver((entries) => {
    visible = entries[entries.length - 1].isIntersecting;
    run();
  });
  const resized = new ResizeObserver(draw);

  const ready = new Promise<void>((resolve) => {
    const giveUp = (error?: unknown) => {
      if (error) console.error(error);
      canvas.hidden = true;
      resolve();
    };
    if (!gl) return giveUp();
    try {
      const program = gl.createProgram()!;
      gl.attachShader(program, compile(gl.VERTEX_SHADER, VERTEX));
      gl.attachShader(program, compile(gl.FRAGMENT_SHADER, FRAGMENT));
      gl.linkProgram(program);
      gl.useProgram(program);
      // One triangle large enough to cover the whole canvas.
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      const position = gl.getAttribLocation(program, "p");
      gl.enableVertexAttribArray(position);
      gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
      for (const name of UNIFORMS) at[name] = gl.getUniformLocation(program, name);
    } catch (error) {
      return giveUp(error);
    }
    canvas.addEventListener("webglcontextlost", () => giveUp(), { signal });

    // Decoding from a blob happens off the main thread, so it does not hold up the page.
    const showPhotograph = async () => {
      const response = await fetch(src, { signal });
      if (!response.ok) throw new Error(`The water photograph did not load: ${response.status}`);
      const image = await createImageBitmap(await response.blob(), { imageOrientation: "flipY" });
      if (signal.aborted) return;
      gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, image);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      image.close();
      loaded = true;
      draw();
      run();
      resolve();
    };
    showPhotograph().catch((error) => {
      if (!signal.aborted) giveUp(error);
    });
    inView.observe(canvas);
    resized.observe(canvas);
  });

  return {
    ready,
    setPlaying(next) {
      playing = next;
      run();
    },
    begin(x, y, openingClock) {
      ribbon = [x, y];
      opening = 0;
      clock = openingClock;
      run();
    },
    finish() {
      opening = END;
      clock = null;
      draw();
    },
    destroy() {
      cleanup.abort();
      inView.disconnect();
      resized.disconnect();
    },
  };
}
