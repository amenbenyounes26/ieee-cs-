import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { projects as initialProjects, Project } from '@/data/projects';
import { events as initialEvents, Event } from '@/data/events';
import { board as initialBoard, BoardMember } from '@/data/board';
import { getSiteSettings, subscribeSiteSettings, SITE_SETTINGS_KEY } from '@/lib/siteAdmin';

export interface Workshop {
  id: number;
  title: string;
  description: string;
  date: string;
  duration: string;
  instructor: string;
  capacity: number;
  enrolled: number;
  image: string;
  topics: string[];
}

export interface Hackathon {
  id: number;
  title: string;
  description: string;
  startDate: string;
  endDate: string;
  prize: string;
  teamSize: string;
  status: 'Registration Open' | 'Coming Soon' | 'Ongoing' | 'Completed';
  image: string;
  themes: string[];
}

export interface Sponsor {
  id: number;
  name: string;
  logo: string;
  website: string;
  tier: 'platinum' | 'gold' | 'silver' | 'bronze';
}

export interface SiteInfo {
  name: string;
  tagline: string;
  description: string;
  email: string;
  phone: string;
  address: string;
  mapUrl: string;
  sponsoringTitle: string;
  socialLinks: {
    github: string;
    linkedin: string;
    website: string;
    instagram: string;
  };
}

interface SiteContextType {
  projects: Project[];
  setProjects: React.Dispatch<React.SetStateAction<Project[]>>;
  events: Event[];
  setEvents: React.Dispatch<React.SetStateAction<Event[]>>;
  board: BoardMember[];
  setBoard: React.Dispatch<React.SetStateAction<BoardMember[]>>;
  workshops: Workshop[];
  setWorkshops: React.Dispatch<React.SetStateAction<Workshop[]>>;
  hackathons: Hackathon[];
  setHackathons: React.Dispatch<React.SetStateAction<Hackathon[]>>;
  sponsors: Sponsor[];
  setSponsors: React.Dispatch<React.SetStateAction<Sponsor[]>>;
  siteInfo: SiteInfo;
  setSiteInfo: React.Dispatch<React.SetStateAction<SiteInfo>>;
}

const defaultWorkshops: Workshop[] = [
  {
    id: 1,
    title: "Introduction to Machine Learning",
    description: "Learn the fundamentals of ML algorithms and implement your first models using Python and scikit-learn.",
    date: "NOV 15",
    duration: "4 hours",
    instructor: "Dr. Ahmed Ben Ali",
    capacity: 30,
    enrolled: 22,
    image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?auto=format&fit=crop&q=80&w=800",
    topics: ["Python", "Scikit-learn", "Supervised Learning"]
  },
  {
    id: 2,
    title: "Web Development with React",
    description: "Build modern web applications using React, hooks, and state management patterns.",
    date: "NOV 22",
    duration: "6 hours",
    instructor: "Yassine Khelifi",
    capacity: 25,
    enrolled: 25,
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&q=80&w=800",
    topics: ["React", "TypeScript", "Tailwind CSS"]
  },
  {
    id: 3,
    title: "Cybersecurity Essentials",
    description: "Understand common vulnerabilities, ethical hacking basics, and how to secure your applications.",
    date: "DEC 01",
    duration: "5 hours",
    instructor: "Sami Trabelsi",
    capacity: 20,
    enrolled: 15,
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800",
    topics: ["Network Security", "Penetration Testing", "OWASP"]
  }
];

const defaultHackathons: Hackathon[] = [
  {
    id: 1,
    title: "Code The Future 2024",
    description: "48-hour hackathon focused on building innovative solutions for smart cities. Join us for an unforgettable coding experience!",
    startDate: "DEC 15",
    endDate: "DEC 17",
    prize: "5000 TND",
    teamSize: "3-5 members",
    status: "Registration Open",
    image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&q=80&w=800",
    themes: ["Smart Cities", "IoT", "Sustainability"]
  },
  {
    id: 2,
    title: "AI Innovation Challenge",
    description: "Create AI-powered solutions to real-world problems. Mentorship from industry experts included.",
    startDate: "JAN 20",
    endDate: "JAN 22",
    prize: "7500 TND",
    teamSize: "2-4 members",
    status: "Coming Soon",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800",
    themes: ["Artificial Intelligence", "Healthcare", "Education"]
  }
];

const defaultSponsors: Sponsor[] = [
  {
    id: 1,
    name: "STEG Tunisie",
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ5jYU8o2va0N57igss9fuPrI92SbMdIxGwEw&s",
    website: "https://www.steg.com.tn",
    tier: "platinum"
  },
  {
    id: 2,
    name: "Actia",
    logo: "https://gps-trace.com/api/gw/manufacturer/image?manufacturer_id=817648964",
    website: "https://www.actia.com/en/home/",
    tier: "gold"
  }
];

