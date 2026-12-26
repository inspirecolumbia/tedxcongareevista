import { motion } from "motion/react";
import { Mail } from "lucide-react";
import "./AboutPage.css";
import "./NewsPage.css";

import { SPONSORS_2026 } from "../data/sponsors";

export function SponsorsPage() {
  const email = "sponsorships@tedxcongareevista.com";

  return (
    <div className="min-h-screen bg-transparent">
      {/* Header */}
      <section className="about-hero news-hero">
        <div className="max-w-7xl mx-auto text-center px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="about-hero-title">
              Our Sponsors
            </h1>
            <p className="about-hero-subtitle">
              Thank you to our generous partners who made TEDxCongaree Vista possible
            </p>
          </motion.div>
        </div>
      </section>

      {/* Sponsor Tiers */}
      <section className="py-12 px-4 pb-20">
        <div className="max-w-7xl mx-auto space-y-16">
          {SPONSORS_2026.map((tier, tierIndex) => (
            <motion.div
              key={tier.tier}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 * tierIndex, duration: 0.6 }}
            >
              <div className="flex items-center justify-center gap-3 mb-8">
                <h2 className="text-3xl md:text-4xl text-center text-black">{tier.tier}</h2>
              </div>
              {/* Sponsor Grid */}
              <div
                className={
                  tier.bare
                    ? "flex flex-wrap justify-center gap-6"
                    : "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 justify-center"
                }
              >
                {tier.sponsors.map((sponsor, index) => (
                  <motion.a
                    key={`${tier.tier}-${sponsor.name}`}
                    href={sponsor.href}
                    target="_blank"
                    rel="noreferrer"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.1 * index, duration: 0.6 }}
                    whileHover={{ y: -8 }}
                    // h-[200px]/w-[280px] and object-contain aren't in the
                    // precompiled Tailwind build, so the bare variant uses
                    // inline styles instead.
                    style={
                      tier.bare
                        ? { height: "260px", width: "380px" }
                        : undefined
                    }
                    className={
                      tier.bare
                        ? "flex items-center justify-center transition-all"
                        : `
                      bg-white
                      border border-gray-200
                      rounded-xl
                      h-[200px] w-[200px]
                      flex items-center justify-center
                      shadow-sm hover:shadow-md
                      transition-all
                    `
                    }
                  >
                    <div className="w-70 h-70 flex items-center justify-center">
                      <img
                        src={sponsor.logo}
                        alt={sponsor.name}
                        className={`w-full h-full ${tier.bare ? "" : "object-cover"}`}
                        style={tier.bare ? { objectFit: "contain" } : undefined}
                        loading="lazy"
                      />
                    </div>
                  </motion.a>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Become a Sponsor */}
      <section className="py-20 px-4 bg-gradient-to-b from-gray-50 to-gray-100">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto text-center"
        >
          <h2 className="text-4xl md:text-5xl mb-6 text-black">
            Become a <span className="text-[#E62B1E]">Sponsor</span>
          </h2>
          <p className="text-xl text-gray-600 mb-10">
            Partner with us to amplify ideas worth spreading and make a lasting impact in our community
          </p>
          <div className="mt-8 flex flex-col items-center gap-4">
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center justify-center px-10 py-4 bg-[#E62B1E] text-white rounded-full hover:bg-[#CC2619] transition-colors"
              href="https://drive.google.com/file/d/1W9mbkAPoluSqgIxdvHNCxzdjsKxX8aPG/view"
              target="_blank"
              rel="noreferrer"
            >
              Sponsorship Opportunities
            </motion.a>
            <a
              href={`mailto:${email}`}
              className="email-btn inline-flex items-center justify-center gap-2 border border-gray-200 text-black hover:bg-gray-50"
            >
              <Mail size={18} /> Email Us
            </a>
          </div>
        </motion.div>
      </section>
    </div>
  );
}