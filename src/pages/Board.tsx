import { Github, Linkedin } from 'lucide-react';
import Layout from '@/components/layout/Layout';
import GlassCard from '@/components/ui/GlassCard';
import SectionHeader from '@/components/ui/SectionHeader';
import { useSite } from '@/contexts/SiteContext';
import { BoardMember } from '@/data/board';

const Board = () => {
  const { board } = useSite();
  return (
    <Layout>
      <section className="pt-44 pb-32 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <SectionHeader badgeText="The Architects" title="Meet The Board" centered />
          <p className="text-muted-foreground mt-6 max-w-2xl mx-auto">
            A passionate team dedicated to promoting tech culture and supporting students through their innovation journeys.
          </p>
        </div>

        <div className="flex gap-4 justify-center mb-16">
          <div className="p-6 bg-primary/10 rounded-2xl border border-primary/20 text-center">
            <div className="text-3xl font-black">500+</div>
            <div className="text-xs text-muted-foreground font-bold">MEMBERS</div>
          </div>
          <div className="p-6 bg-secondary rounded-2xl border border-border text-center">
            <div className="text-3xl font-black">2024</div>
            <div className="text-xs text-muted-foreground font-bold">EDITION</div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {board.map((member) => (
            <GlassCard key={member.id} className="p-8 flex flex-col items-center text-center">
              <div className="relative mb-6">
                <div className="absolute inset-0 bg-primary rounded-full blur-xl opacity-0 group-hover:opacity-40 transition-opacity" />
                <img src={member.img} alt={member.name} className="w-32 h-32 rounded-full relative z-10 border-2 border-primary p-1" />
              </div>
              <h4 className="text-xl font-black group-hover:text-primary transition-colors uppercase">{member.name}</h4>
              <p className="text-primary/80 font-bold text-xs uppercase tracking-tighter mb-4">{member.role}</p>
              <div className="flex gap-4">
                <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                  <Linkedin size={20} />
                </a>
                <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                  <Github size={20} />
                </a>
              </div>
            </GlassCard>
          ))}
        </div>
      </section>
    </Layout>
  );
};

export default Board;
