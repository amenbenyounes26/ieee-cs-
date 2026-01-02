import { Calendar } from 'lucide-react';
import Layout from '@/components/layout/Layout';
import SectionHeader from '@/components/ui/SectionHeader';
import { Button } from '@/components/ui/button';
import { useSite } from '@/contexts/SiteContext';
import { Event } from '@/data/events';

const Events = () => {
  const { events } = useSite();
  return (
    <Layout>
      <section className="pt-44 pb-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <SectionHeader badgeText="Chapter Timeline" title="All Events" centered />
            <p className="text-muted-foreground mt-6 max-w-2xl mx-auto">
              Join our hackathons, workshops, and tech talks. Connect with fellow developers and expand your skills.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6">
            {events.map((event) => (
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
                <Button 
                  variant="outline" 
                  className="uppercase text-sm tracking-widest"
                  disabled={event.status === 'Full'}
                >
                  {event.status === 'Full' ? 'Sold Out' : 'Register'}
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Events;
