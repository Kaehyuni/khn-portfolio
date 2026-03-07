import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Film, Sparkles, Palette, GraduationCap, Music } from "lucide-react";

const categories = [
  { id: "videography", label: "Videography / Film", icon: Film },
  { id: "motion", label: "Motion Graphics", icon: Sparkles },
  { id: "animation", label: "Animations", icon: Palette },
  { id: "class", label: "Class Projects", icon: GraduationCap },
  { id: "recording", label: "Recording Engineering", icon: Music },
];

const placeholderProjects: Record<string, { title: string; description: string }[]> = {
  videography: [
    { title: "Short Film — Echoes", description: "A narrative short exploring identity through light and shadow." },
    { title: "Music Video — Drift", description: "Cinematic music video with dynamic camera work and color grading." },
    { title: "Documentary — Sound & Vision", description: "A documentary on the intersection of music and visual art." },
  ],
  motion: [
    { title: "Brand Intro — Pulse", description: "Kinetic typography and logo reveal for a tech startup." },
    { title: "Lyric Video — Waves", description: "Animated lyric video with fluid motion and vibrant colors." },
    { title: "Social Media Pack", description: "Animated templates and motion graphics for digital campaigns." },
  ],
  animation: [
    { title: "2D Character Animation", description: "Frame-by-frame character animation for a short story." },
    { title: "Abstract Loop — Flow", description: "Seamless looping abstract animation exploring form and color." },
    { title: "Explainer Video", description: "Animated explainer for an education platform." },
  ],
  class: [
    { title: "Typography Study", description: "Experimental typography project exploring type as image." },
    { title: "Interactive Design Prototype", description: "UX/UI prototype for a music streaming concept." },
    { title: "Color Theory Exploration", description: "Visual study on color relationships and perception." },
  ],
  recording: [
    { title: "Live Session — Acoustic Set", description: "Multi-track recording and mix of a live acoustic performance." },
    { title: "Podcast Production", description: "Full production pipeline for a creative podcast series." },
    { title: "Sound Design Reel", description: "Original sound design for short films and animations." },
  ],
};

const ProjectsSection = () => {
  const [active, setActive] = useState("videography");

  return (
    <section id="projects" className="relative py-28 bg-gradient-section">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-heading text-4xl sm:text-5xl font-bold text-gradient mb-4">Projects</h2>
          <p className="text-muted-foreground font-body max-w-lg mx-auto">
            A curated selection of creative work across media, design, and sound.
          </p>
        </motion.div>

        {/* Category tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-14"
        >
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isActive = active === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActive(cat.id)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full font-body text-sm transition-all duration-300 ${
                  isActive
                    ? "bg-primary text-primary-foreground shadow-[0_0_20px_-4px_hsl(213_94%_58%/0.4)]"
                    : "bg-secondary text-secondary-foreground hover:bg-secondary/80 hover:text-foreground"
                }`}
              >
                <Icon size={16} />
                <span className="hidden sm:inline">{cat.label}</span>
              </button>
            );
          })}
        </motion.div>

        {/* Project cards */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {placeholderProjects[active]?.map((project, i) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1, duration: 0.4 }}
                className="group relative rounded-xl overflow-hidden glass glass-hover card-shine cursor-pointer transition-all duration-500"
              >
                {/* Placeholder thumbnail */}
                <div className="h-48 bg-gradient-to-br from-secondary to-muted relative overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center text-muted-foreground/30">
                    {(() => {
                      const Cat = categories.find(c => c.id === active)?.icon;
                      return Cat ? <Cat size={48} /> : null;
                    })()}
                  </div>
                  <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/10 transition-colors duration-500" />
                </div>

                <div className="p-6">
                  <h3 className="font-heading text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors duration-300">
                    {project.title}
                  </h3>
                  <p className="font-body text-sm text-muted-foreground leading-relaxed">
                    {project.description}
                  </p>
                </div>

                {/* Bottom glow on hover */}
                <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/0 to-transparent group-hover:via-primary/60 transition-all duration-500" />
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default ProjectsSection;
