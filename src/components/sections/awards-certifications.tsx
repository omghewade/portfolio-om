import { AWARDS, CERTIFICATIONS } from "@/data/constants";
import { SectionHeader } from "./section-header";
import { cn } from "@/lib/utils";
import SectionWrapper from "../ui/section-wrapper";
import { motion } from "motion/react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Trophy, Award as CertIcon } from "lucide-react";

const AwardsCertificationsSection = () => {
  return (
    <SectionWrapper
      id="achievements"
      className="flex flex-col items-center justify-center min-h-screen py-20"
    >
      <div className="w-full max-w-6xl px-4 md:px-8 mx-auto">
        <SectionHeader
          id="achievements"
          title="Recognition"
          desc="Awards, Achievements, and Certifications."
          className="mb-12 md:mb-20 mt-0"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
          {/* Awards/Achievements Column */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            viewport={{ once: true, margin: "-50px" }}
            className="space-y-6"
          >
            <div className="flex items-center gap-3 mb-6">
              <Trophy className="w-8 h-8 text-yellow-500 animate-pulse" />
              <h3 className="text-2xl font-bold font-display text-slate-800 dark:text-zinc-100">
                Awards & Achievements
              </h3>
            </div>

            <div className="space-y-4">
              {AWARDS.map((award, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  viewport={{ once: true }}
                >
                  <Card className="bg-card text-card-foreground border-border hover:border-primary/20 transition-all duration-300 shadow-sm hover:shadow-md hover:-translate-y-0.5">
                    <CardHeader className="p-4 flex flex-row items-center justify-between gap-4">
                      <div className="space-y-1">
                        <CardTitle className="text-base font-semibold text-slate-800 dark:text-zinc-100">
                          {award.title}
                        </CardTitle>
                        <p className="text-xs text-muted-foreground font-mono">
                          {award.competition}
                        </p>
                      </div>
                      <span className="shrink-0 bg-yellow-500/10 text-yellow-600 dark:text-yellow-400 font-mono text-xs px-2.5 py-1 rounded-full font-semibold">
                        {award.year}
                      </span>
                    </CardHeader>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Certifications Column */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            viewport={{ once: true, margin: "-50px" }}
            className="space-y-6"
          >
            <div className="flex items-center gap-3 mb-6">
              <CertIcon className="w-8 h-8 text-blue-500" />
              <h3 className="text-2xl font-bold font-display text-slate-800 dark:text-zinc-100">
                Certifications
              </h3>
            </div>

            <div className="space-y-4">
              {CERTIFICATIONS.map((cert, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  viewport={{ once: true }}
                >
                  <Card className="bg-card text-card-foreground border-border hover:border-primary/20 transition-all duration-300 shadow-sm hover:shadow-md hover:-translate-y-0.5">
                    <CardHeader className="p-4 flex flex-row items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-600 dark:text-blue-400 shrink-0">
                        <CertIcon className="w-5 h-5" />
                      </div>
                      <div>
                        <CardTitle className="text-base font-semibold text-slate-800 dark:text-zinc-100">
                          {cert.title}
                        </CardTitle>
                        <p className="text-xs text-muted-foreground font-mono">
                          Verified Professional
                        </p>
                      </div>
                    </CardHeader>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default AwardsCertificationsSection;
