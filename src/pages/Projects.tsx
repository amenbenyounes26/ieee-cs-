import { useState } from 'react';
import { Layers, ChevronRight, ArrowRight, X } from 'lucide-react';
import Layout from '@/components/layout/Layout';
import GlassCard from '@/components/ui/GlassCard';
import SectionHeader from '@/components/ui/SectionHeader';
import { Button } from '@/components/ui/button';
import { useSite } from '@/contexts/SiteContext';
import { Project } from '@/data/projects';

const Projects = () => {
  const { projects } = useSite();
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <Layout>
      <section className="pt-44 pb-32 px-6 max-w-7xl mx-auto">
        <div className="mb-16">
          <SectionHeader badge={<Layers size={20} />} badgeText="Technical Showcase" title="Our Projects" />
          <p className="text-muted-foreground mt-6 max-w-2xl">
            Explore the innovative projects built by our community. From AI to blockchain, we push the boundaries of technology.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <GlassCard key={project.id} className="overflow-hidden flex flex-col" onClick={() => setSelectedProject(project)}>
              <div className="relative h-64 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-60" />
                <div className="absolute bottom-4 left-4">
                  <span className="bg-primary text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full text-primary-foreground">
                    {project.category}
                  </span>
                </div>
              </div>
              <div className="p-8 flex-grow">
                <h3 className="text-2xl font-black mb-3 group-hover:text-primary transition-colors uppercase">{project.title}</h3>
                <p className="text-muted-foreground text-sm mb-6 line-clamp-2">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map(t => (
                    <span key={t} className="text-[10px] font-bold text-primary/60 border border-primary/20 px-2 py-1 rounded-md">{t}</span>
                  ))}
                </div>
                <div className="pt-4 border-t border-border flex justify-between items-center text-primary font-bold text-sm">
                  DETAILS <ChevronRight size={16} />
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </section>

      {/* Project Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 backdrop-blur-2xl bg-background/80">
          <div className="bg-card border border-border rounded-[32px] max-w-2xl w-full overflow-hidden shadow-2xl animate-scale-in">
            <div className="h-64 relative">
              <img src={selectedProject.image} alt={selectedProject.title} className="w-full h-full object-cover" />
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 bg-background/50 backdrop-blur-md p-2 rounded-full hover:bg-primary transition-colors"
              >
                <X size={20} />
              </button>
            </div>
            <div className="p-8">
              <div className="text-primary text-xs font-bold uppercase tracking-widest mb-2">{selectedProject.category}</div>
              <h3 className="text-4xl font-black mb-4 uppercase">{selectedProject.title}</h3>
              <p className="text-muted-foreground mb-6 leading-relaxed">{selectedProject.description}</p>
              <div className="flex flex-wrap gap-2 mb-8">
                {selectedProject.tech.map(t => (
                  <span key={t} className="px-3 py-1 bg-secondary rounded-lg border border-border text-xs text-primary font-bold uppercase">{t}</span>
                ))}
              </div>
              <Button className="w-full py-6 font-black uppercase tracking-widest glow-orange">
                View Repository <ArrowRight className="ml-2" />
              </Button>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
};

export default Projects;
