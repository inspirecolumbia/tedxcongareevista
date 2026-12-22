import { useState } from "react";
import { motion } from "motion/react";
import { Play } from "lucide-react";
import { allSpeakers, getYouTubeId, type Speaker } from "../data/sessions";
import { VideoModal } from "./VideoModal";
import "./Marquee.css";

// The in-page player is a desktop-only feature. We gate it on device type
// (touch-primary = phone/tablet), NOT window width, so a desktop user keeps the
// full preview no matter how narrow they drag the window.
const MOBILE_QUERY = "(hover: none) and (pointer: coarse)";

type TalkTileProps = { speaker: Speaker; onOpen: () => void; tabIndex?: number };

export function TalkTile({ speaker, onOpen, tabIndex }: TalkTileProps) {
  const id = getYouTubeId(speaker.youtubeUrl);
  return (
    <button
      type="button"
      onClick={onOpen}
      tabIndex={tabIndex}
      className="mq-tile group"
      aria-label={`Watch ${speaker.name}'s talk: ${speaker.title}`}
    >
      <div className="mq-thumb">
        <img
          src={id ? `https://img.youtube.com/vi/${id}/hqdefault.jpg` : speaker.image}
          alt={speaker.title}
          loading="lazy"
        />
        <div className="mq-thumb-overlay" />
        <span className="mq-play" aria-hidden="true">
          <Play size={16} />
        </span>
      </div>
      <p className="mq-caption">{speaker.title}</p>
      <p className="mq-speaker">{speaker.name}</p>
    </button>
  );
}

/** Opens talks, and returns the player to render once beside the tiles. */
export function useTalkPlayer() {
  // Index into allSpeakers of the talk playing in the modal (null = closed).
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  // Mobile/tablet opens the YouTube video in a new tab; desktop opens the modal.
  const openTalk = (speakerIndex: number) => {
    if (window.matchMedia(MOBILE_QUERY).matches) {
      window.open(allSpeakers[speakerIndex].youtubeUrl, "_blank", "noopener,noreferrer");
    } else {
      setActiveIndex(speakerIndex);
    }
  };

  const player = (
    <VideoModal
      speakers={allSpeakers}
      activeIndex={activeIndex}
      onSelect={setActiveIndex}
      onClose={() => setActiveIndex(null)}
    />
  );

  return { openTalk, player };
}

export function VideoMarquee() {
  const { openTalk, player } = useTalkPlayer();

  // Render the list twice so the track can loop seamlessly.
  const tiles = [...allSpeakers, ...allSpeakers];

  return (
    <>
      <div className="mq-viewport">
        <motion.div
          className="mq-track"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 165, ease: "linear", repeat: Infinity }}
        >
          {tiles.map((speaker, i) => {
            // The track is doubled, so map the tile back to its speaker index.
            const speakerIndex = i % allSpeakers.length;
            return (
              <TalkTile
                key={`${speaker.name}-${i}`}
                speaker={speaker}
                onOpen={() => openTalk(speakerIndex)}
              />
            );
          })}
        </motion.div>
      </div>

      {player}
    </>
  );
}
