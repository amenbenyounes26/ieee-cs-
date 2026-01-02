import { useState } from 'react';
import Layout from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Message sent!",
      description: "We'll get back to you as soon as possible.",
    });
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <Layout>
      <section className="pt-44 pb-32 px-6">
        <div className="max-w-4xl mx-auto glass-card p-12 overflow-hidden relative">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 blur-[100px] rounded-full -translate-y-1/2 translate-x-1/2" />

          <div className="relative z-10 text-center mb-12">
            <h2 className="text-5xl font-black mb-4 uppercase">Get In Touch</h2>
            <p className="text-muted-foreground">Have a question? A project idea? Send us a signal.</p>
          </div>

          <form className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-6" onSubmit={handleSubmit}>
            <div className="space-y-2">
              <label className="text-xs font-bold text-muted-foreground uppercase ml-2 tracking-widest">Full Name</label>
              <input
                type="text"
                placeholder="John Doe"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full bg-secondary border border-border rounded-2xl px-6 py-4 outline-none focus:border-primary transition-all placeholder:text-muted-foreground/50"
                required
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-muted-foreground uppercase ml-2 tracking-widest">Professional Email</label>
              <input
                type="email"
                placeholder="john@example.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full bg-secondary border border-border rounded-2xl px-6 py-4 outline-none focus:border-primary transition-all placeholder:text-muted-foreground/50"
                required
              />
            </div>
            <div className="md:col-span-2 space-y-2">
              <label className="text-xs font-bold text-muted-foreground uppercase ml-2 tracking-widest">Your Message</label>
              <textarea
                placeholder="Describe your vision..."
                rows={4}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full bg-secondary border border-border rounded-2xl px-6 py-4 outline-none focus:border-primary transition-all placeholder:text-muted-foreground/50 resize-none"
                required
              />
            </div>
            <Button type="submit" className="md:col-span-2 py-6 font-black text-lg uppercase tracking-widest glow-orange">
              Send Message
            </Button>
          </form>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
