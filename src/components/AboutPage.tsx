// AboutPage.tsx
import { useMemo, useState } from "react";
import { motion } from "motion/react";
import { ArrowRight, Mail } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import "./AboutPage.css";
import "./NewsPage.css";

import { teamMembers, type TeamMember } from "../data/team";

export function AboutPage() {

  const volunteerFormUrl =
    "https://docs.google.com/forms/d/e/1FAIpQLScFrVyPWl-e2bKzhG4zqqTGjCIn4XrtUKUvkGjOpkvb5qpxUg/viewform?pli=1";

  const teamEmail = "info@tedxcongareevista.com";

  const whyTedxCopy = `TEDxCongaree Vista reflects not just the location of Columbia, but a spirit of connection, creativity, and growth that aligns with the mission of TEDx. Our theme, “ChangeMakers,” showcases local visionaries already making a difference and transforming Columbia through health education, innovative research, tech startups, or grassroots initiatives. We’re spotlighting community-driven ideas that have shown real impact and carry a clear vision for the future.

The name reflects both the cultural identity and geographic heart of Columbia, South Carolina. Together, they symbolize a spirit of connection, progress, and innovation.

TEDxCongaree Vista will expose attendees to new ways of thinking, unique viewpoints, and an interactive atmosphere filled with rich dialogue and activity. We aim to feature thought leaders from diverse fields and foster meaningful exchanges not only between speakers and the audience, but also among community members themselves.

By sharing ideas in this powerful and collaborative format, we will spark local and personal transformation, inspire change across communities, and celebrate how far we’ve come and where we’re going. By supporting us, you become part of a global movement while helping build something deeply local and lasting. You're not just funding a single event, you’re investing in a platform for innovation, inclusion, and impact.

Help us bring the most meaningful TEDx experience to life in the heart of Columbia. TEDxCongaree Vista is more than an event. It’s a reflection of who we are, and who we have the potential to become.

Let’s create something powerful, together.`;

  return (
    <div className="min-h-screen bg-transparent">
      {/* HERO / WHY TEDX */}
      <section className="about-hero news-hero">
        <div className="max-w-7xl mx-auto text-center px-4">
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <h1 className="about-hero-title">
              Why TEDxCongaree Vista?
            </h1>
            <p className="about-hero-subtitle">
              A locally organized event bringing together our community to share ideas worth spreading
            </p>

            <div className="about-hero-divider" />

            <div className="about-hero-copy">
              {whyTedxCopy}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl mb-6 text-black">Our Organizing Team</h2>
          </motion.div>

          <TeamGridSpeakerStyle teamMembers={teamMembers} />
        </div>
      </section>

      {/* Volunteers CTA + Nonprofit Info */}
      <section className="py-20 px-4 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="volunteer-section"
          >
            <div className="volunteer-card rounded-2xl border border-gray-200 bg-white">
              <h2 className="text-3xl md:text-4xl mb-4 text-black">
                Join us as a <span className="text-[#E62B1E]">Volunteer</span> or <span className="text-[#E62B1E]">Emcee</span>
              </h2>
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                We are looking for additional volunteers and emcees to join our team for the day of the event!
                If you are interested in either of these, please fill out this form.
              </p>

              <div className="button-group">
                <a
                  href={volunteerFormUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="volunteer-form-btn bg-[#E62B1E] text-white"
                >
                  Volunteer / Emcee Form <ArrowRight size={18} />
                </a>
                <a
                  href={`mailto:${teamEmail}`}
                  className="email-btn border-gray-200 text-black hover:bg-gray-50"
                >
                  <Mail size={18} /> Email Us
                </a>
              </div>

              <p className="email-text text-base text-gray-600">
                With questions, please email{" "}
                <a className="text-[#E62B1E] font-semibold" href={`mailto:${teamEmail}`}>
                  {teamEmail}
                </a>
                .
              </p>
            </div>

            <div className="nonprofit-card rounded-2xl border border-gray-200 bg-white">
              <h3 className="text-2xl md:text-3xl mb-4 text-black">A 100% volunteer-driven nonprofit</h3>
              <p className="text-lg text-gray-700 leading-relaxed">
                TEDxCongaree Vista was operated by Inspire Columbia, a South Carolina 501(c)3 nonprofit and 100% volunteer-driven
                organization. Our team dedicates time, energy, and creativity to build a platform that brings people together
                through the power of change. Funds raised through sponsorships and ticket sales stay right here in the local
                community, helping cover essential costs like printing, signage, promotion, audio/visual needs, food, and venue
                expenses.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* TED Info */}
      <section className="py-20 px-4 bg-gradient-to-b from-gray-50 to-gray-100">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          <h2 className="text-4xl md:text-5xl mb-8 text-center text-black">
            About <span className="text-[#E62B1E]">TEDx</span>
          </h2>
          <div className="space-y-6 text-lg text-gray-600 leading-relaxed">
            <p>
              In the spirit of ideas worth spreading, TEDx is a program of local, self-organized events that bring people together
              to share a TED-like experience. At a TEDx event, TED Talks video and live speakers combine to spark deep discussion
              and connection.
            </p>
            <p>
              These local, self-organized events are branded TEDx, where x = independently organized TED event.
                The TED Conference provides general guidance for the TEDx program, but individual TEDx events are self-organized.
            </p>
            <p className="text-center pt-6">
              <span className="text-black">
                TED is a nonprofit organization devoted to Ideas Worth Spreading, usually in the form of short, powerful talks
                (18 minutes or fewer).
              </span>
            </p>
          </div>
        </motion.div>
      </section>
    </div>
  );
}

