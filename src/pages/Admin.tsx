import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Settings,
  Users,
  Calendar,
  Layers,
  Award,
  Building,
  Info,
  Plus,
  Trash2,
  Edit2,
  Save,
  X,
  ChevronRight,
  FileText,
  LogOut,
  Lock
} from 'lucide-react';
import Layout from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useSite, Workshop, Hackathon, Sponsor, SiteInfo } from '@/contexts/SiteContext';
import { Project } from '@/data/projects';
import { Event } from '@/data/events';
import { BoardMember } from '@/data/board';
import { useToast } from '@/hooks/use-toast';
import { saveSiteSettings } from '@/lib/siteAdmin';

type TabType = 'site' | 'projects' | 'events' | 'workshops' | 'hackathons' | 'board' | 'sponsors';

const Admin = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loginData, setLoginData] = useState({ username: '', password: '' });
  const [activeTab, setActiveTab] = useState<TabType>('site');
  const { toast } = useToast();
  const {
    projects, setProjects,
    events, setEvents,
    board, setBoard,
    workshops, setWorkshops,
    hackathons, setHackathons,
    sponsors, setSponsors,
    siteInfo, setSiteInfo
  } = useSite();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (loginData.username === 'admincschapter@gmail.com' && loginData.password === 'Toumi25') {
      setIsAuthenticated(true);
      toast({
        title: "Login successful",
        description: "Welcome to the admin panel.",
      });
    } else {
      toast({
        title: "Login failed",
        description: "Invalid credentials.",
        variant: "destructive",
      });
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setLoginData({ username: '', password: '' });
    toast({
      title: "Logged out",
      description: "You have been logged out successfully.",
    });
  };

  if (!isAuthenticated) {
    return (
      <Layout>
        <section className="pt-44 pb-32 px-6">
          <div className="max-w-md mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-card p-8"
            >
              <div className="text-center mb-8">
                <div className="p-4 bg-primary rounded-xl w-fit mx-auto mb-4">
                  <Lock size={32} className="text-primary-foreground" />
                </div>
                <h1 className="text-3xl font-black uppercase">Admin Login</h1>
                <p className="text-muted-foreground mt-2">Enter your credentials to access the admin panel.</p>
              </div>

              <form onSubmit={handleLogin} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold uppercase text-muted-foreground">Username</label>
                  <Input
                    type="email"
                    value={loginData.username}
                    onChange={(e) => setLoginData({ ...loginData, username: e.target.value })}
                    placeholder="Enter username"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold uppercase text-muted-foreground">Password</label>
                  <Input
                    type="password"
                    value={loginData.password}
                    onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                    placeholder="Enter password"
                    required
                  />
                </div>
                <Button type="submit" className="w-full glow-orange">
                  <Lock size={18} className="mr-2" /> Login
                </Button>
              </form>
            </motion.div>
          </div>
        </section>
      </Layout>
    );
  }

  const tabs: { id: TabType; label: string; icon: React.ReactNode }[] = [
    { id: 'site', label: 'Site Info', icon: <Info size={18} /> },
    { id: 'projects', label: 'Projects', icon: <Layers size={18} /> },
    { id: 'events', label: 'Events', icon: <Calendar size={18} /> },
    { id: 'workshops', label: 'Workshops', icon: <FileText size={18} /> },
    { id: 'hackathons', label: 'Hackathons', icon: <Award size={18} /> },
    { id: 'board', label: 'Board', icon: <Users size={18} /> },
    { id: 'sponsors', label: 'Sponsors', icon: <Building size={18} /> },
  ];

  const showSaveToast = () => {
    toast({
      title: "Changes saved",
      description: "Your changes have been saved successfully.",
    });
  };

  return (
    <Layout>
      <section className="pt-44 pb-32 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 bg-primary rounded-xl">
                <Settings size={24} className="text-primary-foreground" />
              </div>
              <h1 className="text-4xl md:text-5xl font-black uppercase">Admin Panel</h1>
            </div>
            <p className="text-muted-foreground">Manage all aspects of your website from this central dashboard.</p>
          </motion.div>

          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar */}
            <div className="lg:w-64 shrink-0">
              <div className="glass-card p-4 sticky top-32">
                <nav className="space-y-2">
                  {tabs.map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all text-left ${
                        activeTab === tab.id 
                          ? 'bg-primary text-primary-foreground' 
                          : 'hover:bg-secondary text-muted-foreground hover:text-foreground'
                      }`}
                    >
                      {tab.icon}
                      <span className="font-bold text-sm uppercase tracking-wide">{tab.label}</span>
                      <ChevronRight size={16} className="ml-auto" />
                    </button>
                  ))}
                </nav>
              </div>
            </div>

            {/* Content */}
            <div className="flex-grow">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3 }}
                className="glass-card p-8"
              >
                {activeTab === 'site' && (
                  <SiteInfoEditor siteInfo={siteInfo} setSiteInfo={setSiteInfo} onSave={showSaveToast} />
                )}
                {activeTab === 'projects' && (
                  <ProjectsEditor projects={projects} setProjects={setProjects} onSave={showSaveToast} />
                )}
                {activeTab === 'events' && (
                  <EventsEditor events={events} setEvents={setEvents} onSave={showSaveToast} />
                )}
                {activeTab === 'workshops' && (
                  <WorkshopsEditor workshops={workshops} setWorkshops={setWorkshops} onSave={showSaveToast} />
                )}
                {activeTab === 'hackathons' && (
                  <HackathonsEditor hackathons={hackathons} setHackathons={setHackathons} onSave={showSaveToast} />
                )}
                {activeTab === 'board' && (
                  <BoardEditor board={board} setBoard={setBoard} onSave={showSaveToast} />
                )}
                {activeTab === 'sponsors' && (
                  <SponsorsEditor sponsors={sponsors} setSponsors={setSponsors} onSave={showSaveToast} />
                )}
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

// Site Info Editor
const SiteInfoEditor = ({ 
  siteInfo, 
  setSiteInfo, 
  onSave 
}: { 
  siteInfo: SiteInfo; 
  setSiteInfo: React.Dispatch<React.SetStateAction<SiteInfo>>; 
  onSave: () => void;
}) => {
  const [formData, setFormData] = useState(siteInfo);

  const handleSave = () => {
    setSiteInfo(formData);
    onSave();
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-black uppercase mb-6">Site Information</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-xs font-bold uppercase text-muted-foreground">Site Name</label>
          <Input 
            value={formData.name} 
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          />
        </div>
        <div className="space-y-2">
          <label className="text-xs font-bold uppercase text-muted-foreground">Tagline</label>
          <Input 
            value={formData.tagline} 
            onChange={(e) => setFormData({ ...formData, tagline: e.target.value })}
          />
        </div>
        <div className="space-y-2 md:col-span-2">
          <label className="text-xs font-bold uppercase text-muted-foreground">Description</label>
          <Textarea 
            value={formData.description} 
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            rows={3}
          />
        </div>
        <div className="space-y-2">
          <label className="text-xs font-bold uppercase text-muted-foreground">Email</label>
          <Input 
            value={formData.email} 
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          />
        </div>
        <div className="space-y-2">
          <label className="text-xs font-bold uppercase text-muted-foreground">Phone</label>
          <Input 
            value={formData.phone} 
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
          />
        </div>
        <div className="space-y-2 md:col-span-2">
          <label className="text-xs font-bold uppercase text-muted-foreground">Address</label>
          <Input 
            value={formData.address} 
            onChange={(e) => setFormData({ ...formData, address: e.target.value })}
          />
        </div>
        <div className="space-y-2 md:col-span-2">
          <label className="text-xs font-bold uppercase text-muted-foreground">Google Maps Embed URL</label>
          <Input 
            value={formData.mapUrl} 
            onChange={(e) => setFormData({ ...formData, mapUrl: e.target.value })}
          />
        </div>
      </div>

      <div className="border-t border-border pt-6 mt-6">
        <h3 className="text-lg font-black uppercase mb-4">Social Links</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase text-muted-foreground">Website</label>
            <Input 
              value={formData.socialLinks.website} 
              onChange={(e) => setFormData({ ...formData, socialLinks: { ...formData.socialLinks, website: e.target.value }})}
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase text-muted-foreground">GitHub</label>
            <Input 
              value={formData.socialLinks.github} 
              onChange={(e) => setFormData({ ...formData, socialLinks: { ...formData.socialLinks, github: e.target.value }})}
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase text-muted-foreground">LinkedIn</label>
            <Input 
              value={formData.socialLinks.linkedin} 
              onChange={(e) => setFormData({ ...formData, socialLinks: { ...formData.socialLinks, linkedin: e.target.value }})}
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase text-muted-foreground">Instagram</label>
            <Input 
              value={formData.socialLinks.instagram} 
              onChange={(e) => setFormData({ ...formData, socialLinks: { ...formData.socialLinks, instagram: e.target.value }})}
            />
          </div>
        </div>
      </div>

      <div className="flex justify-end pt-4">
        <Button onClick={handleSave} className="glow-orange">
          <Save size={18} className="mr-2" /> Save Changes
        </Button>
      </div>
    </div>
  );
};

// Projects Editor
const ProjectsEditor = ({ 
  projects, 
  setProjects, 
  onSave 
}: { 
  projects: Project[]; 
  setProjects: React.Dispatch<React.SetStateAction<Project[]>>; 
  onSave: () => void;
}) => {
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editData, setEditData] = useState<Project | null>(null);

  const handleAdd = () => {
    const newProject: Project = {
      id: Date.now(),
      title: "New Project",
      category: "Category",
      image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?auto=format&fit=crop&q=80&w=800",
      description: "Project description",
      tech: ["Tech1", "Tech2"],
      link: "#"
    };
    setProjects([...projects, newProject]);
    setEditingId(newProject.id);
    setEditData(newProject);
  };

  const handleEdit = (project: Project) => {
    setEditingId(project.id);
    setEditData({ ...project });
  };

  const handleSave = () => {
    if (editData) {
      setProjects(projects.map(p => p.id === editData.id ? editData : p));
      setEditingId(null);
      setEditData(null);
      onSave();
    }
  };

  const handleDelete = (id: number) => {
    setProjects(projects.filter(p => p.id !== id));
    onSave();
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-black uppercase">Projects ({projects.length})</h2>
        <Button onClick={handleAdd} variant="outline">
          <Plus size={18} className="mr-2" /> Add Project
        </Button>
      </div>

      <div className="space-y-4">
        {projects.map((project) => (
          <div key={project.id} className="p-4 bg-secondary/50 rounded-xl">
            {editingId === project.id && editData ? (
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input 
                    placeholder="Title"
                    value={editData.title}
                    onChange={(e) => setEditData({ ...editData, title: e.target.value })}
                  />
                  <Input 
                    placeholder="Category"
                    value={editData.category}
                    onChange={(e) => setEditData({ ...editData, category: e.target.value })}
                  />
                  <Input 
                    placeholder="Image URL"
                    value={editData.image}
                    onChange={(e) => setEditData({ ...editData, image: e.target.value })}
                    className="md:col-span-2"
                  />
                  <Textarea 
                    placeholder="Description"
                    value={editData.description}
                    onChange={(e) => setEditData({ ...editData, description: e.target.value })}
                    className="md:col-span-2"
                  />
                  <Input 
                    placeholder="Technologies (comma separated)"
                    value={editData.tech.join(", ")}
                    onChange={(e) => setEditData({ ...editData, tech: e.target.value.split(",").map(t => t.trim()) })}
                    className="md:col-span-2"
                  />
                </div>
                <div className="flex gap-2">
                  <Button onClick={handleSave} size="sm"><Save size={16} className="mr-1" /> Save</Button>
                  <Button onClick={() => { setEditingId(null); setEditData(null); }} size="sm" variant="outline"><X size={16} className="mr-1" /> Cancel</Button>
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <img src={project.image} alt={project.title} className="w-16 h-16 object-cover rounded-lg" />
                  <div>
                    <h3 className="font-bold">{project.title}</h3>
                    <p className="text-sm text-muted-foreground">{project.category}</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button onClick={() => handleEdit(project)} size="sm" variant="outline"><Edit2 size={16} /></Button>
                  <Button onClick={() => handleDelete(project.id)} size="sm" variant="destructive"><Trash2 size={16} /></Button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

// Events Editor
const EventsEditor = ({ 
  events, 
  setEvents, 
  onSave 
}: { 
  events: Event[]; 
  setEvents: React.Dispatch<React.SetStateAction<Event[]>>; 
  onSave: () => void;
}) => {
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editData, setEditData] = useState<Event | null>(null);

  const handleAdd = () => {
    const newEvent: Event = {
      id: Date.now(),
      date: "JAN 01",
      title: "New Event",
      type: "Workshop",
      location: "TBD",
      status: "Upcoming",
      description: "Event description",
      speaker: "TBD",
      duration: "2 hours"
    };
    setEvents([...events, newEvent]);
    setEditingId(newEvent.id);
    setEditData(newEvent);
  };

  const handleEdit = (event: Event) => {
    setEditingId(event.id);
    setEditData({ ...event });
  };

  const handleSave = () => {
    if (editData) {
      setEvents(events.map(e => e.id === editData.id ? editData : e));
      setEditingId(null);
      setEditData(null);
      onSave();
    }
  };

  const handleDelete = (id: number) => {
    setEvents(events.filter(e => e.id !== id));
    onSave();
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-black uppercase">Events ({events.length})</h2>
        <Button onClick={handleAdd} variant="outline">
          <Plus size={18} className="mr-2" /> Add Event
        </Button>
      </div>

      <div className="space-y-4">
        {events.map((event) => (
          <div key={event.id} className="p-4 bg-secondary/50 rounded-xl">
            {editingId === event.id && editData ? (
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input 
                    placeholder="Title"
                    value={editData.title}
                    onChange={(e) => setEditData({ ...editData, title: e.target.value })}
                  />
                  <Input 
                    placeholder="Date (e.g., OCT 24)"
                    value={editData.date}
                    onChange={(e) => setEditData({ ...editData, date: e.target.value })}
                  />
                  <Input 
                    placeholder="Type"
                    value={editData.type}
                    onChange={(e) => setEditData({ ...editData, type: e.target.value })}
                  />
                  <Input 
                    placeholder="Location"
                    value={editData.location}
                    onChange={(e) => setEditData({ ...editData, location: e.target.value })}
                  />
                  <select 
                    className="px-4 py-2 bg-secondary border border-border rounded-xl"
                    value={editData.status}
                    onChange={(e) => setEditData({ ...editData, status: e.target.value as Event['status'] })}
                  >
                    <option value="Open">Open</option>
                    <option value="Upcoming">Upcoming</option>
                    <option value="Full">Full</option>
                  </select>
                  <Input 
                    placeholder="Speaker"
                    value={editData.speaker || ''}
                    onChange={(e) => setEditData({ ...editData, speaker: e.target.value })}
                  />
                  <Textarea 
                    placeholder="Description"
                    value={editData.description || ''}
                    onChange={(e) => setEditData({ ...editData, description: e.target.value })}
                    className="md:col-span-2"
                  />
                </div>
                <div className="flex gap-2">
                  <Button onClick={handleSave} size="sm"><Save size={16} className="mr-1" /> Save</Button>
                  <Button onClick={() => { setEditingId(null); setEditData(null); }} size="sm" variant="outline"><X size={16} className="mr-1" /> Cancel</Button>
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-bold">{event.title}</h3>
                  <p className="text-sm text-muted-foreground">{event.date} • {event.type} • {event.location}</p>
                </div>
                <div className="flex gap-2">
                  <span className={`px-2 py-1 text-xs font-bold rounded ${
                    event.status === 'Open' ? 'bg-green-500/20 text-green-400' :
                    event.status === 'Full' ? 'bg-red-500/20 text-red-400' :
                    'bg-yellow-500/20 text-yellow-400'
                  }`}>{event.status}</span>
                  <Button onClick={() => handleEdit(event)} size="sm" variant="outline"><Edit2 size={16} /></Button>
                  <Button onClick={() => handleDelete(event.id)} size="sm" variant="destructive"><Trash2 size={16} /></Button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

// Workshops Editor
const WorkshopsEditor = ({ 
  workshops, 
  setWorkshops, 
  onSave 
}: { 
  workshops: Workshop[]; 
  setWorkshops: React.Dispatch<React.SetStateAction<Workshop[]>>; 
  onSave: () => void;
}) => {
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editData, setEditData] = useState<Workshop | null>(null);

  const handleAdd = () => {
    const newWorkshop: Workshop = {
      id: Date.now(),
      title: "New Workshop",
      description: "Workshop description",
      date: "JAN 01",
      duration: "4 hours",
      instructor: "TBD",
      capacity: 30,
      enrolled: 0,
      image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?auto=format&fit=crop&q=80&w=800",
      topics: ["Topic1", "Topic2"]
    };
    setWorkshops([...workshops, newWorkshop]);
    setEditingId(newWorkshop.id);
    setEditData(newWorkshop);
  };

  const handleEdit = (workshop: Workshop) => {
    setEditingId(workshop.id);
    setEditData({ ...workshop });
  };

  const handleSave = () => {
    if (editData) {
      setWorkshops(workshops.map(w => w.id === editData.id ? editData : w));
      setEditingId(null);
      setEditData(null);
      onSave();
    }
  };

  const handleDelete = (id: number) => {
    setWorkshops(workshops.filter(w => w.id !== id));
    onSave();
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-black uppercase">Workshops ({workshops.length})</h2>
        <Button onClick={handleAdd} variant="outline">
          <Plus size={18} className="mr-2" /> Add Workshop
        </Button>
      </div>

      <div className="space-y-4">
        {workshops.map((workshop) => (
          <div key={workshop.id} className="p-4 bg-secondary/50 rounded-xl">
            {editingId === workshop.id && editData ? (
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input 
                    placeholder="Title"
                    value={editData.title}
                    onChange={(e) => setEditData({ ...editData, title: e.target.value })}
                  />
                  <Input 
                    placeholder="Date (e.g., NOV 15)"
                    value={editData.date}
                    onChange={(e) => setEditData({ ...editData, date: e.target.value })}
                  />
                  <Input 
                    placeholder="Instructor"
                    value={editData.instructor}
                    onChange={(e) => setEditData({ ...editData, instructor: e.target.value })}
                  />
                  <Input 
                    placeholder="Duration"
                    value={editData.duration}
                    onChange={(e) => setEditData({ ...editData, duration: e.target.value })}
                  />
                  <Input 
                    type="number"
                    placeholder="Capacity"
                    value={editData.capacity}
                    onChange={(e) => setEditData({ ...editData, capacity: parseInt(e.target.value) || 0 })}
                  />
                  <Input 
                    type="number"
                    placeholder="Enrolled"
                    value={editData.enrolled}
                    onChange={(e) => setEditData({ ...editData, enrolled: parseInt(e.target.value) || 0 })}
                  />
                  <Input 
                    placeholder="Image URL"
                    value={editData.image}
                    onChange={(e) => setEditData({ ...editData, image: e.target.value })}
                    className="md:col-span-2"
                  />
                  <Textarea 
                    placeholder="Description"
                    value={editData.description}
                    onChange={(e) => setEditData({ ...editData, description: e.target.value })}
                    className="md:col-span-2"
                  />
                  <Input 
                    placeholder="Topics (comma separated)"
                    value={editData.topics.join(", ")}
                    onChange={(e) => setEditData({ ...editData, topics: e.target.value.split(",").map(t => t.trim()) })}
                    className="md:col-span-2"
                  />
                </div>
                <div className="flex gap-2">
                  <Button onClick={handleSave} size="sm"><Save size={16} className="mr-1" /> Save</Button>
                  <Button onClick={() => { setEditingId(null); setEditData(null); }} size="sm" variant="outline"><X size={16} className="mr-1" /> Cancel</Button>
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <img src={workshop.image} alt={workshop.title} className="w-16 h-16 object-cover rounded-lg" />
                  <div>
                    <h3 className="font-bold">{workshop.title}</h3>
                    <p className="text-sm text-muted-foreground">{workshop.date} • {workshop.instructor}</p>
                    <p className="text-xs text-primary">{workshop.enrolled}/{workshop.capacity} enrolled</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button onClick={() => handleEdit(workshop)} size="sm" variant="outline"><Edit2 size={16} /></Button>
                  <Button onClick={() => handleDelete(workshop.id)} size="sm" variant="destructive"><Trash2 size={16} /></Button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

// Hackathons Editor
const HackathonsEditor = ({ 
  hackathons, 
  setHackathons, 
  onSave 
}: { 
  hackathons: Hackathon[]; 
  setHackathons: React.Dispatch<React.SetStateAction<Hackathon[]>>; 
  onSave: () => void;
}) => {
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editData, setEditData] = useState<Hackathon | null>(null);

  const handleAdd = () => {
    const newHackathon: Hackathon = {
      id: Date.now(),
      title: "New Hackathon",
      description: "Hackathon description",
      startDate: "JAN 01",
      endDate: "JAN 03",
      prize: "TBD",
      teamSize: "2-4 members",
      status: "Coming Soon",
      image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&q=80&w=800",
      themes: ["Theme1", "Theme2"]
    };
    setHackathons([...hackathons, newHackathon]);
    setEditingId(newHackathon.id);
    setEditData(newHackathon);
  };

  const handleEdit = (hackathon: Hackathon) => {
    setEditingId(hackathon.id);
    setEditData({ ...hackathon });
  };

  const handleSave = () => {
    if (editData) {
      setHackathons(hackathons.map(h => h.id === editData.id ? editData : h));
      setEditingId(null);
      setEditData(null);
      onSave();
    }
  };

  const handleDelete = (id: number) => {
    setHackathons(hackathons.filter(h => h.id !== id));
    onSave();
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-black uppercase">Hackathons ({hackathons.length})</h2>
        <Button onClick={handleAdd} variant="outline">
          <Plus size={18} className="mr-2" /> Add Hackathon
        </Button>
      </div>

      <div className="space-y-4">
        {hackathons.map((hackathon) => (
          <div key={hackathon.id} className="p-4 bg-secondary/50 rounded-xl">
            {editingId === hackathon.id && editData ? (
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input 
                    placeholder="Title"
                    value={editData.title}
                    onChange={(e) => setEditData({ ...editData, title: e.target.value })}
                  />
                  <select 
                    className="px-4 py-2 bg-secondary border border-border rounded-xl"
                    value={editData.status}
                    onChange={(e) => setEditData({ ...editData, status: e.target.value as Hackathon['status'] })}
                  >
                    <option value="Registration Open">Registration Open</option>
                    <option value="Coming Soon">Coming Soon</option>
                    <option value="Ongoing">Ongoing</option>
                    <option value="Completed">Completed</option>
                  </select>
                  <Input 
                    placeholder="Start Date (e.g., DEC 15)"
                    value={editData.startDate}
                    onChange={(e) => setEditData({ ...editData, startDate: e.target.value })}
                  />
                  <Input 
                    placeholder="End Date (e.g., DEC 17)"
                    value={editData.endDate}
                    onChange={(e) => setEditData({ ...editData, endDate: e.target.value })}
                  />
                  <Input 
                    placeholder="Prize"
                    value={editData.prize}
                    onChange={(e) => setEditData({ ...editData, prize: e.target.value })}
                  />
                  <Input 
                    placeholder="Team Size"
                    value={editData.teamSize}
                    onChange={(e) => setEditData({ ...editData, teamSize: e.target.value })}
                  />
                  <Input 
                    placeholder="Image URL"
                    value={editData.image}
                    onChange={(e) => setEditData({ ...editData, image: e.target.value })}
                    className="md:col-span-2"
                  />
                  <Textarea 
                    placeholder="Description"
                    value={editData.description}
                    onChange={(e) => setEditData({ ...editData, description: e.target.value })}
                    className="md:col-span-2"
                  />
                  <Input 
                    placeholder="Themes (comma separated)"
                    value={editData.themes.join(", ")}
                    onChange={(e) => setEditData({ ...editData, themes: e.target.value.split(",").map(t => t.trim()) })}
                    className="md:col-span-2"
                  />
                </div>
                <div className="flex gap-2">
                  <Button onClick={handleSave} size="sm"><Save size={16} className="mr-1" /> Save</Button>
                  <Button onClick={() => { setEditingId(null); setEditData(null); }} size="sm" variant="outline"><X size={16} className="mr-1" /> Cancel</Button>
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <img src={hackathon.image} alt={hackathon.title} className="w-16 h-16 object-cover rounded-lg" />
                  <div>
                    <h3 className="font-bold">{hackathon.title}</h3>
                    <p className="text-sm text-muted-foreground">{hackathon.startDate} - {hackathon.endDate}</p>
                    <p className="text-xs text-primary">{hackathon.prize}</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <span className={`px-2 py-1 text-xs font-bold rounded ${
                    hackathon.status === 'Registration Open' ? 'bg-green-500/20 text-green-400' :
                    hackathon.status === 'Ongoing' ? 'bg-blue-500/20 text-blue-400' :
                    hackathon.status === 'Completed' ? 'bg-gray-500/20 text-gray-400' :
                    'bg-yellow-500/20 text-yellow-400'
                  }`}>{hackathon.status}</span>
                  <Button onClick={() => handleEdit(hackathon)} size="sm" variant="outline"><Edit2 size={16} /></Button>
                  <Button onClick={() => handleDelete(hackathon.id)} size="sm" variant="destructive"><Trash2 size={16} /></Button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

// Board Editor
const BoardEditor = ({ 
  board, 
  setBoard, 
  onSave 
}: { 
  board: BoardMember[]; 
  setBoard: React.Dispatch<React.SetStateAction<BoardMember[]>>; 
  onSave: () => void;
}) => {
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editData, setEditData] = useState<BoardMember | null>(null);

  const handleAdd = () => {
    const newMember: BoardMember = {
      id: Date.now(),
      name: "New Member",
      role: "Role",
      img: "https://i.pravatar.cc/150?u=" + Date.now(),
      bio: "Member bio"
    };
    setBoard([...board, newMember]);
    setEditingId(newMember.id);
    setEditData(newMember);
  };

  const handleEdit = (member: BoardMember) => {
    setEditingId(member.id);
    setEditData({ ...member });
  };

  const handleSave = () => {
    if (editData) {
      setBoard(board.map(m => m.id === editData.id ? editData : m));
      setEditingId(null);
      setEditData(null);
      onSave();
    }
  };

  const handleDelete = (id: number) => {
    setBoard(board.filter(m => m.id !== id));
    onSave();
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-black uppercase">Board Members ({board.length})</h2>
        <Button onClick={handleAdd} variant="outline">
          <Plus size={18} className="mr-2" /> Add Member
        </Button>
      </div>

      <div className="space-y-4">
        {board.map((member) => (
          <div key={member.id} className="p-4 bg-secondary/50 rounded-xl">
            {editingId === member.id && editData ? (
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input 
                    placeholder="Name"
                    value={editData.name}
                    onChange={(e) => setEditData({ ...editData, name: e.target.value })}
                  />
                  <Input 
                    placeholder="Role"
                    value={editData.role}
                    onChange={(e) => setEditData({ ...editData, role: e.target.value })}
                  />
                  <Input 
                    placeholder="Image URL"
                    value={editData.img}
                    onChange={(e) => setEditData({ ...editData, img: e.target.value })}
                  />
                  <Input 
                    placeholder="LinkedIn URL"
                    value={editData.linkedin || ''}
                    onChange={(e) => setEditData({ ...editData, linkedin: e.target.value })}
                  />
                  <Input 
                    placeholder="GitHub URL"
                    value={editData.github || ''}
                    onChange={(e) => setEditData({ ...editData, github: e.target.value })}
                  />
                  <Textarea 
                    placeholder="Bio"
                    value={editData.bio || ''}
                    onChange={(e) => setEditData({ ...editData, bio: e.target.value })}
                    className="md:col-span-2"
                  />
                </div>
                <div className="flex gap-2">
                  <Button onClick={handleSave} size="sm"><Save size={16} className="mr-1" /> Save</Button>
                  <Button onClick={() => { setEditingId(null); setEditData(null); }} size="sm" variant="outline"><X size={16} className="mr-1" /> Cancel</Button>
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <img src={member.img} alt={member.name} className="w-12 h-12 object-cover rounded-full" />
                  <div>
                    <h3 className="font-bold">{member.name}</h3>
                    <p className="text-sm text-muted-foreground">{member.role}</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button onClick={() => handleEdit(member)} size="sm" variant="outline"><Edit2 size={16} /></Button>
                  <Button onClick={() => handleDelete(member.id)} size="sm" variant="destructive"><Trash2 size={16} /></Button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

// Sponsors Editor
const SponsorsEditor = ({
  sponsors,
  setSponsors,
  onSave
}: {
  sponsors: Sponsor[];
  setSponsors: React.Dispatch<React.SetStateAction<Sponsor[]>>;
  onSave: () => void;
}) => {
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editData, setEditData] = useState<Sponsor | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && editData) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setEditData({ ...editData, logo: event.target.result as string });
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAdd = () => {
    const newSponsor: Sponsor = {
      id: Date.now(),
      name: "New Sponsor",
      logo: "https://via.placeholder.com/150",
      website: "https://example.com",
      tier: "bronze"
    };
    setSponsors([...sponsors, newSponsor]);
    setEditingId(newSponsor.id);
    setEditData(newSponsor);
  };

  const handleEdit = (sponsor: Sponsor) => {
    setEditingId(sponsor.id);
    setEditData({ ...sponsor });
  };

  const handleSave = () => {
    if (editData) {
      setSponsors(sponsors.map(s => s.id === editData.id ? editData : s));
      setEditingId(null);
      setEditData(null);
      onSave();
    }
  };

  const handleDelete = (id: number) => {
    setSponsors(sponsors.filter(s => s.id !== id));
    onSave();
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-black uppercase">Sponsors ({sponsors.length})</h2>
        <Button onClick={handleAdd} variant="outline">
          <Plus size={18} className="mr-2" /> Add Sponsor
        </Button>
      </div>

      <div className="space-y-4">
        {sponsors.map((sponsor) => (
          <div key={sponsor.id} className="p-4 bg-secondary/50 rounded-xl">
            {editingId === sponsor.id && editData ? (
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input 
                    placeholder="Name"
                    value={editData.name}
                    onChange={(e) => setEditData({ ...editData, name: e.target.value })}
                  />
                  <select 
                    className="px-4 py-2 bg-secondary border border-border rounded-xl"
                    value={editData.tier}
                    onChange={(e) => setEditData({ ...editData, tier: e.target.value as Sponsor['tier'] })}
                  >
                    <option value="platinum">Platinum</option>
                    <option value="gold">Gold</option>
                    <option value="silver">Silver</option>
                    <option value="bronze">Bronze</option>
                  </select>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase text-muted-foreground">Logo</label>
                    <div className="flex gap-2">
                      <Input
                        placeholder="Logo URL"
                        value={editData.logo}
                        onChange={(e) => setEditData({ ...editData, logo: e.target.value })}
                        className="flex-1"
                      />
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleFileChange}
                        className="hidden"
                        id={`logo-file-${editData.id}`}
                      />
                      <label
                        htmlFor={`logo-file-${editData.id}`}
                        className="px-4 py-2 bg-secondary border border-border rounded-xl cursor-pointer hover:bg-secondary/80 transition-colors text-sm font-bold uppercase"
                      >
                        Browse
                      </label>
                    </div>
                  </div>
                  <Input 
                    placeholder="Website URL"
                    value={editData.website}
                    onChange={(e) => setEditData({ ...editData, website: e.target.value })}
                  />
                </div>
                <div className="flex gap-2">
                  <Button onClick={handleSave} size="sm"><Save size={16} className="mr-1" /> Save</Button>
                  <Button onClick={() => { setEditingId(null); setEditData(null); }} size="sm" variant="outline"><X size={16} className="mr-1" /> Cancel</Button>
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <img 
                    src={sponsor.logo} 
                    alt={sponsor.name} 
                    className="w-16 h-12 object-contain filter brightness-0 invert opacity-70 bg-white/10 rounded p-1"
                  />
                  <div>
                    <h3 className="font-bold">{sponsor.name}</h3>
                    <span className={`text-xs font-bold uppercase ${
                      sponsor.tier === 'platinum' ? 'text-gray-300' :
                      sponsor.tier === 'gold' ? 'text-yellow-400' :
                      sponsor.tier === 'silver' ? 'text-gray-400' :
                      'text-orange-600'
                    }`}>{sponsor.tier}</span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button onClick={() => handleEdit(sponsor)} size="sm" variant="outline"><Edit2 size={16} /></Button>
                  <Button onClick={() => handleDelete(sponsor.id)} size="sm" variant="destructive"><Trash2 size={16} /></Button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Admin;
