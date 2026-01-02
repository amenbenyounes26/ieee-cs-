import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Calendar, Users, Clock, MapPin, BookOpen, Star, ChevronRight, ExternalLink } from 'lucide-react';
import Layout from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useSite } from '@/contexts/SiteContext';

const Workshops = () => {
  const { workshops } = useSite();
  const [selectedWorkshop, setSelectedWorkshop] = useState<number | null>(null);

  const getStatusColor = (capacity: number, enrolled: number) => {
    const percentage = (enrolled / capacity) * 100;
    if (percentage >= 100) return 'bg-red-500/20 text-red-400';
    if (percentage >= 80) return 'bg-yellow-500/20 text-yellow-400';
    return 'bg-green-500/20 text-green-400';
  };

  const getStatusText = (capacity: number, enrolled: number) => {
    if (enrolled >= capacity) return 'Full';
    if (enrolled >= capacity * 0.8) return 'Almost Full';
    return 'Available';
  };

  return (
    <Layout>
      <section className="pt-44 pb-32 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="p-3 bg-primary rounded-xl">
                <BookOpen size={24} className="text-primary-foreground" />
              </div>
              <Badge variant="secondary" className="text-xs font-bold uppercase tracking-wider">
                Learning Hub
              </Badge>
            </div>
            <h1 className="text-5xl md:text-6xl font-black uppercase mb-6">Workshops</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Enhance your skills with our comprehensive workshop series. From beginner to advanced topics,
              join hands-on sessions led by industry experts.
            </p>
          </motion.div>

          {/* Workshops Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {workshops.map((workshop, index) => (
              <motion.div
                key={workshop.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="glass-card p-6 group hover:scale-105 transition-all duration-300"
              >
                <div className="relative mb-4">
                  <img
                    src={workshop.image}
                    alt={workshop.title}
                    className="w-full h-48 object-cover rounded-xl"
                  />
                  <div className="absolute top-4 right-4">
                    <Badge className={`text-xs font-bold ${getStatusColor(workshop.capacity, workshop.enrolled)}`}>
                      {getStatusText(workshop.capacity, workshop.enrolled)}
                    </Badge>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <h3 className="text-xl font-black uppercase mb-2 group-hover:text-primary transition-colors">
                      {workshop.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {workshop.description}
                    </p>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Calendar size={16} className="text-primary" />
                      <span>{workshop.date}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Users size={16} className="text-primary" />
                      <span>{workshop.instructor}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Clock size={16} className="text-primary" />
                      <span>{workshop.duration}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-border">
                    <div className="text-sm">
                      <span className="text-primary font-bold">{workshop.enrolled}</span>
                      <span className="text-muted-foreground">/{workshop.capacity} enrolled</span>
                    </div>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => setSelectedWorkshop(selectedWorkshop === workshop.id ? null : workshop.id)}
                      className="group-hover:bg-primary group-hover:text-primary-foreground transition-colors"
                    >
                      {selectedWorkshop === workshop.id ? 'Less Info' : 'More Info'}
                      <ChevronRight size={16} className="ml-1" />
                    </Button>
                  </div>

                  {selectedWorkshop === workshop.id && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="pt-4 border-t border-border space-y-3"
                    >
                      <div>
                        <h4 className="font-bold text-sm uppercase mb-2">Topics Covered:</h4>
                        <div className="flex flex-wrap gap-2">
                          {workshop.topics.map((topic, idx) => (
                            <Badge key={idx} variant="secondary" className="text-xs">
                              {topic}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      <Button
                        className="w-full glow-orange"
                        disabled={workshop.enrolled >= workshop.capacity}
                      >
                        {workshop.enrolled >= workshop.capacity ? 'Workshop Full' : 'Enroll Now'}
                        <ExternalLink size={16} className="ml-2" />
                      </Button>
                    </motion.div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>

          {workshops.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-16"
            >
              <BookOpen size={64} className="mx-auto text-muted-foreground mb-4" />
              <h3 className="text-2xl font-black uppercase mb-2">No Workshops Available</h3>
              <p className="text-muted-foreground">Check back soon for upcoming workshop sessions!</p>
            </motion.div>
          )}

          {/* Call to Action */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="text-center mt-16"
          >
            <div className="glass-card p-8 max-w-2xl mx-auto">
              <Star size={32} className="mx-auto text-primary mb-4" />
              <h3 className="text-2xl font-black uppercase mb-4">Want to Host a Workshop?</h3>
              <p className="text-muted-foreground mb-6">
                Have expertise in a specific technology or skill? We'd love to have you lead a workshop.
                Contact us to discuss partnership opportunities.
              </p>
              <Link to="/workshop-proposal">
                <Button className="glow-orange">
                  Get In Touch
                  <ExternalLink size={16} className="ml-2" />
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Workshops;
