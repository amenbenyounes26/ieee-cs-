import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, BookOpen, User, Mail, MessageSquare, Lightbulb, Target, Users, Clock } from 'lucide-react';
import Layout from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';

const WorkshopProposal = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    expertise: '',
    workshopTitle: '',
    description: '',
    duration: '',
    targetAudience: '',
    learningObjectives: '',
    prerequisites: '',
    materials: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Here you would typically send the data to your backend
    console.log('Workshop Proposal Submitted:', formData);

    toast({
      title: "Proposal Submitted!",
      description: "Thank you for your workshop proposal. We'll review it and get back to you soon.",
    });

    // Reset form
    setFormData({
      name: '',
      email: '',
      phone: '',
      expertise: '',
      workshopTitle: '',
      description: '',
      duration: '',
      targetAudience: '',
      learningObjectives: '',
      prerequisites: '',
      materials: ''
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <Layout>
      <section className="pt-44 pb-32 px-6">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="p-3 bg-primary rounded-xl">
                <Lightbulb size={24} className="text-primary-foreground" />
              </div>
              <div className="text-xs font-bold uppercase tracking-wider bg-primary/20 text-primary px-3 py-1 rounded-full">
                Workshop Proposal
              </div>
            </div>
            <h1 className="text-4xl md:text-5xl font-black uppercase mb-6">Propose a Workshop</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Share your expertise and help our community grow! Submit your workshop idea and let's create
              something amazing together.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="glass-card p-8"
          >
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Personal Information */}
              <div>
                <h2 className="text-2xl font-black uppercase mb-6 flex items-center gap-2">
                  <User size={20} className="text-primary" />
                  Personal Information
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold uppercase text-muted-foreground">Full Name *</label>
                    <Input
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your full name"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold uppercase text-muted-foreground">Email *</label>
                    <Input
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="your.email@example.com"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold uppercase text-muted-foreground">Phone</label>
                    <Input
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+1 (555) 123-4567"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold uppercase text-muted-foreground">Area of Expertise *</label>
                    <Input
                      name="expertise"
                      value={formData.expertise}
                      onChange={handleChange}
                      placeholder="e.g., React, Python, Machine Learning"
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Workshop Details */}
              <div>
                <h2 className="text-2xl font-black uppercase mb-6 flex items-center gap-2">
                  <BookOpen size={20} className="text-primary" />
                  Workshop Details
                </h2>
                <div className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold uppercase text-muted-foreground">Workshop Title *</label>
                    <Input
                      name="workshopTitle"
                      value={formData.workshopTitle}
                      onChange={handleChange}
                      placeholder="Enter an engaging title for your workshop"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold uppercase text-muted-foreground">Description *</label>
                    <Textarea
                      name="description"
                      value={formData.description}
                      onChange={handleChange}
                      placeholder="Provide a detailed description of what participants will learn and do..."
                      rows={4}
                      required
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-bold uppercase text-muted-foreground">Duration *</label>
                      <Input
                        name="duration"
                        value={formData.duration}
                        onChange={handleChange}
                        placeholder="e.g., 2 hours, 4 hours, 1 day"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold uppercase text-muted-foreground">Target Audience *</label>
                      <Input
                        name="targetAudience"
                        value={formData.targetAudience}
                        onChange={handleChange}
                        placeholder="e.g., Beginners, Intermediate, All levels"
                        required
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Additional Information */}
              <div>
                <h2 className="text-2xl font-black uppercase mb-6 flex items-center gap-2">
                  <Target size={20} className="text-primary" />
                  Additional Information
                </h2>
                <div className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold uppercase text-muted-foreground">Learning Objectives</label>
                    <Textarea
                      name="learningObjectives"
                      value={formData.learningObjectives}
                      onChange={handleChange}
                      placeholder="What will participants be able to do after this workshop?"
                      rows={3}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold uppercase text-muted-foreground">Prerequisites</label>
                    <Textarea
                      name="prerequisites"
                      value={formData.prerequisites}
                      onChange={handleChange}
                      placeholder="What knowledge or skills should participants have beforehand?"
                      rows={3}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold uppercase text-muted-foreground">Materials Needed</label>
                    <Textarea
                      name="materials"
                      value={formData.materials}
                      onChange={handleChange}
                      placeholder="What materials, software, or resources will be needed?"
                      rows={3}
                    />
                  </div>
                </div>
              </div>

              {/* Submit Button */}
              <div className="pt-6 border-t border-border">
                <Button type="submit" className="w-full glow-orange text-lg py-6">
                  <Send size={20} className="mr-2" />
                  Submit Workshop Proposal
                </Button>
                <p className="text-xs text-muted-foreground text-center mt-4">
                  By submitting this proposal, you agree to work with our team to develop and deliver the workshop.
                  We'll review your proposal and get back to you within 7-10 business days.
                </p>
              </div>
            </form>
          </motion.div>

          {/* Info Cards */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12"
          >
            <div className="glass-card p-6 text-center">
              <Users size={32} className="mx-auto text-primary mb-4" />
              <h3 className="font-bold uppercase mb-2">Community Impact</h3>
              <p className="text-sm text-muted-foreground">
                Help build a stronger tech community by sharing your knowledge and expertise.
              </p>
            </div>
            <div className="glass-card p-6 text-center">
              <Clock size={32} className="mx-auto text-primary mb-4" />
              <h3 className="font-bold uppercase mb-2">Flexible Scheduling</h3>
              <p className="text-sm text-muted-foreground">
                We work with your availability to schedule workshops at convenient times.
              </p>
            </div>
            <div className="glass-card p-6 text-center">
              <Lightbulb size={32} className="mx-auto text-primary mb-4" />
              <h3 className="font-bold uppercase mb-2">Creative Freedom</h3>
              <p className="text-sm text-muted-foreground">
                Bring your unique teaching style and creative ideas to life in our workshops.
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default WorkshopProposal;