/**
 * Team grid styled like SpeakersPage:
 * - Large square photo cards
 * - Hover overlay treatment
 * - Click to expand bio below card (push mode)
 */
function TeamGridSpeakerStyle({ teamMembers }: { teamMembers: TeamMember[] }) {
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  const columns = useMemo(() => {
    const cols: TeamMember[][] = [[], [], []];
    teamMembers.forEach((m, i) => cols[i % 3].push(m));
    return cols;
  }, [teamMembers]);

  const absIndexMap = useMemo(() => {
    const colBuckets: number[][] = [[], [], []];
    for (let i = 0; i < teamMembers.length; i++) colBuckets[i % 3].push(i);
    return colBuckets;
  }, [teamMembers]);

  const getAbsoluteIndex = (colIndex: number, rowIndex: number) => absIndexMap[colIndex][rowIndex];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
      {columns.map((col, colIndex) => (
        <div key={colIndex} className="flex flex-col gap-8 relative">
          {col.map((member, rowIndex) => {
            const absoluteIndex = getAbsoluteIndex(colIndex, rowIndex);
            const isActive = activeIdx === absoluteIndex;

            return (
              <div key={member.name} className="group">
                {/* Card */}
                <motion.button
                  type="button"
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45 }}
                  whileHover={{ y: -8 }}
                  onClick={() => setActiveIdx(isActive ? null : absoluteIndex)}
                  className="w-full text-left outline-none"
                  aria-expanded={isActive}
                >
                  <div className="relative overflow-hidden rounded-2xl bg-gray-100 aspect-square mb-4">
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.6 }}
                      className="w-full h-full rounded-xl overflow-hidden"
                    >
                      <ImageWithFallback
                        src={member.photoUrl || ""}
                        alt={member.name}
                        className="w-full h-full object-cover object-top"
                      />
                    </motion.div>

                    {/* Hover overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="absolute bottom-0 left-0 right-0 p-6">
                        <p className="text-white text-lg font-bold leading-snug line-clamp-2">{member.name}</p>
                        <div className="my-3 h-px w-16 bg-gradient-to-r from-white/0 via-white/60 to-white/0" />
                        <p className="pl-4 border-l-2 border-white/40 text-white/90 text-sm leading-relaxed line-clamp-2">
                          {member.role}
                        </p>
                      </div>
                    </div>
                  </div>

                  <h3 className="text-lg font-bold text-gray-900">{member.name}</h3>
                  <p className="mt-1 text-sm text-gray-600">{member.role}</p>
                </motion.button>

                {/* Inline Bio (push) */}
                <motion.div
                  initial={false}
                  animate={{
                    height: isActive ? "auto" : 0,
                    opacity: isActive ? 1 : 0,
                    marginTop: isActive ? 10 : 0,
                  }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                  className="overflow-hidden"
                >
                  <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                    <h4 className="text-lg font-semibold text-black">{member.name}</h4>
                    <p className="text-[#E62B1E] font-medium mb-3">{member.role}</p>
                    <p className="text-base text-gray-700 whitespace-pre-line leading-relaxed">
                      {member.bio}
                    </p>
                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
}