const defaultSiteInfo: SiteInfo = {
  name: "IEEE TEK-UP CS SBC",
  tagline: "Shaping the future of Tech",
  description: "The IEEE TEK-UP Computer Society Student Branch Chapter is dedicated to advancing technology for the benefit of humanity. We organize workshops, hackathons, and tech talks to empower students with cutting-edge skills.",
  email: "mouhli.brahil@ieee.org",
  phone: "+216 12 345 678",
  address: "TEK-UP University, Tunisia",
  mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3194.5!2d10.1900872!3d36.8978205!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x12fd34cc25bd5aff:0x495e852ae57f3ff5!2zMzYuODk3ODIwNSwxMC4xOTAwODcy!5e0!3m2!1sen!2stn!4v1234567890",
  sponsoringTitle: "Sponsoring",
  socialLinks: {
    github: "https://github.com/ieee-tekup-cs",
    linkedin: "https://linkedin.com/company/ieee-tekup-cs",
    website: "https://ieee-tekup.tn",
    instagram: "https://instagram.com/ieee_tekup_cs"
  }
};

const SiteContext = createContext<SiteContextType | undefined>(undefined);

export const SiteProvider = ({ children }: { children: ReactNode }) => {
  const [projects, setProjects] = useState<Project[]>(() => {
    try {
      const saved = localStorage.getItem('siteProjects');
      const parsed = saved ? JSON.parse(saved) : null;
      return parsed && Array.isArray(parsed) && parsed.length > 0 ? parsed : initialProjects;
    } catch {
      return initialProjects;
    }
  });
  const [events, setEvents] = useState<Event[]>(() => {
    try {
      const saved = localStorage.getItem('siteEvents');
      const parsed = saved ? JSON.parse(saved) : null;
      return parsed && Array.isArray(parsed) && parsed.length > 0 ? parsed : initialEvents;
    } catch {
      return initialEvents;
    }
  });
  const [board, setBoard] = useState<BoardMember[]>(() => {
    try {
      const saved = localStorage.getItem('siteBoard');
      const parsed = saved ? JSON.parse(saved) : null;
      return parsed && Array.isArray(parsed) && parsed.length > 0 ? parsed : initialBoard;
    } catch {
      return initialBoard;
    }
  });
  const [workshops, setWorkshops] = useState<Workshop[]>(() => {
    try {
      const saved = localStorage.getItem('siteWorkshops');
      const parsed = saved ? JSON.parse(saved) : null;
      return parsed && Array.isArray(parsed) && parsed.length > 0 ? parsed : defaultWorkshops;
    } catch {
      return defaultWorkshops;
    }
  });
  const [hackathons, setHackathons] = useState<Hackathon[]>(() => {
    try {
      const saved = localStorage.getItem('siteHackathons');
      const parsed = saved ? JSON.parse(saved) : null;
      return parsed && Array.isArray(parsed) && parsed.length > 0 ? parsed : defaultHackathons;
    } catch {
      return defaultHackathons;
    }
  });
  const [sponsors, setSponsors] = useState<Sponsor[]>(() => {
    try {
      const saved = localStorage.getItem('siteSponsors');
      const parsed = saved ? JSON.parse(saved) : null;
      return parsed && Array.isArray(parsed) && parsed.length > 0 ? parsed : defaultSponsors;
    } catch {
      return defaultSponsors;
    }
  });
  const [siteInfo, setSiteInfo] = useState<SiteInfo>(() => {
    try {
      const saved = localStorage.getItem(SITE_SETTINGS_KEY);
      const parsed = saved ? JSON.parse(saved) : null;
      return parsed && Object.keys(parsed).length > 0 ? parsed : defaultSiteInfo;
    } catch {
      return defaultSiteInfo;
    }
  });

  // Persist data to localStorage when it changes
  useEffect(() => {
    localStorage.setItem('siteProjects', JSON.stringify(projects));
  }, [projects]);

  useEffect(() => {
    localStorage.setItem('siteEvents', JSON.stringify(events));
  }, [events]);

  useEffect(() => {
    localStorage.setItem('siteBoard', JSON.stringify(board));
  }, [board]);

  useEffect(() => {
    localStorage.setItem('siteWorkshops', JSON.stringify(workshops));
  }, [workshops]);

  useEffect(() => {
    localStorage.setItem('siteHackathons', JSON.stringify(hackathons));
  }, [hackathons]);

  useEffect(() => {
    localStorage.setItem('siteSponsors', JSON.stringify(sponsors));
  }, [sponsors]);

  useEffect(() => {
    // Apply any persisted site settings on mount
    try {
      const persisted = getSiteSettings();
      if (persisted) {
        // merge persisted with existing site state
        // assumes setSite exists; adapt to your state shape
        setSiteInfo(prev => ({ ...(prev ?? {}), ...(persisted ?? {}) }));
      }
    } catch {
      // ignore
    }

    // Subscribe to updates from admin (same-window and storage events)
    const unsubscribe = subscribeSiteSettings((settings) => {
      // merge incoming settings into context site state
      setSiteInfo(prev => ({ ...(prev ?? {}), ...(settings ?? {}) }));
    });

    return () => {
      unsubscribe();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <SiteContext.Provider value={{
      projects, setProjects,
      events, setEvents,
      board, setBoard,
      workshops, setWorkshops,
      hackathons, setHackathons,
      sponsors, setSponsors,
      siteInfo, setSiteInfo
    }}>
      {children}
    </SiteContext.Provider>
  );
};

export const useSite = () => {
  const context = useContext(SiteContext);
  if (!context) {
    throw new Error('useSite must be used within a SiteProvider');
  }
  return context;
};
