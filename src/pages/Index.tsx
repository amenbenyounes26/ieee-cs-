import { Link } from 'react-router-dom';
import { Zap, ArrowRight, Layers, ExternalLink, Calendar, ChevronRight, Github, Linkedin, Award, BookOpen } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Layout from '@/components/layout/Layout';
import GlassCard from '@/components/ui/GlassCard';
import SectionHeader from '@/components/ui/SectionHeader';
import { useSite } from '@/contexts/SiteContext';

const Index = () => {
  const { projects, events, board, workshops, hackathons, siteInfo } = useSite();
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative pt-44 pb-32 px-6 flex flex-col items-center justify-center min-h-screen overflow-hidden">
        <div className="relative z-10 max-w-5xl text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-widest mb-8 animate-bounce">
            <Zap size={14} /> {siteInfo.tagline}
          </div>
          <h1 className="text-5xl md:text-8xl font-black leading-tight tracking-tighter mb-8 text-gradient">
            {siteInfo.name.split(' ').slice(0, -2).join(' ')} <br /> <span className="text-primary glow-text">{siteInfo.name.split(' ').slice(-2).join(' ')}</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-12 leading-relaxed">
            {siteInfo.description.substring(0, 150)}...
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <Button asChild size="lg" className="glow-orange text-lg px-8 py-6 rounded-2xl font-black group">
              <Link to="/projects">
                Discover Our Projects <ArrowRight className="ml-2 group-hover:translate-x-2 transition-transform" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="text-lg px-8 py-6 rounded-2xl font-black bg-secondary/50 border-border hover:bg-secondary">
              <Link to="/events">View Events</Link>
            </Button>
          </div>
        </div>

        {/* Decorative circles */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] opacity-20 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 w-full h-full border border-dashed border-primary rounded-full animate-spin-slow" />
          <div className="absolute top-1/2 left-1/2 w-[70%] h-[70%] border border-primary/30 rounded-full animate-spin-slow-reverse" />
        </div>
      </section>

      {/* Projects Preview */}
      <section className="py-32 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <SectionHeader badge={<Layers size={20} />} badgeText="Technical Showcase" title="Flagship Projects" />
          <Link to="/projects" className="text-primary font-bold hover:underline flex items-center gap-2">
            View All <ExternalLink size={18} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {projects.slice(0, 3).map((project) => (
            <GlassCard key={project.id} className="overflow-hidden flex flex-col">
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

      {/* Events Preview */}
      <section className="py-32 px-6 bg-gradient-to-b from-transparent via-primary/5 to-transparent">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <SectionHeader badgeText="Chapter Timeline" title="Upcoming Events" centered />
            <Link to="/events" className="text-primary font-bold hover:underline flex items-center gap-2">
              View All <ExternalLink size={18} />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6">
            {events.slice(0, 2).map((event) => (
              <div key={event.id} className="group flex flex-col md:flex-row items-center gap-8 p-8 glass-card transition-all hover:translate-x-2">
                <div className="flex flex-col items-center justify-center bg-primary p-6 rounded-2xl min-w-[120px] shadow-lg shadow-primary/30">
                  <span className="text-3xl font-black leading-none text-primary-foreground">{event.date.split(' ')[1]}</span>
                  <span className="text-sm font-bold opacity-80 uppercase text-primary-foreground">{event.date.split(' ')[0]}</span>
                </div>
                <div className="flex-grow text-center md:text-left">
                  <div className="text-primary font-bold text-xs uppercase mb-2 tracking-widest">{event.type}</div>
                  <h3 className="text-2xl font-black mb-2">{event.title}</h3>
                  <div className="flex items-center justify-center md:justify-start gap-4 text-muted-foreground text-sm">
                    <span className="flex items-center gap-1"><Calendar size={14} /> {event.location}</span>
                    <span className={`flex items-center gap-1 ${event.status === 'Full' ? 'text-destructive' : 'text-green-400'}`}>
                      <div className={`w-2 h-2 rounded-full ${event.status === 'Full' ? 'bg-destructive' : 'bg-green-400'}`} /> {event.status}
                    </span>
                  </div>
                </div>
                <Button variant="outline" className="uppercase text-sm tracking-widest">
                  Register
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Board Preview */}
      <section className="py-32 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center gap-16">
          <div className="md:w-1/3">
            <SectionHeader badgeText="The Architects" title="The Board" />
            <p className="text-muted-foreground mb-8 leading-relaxed mt-6">
              A passionate team dedicated to promoting tech culture and supporting students through their innovation journeys.
            </p>
            <div className="flex gap-4">
              <div className="p-4 bg-primary/10 rounded-2xl border border-primary/20">
                <div className="text-2xl font-black">500+</div>
                <div className="text-xs text-muted-foreground font-bold">MEMBERS</div>
              </div>
              <div className="p-4 bg-secondary rounded-2xl border border-border">
                <div className="text-2xl font-black">2024</div>
                <div className="text-xs text-muted-foreground font-bold">EDITION</div>
              </div>
            </div>
            <Link to="/board" className="mt-8 inline-flex text-primary font-bold hover:underline items-center gap-2">
              Meet the team <ArrowRight size={18} />
            </Link>
          </div>

          <div className="md:w-2/3 grid grid-cols-2 gap-6">
            {board.map((member) => (
              <GlassCard key={member.id} className="p-6 flex flex-col items-center text-center">
                <div className="relative mb-6">
                  <div className="absolute inset-0 bg-primary rounded-full blur-xl opacity-0 group-hover:opacity-40 transition-opacity" />
                  <img src={member.img} alt={member.name} className="w-24 h-24 rounded-full relative z-10 border-2 border-primary p-1" />
                </div>
                <h4 className="text-xl font-black group-hover:text-primary transition-colors uppercase">{member.name}</h4>
                <p className="text-primary/80 font-bold text-xs uppercase tracking-tighter mb-4">{member.role}</p>
                <div className="flex gap-3">
                  <Linkedin size={18} className="text-muted-foreground hover:text-foreground cursor-pointer transition-colors" />
                  <Github size={18} className="text-muted-foreground hover:text-foreground cursor-pointer transition-colors" />
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { label: "Active Members", val: "500+" },
            { label: "Lines of Code", val: "2.4M" },
            { label: "Open Source Projects", val: "42" },
            { label: "Hackathons", val: "12" }
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <div className="text-4xl md:text-5xl font-black text-primary mb-2">{stat.val}</div>
              <div className="text-xs font-bold text-muted-foreground uppercase tracking-widest">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>
    </Layout>
  );
};

export default Index;
