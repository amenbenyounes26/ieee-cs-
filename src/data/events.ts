export interface Event {
  id: number;
  date: string;
  title: string;
  type: string;
  location: string;
  status: 'Open' | 'Upcoming' | 'Full';
  description?: string;
  speaker?: string;
  duration?: string;
  prerequisites?: string[];
  image?: string;
}

export const events: Event[] = [
  {
    id: 1,
    date: "OCT 24",
    title: "Hackathon: Code the Future",
    type: "Competition",
    location: "Main Auditorium",
    status: "Open",
    description: "Join us for an exciting 48-hour coding marathon where teams compete to build innovative solutions for real-world problems. Prizes worth 5000 TND!",
    speaker: "Multiple Mentors",
    duration: "48 hours",
    prerequisites: ["Basic programming knowledge", "Laptop required"],
    image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 2,
    date: "NOV 12",
    title: "Tech Talk: Quantum Ethics",
    type: "Conference",
    location: "Innovation Lab",
    status: "Upcoming",
    description: "Explore the ethical implications of quantum computing with Dr. Sarah Chen, a leading researcher in quantum information science.",
    speaker: "Dr. Sarah Chen",
    duration: "2 hours",
    prerequisites: ["Interest in quantum computing"],
    image: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 3,
    date: "DEC 05",
    title: "Workshop: Advanced DevOps",
    type: "Workshop",
    location: "Room 404",
    status: "Full",
    description: "Deep dive into CI/CD pipelines, containerization with Docker and Kubernetes, and infrastructure as code practices.",
    speaker: "Youssef Hamdi",
    duration: "6 hours",
    prerequisites: ["Linux basics", "Git knowledge", "Docker fundamentals"],
    image: "https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 4,
    date: "DEC 15",
    title: "AI & Machine Learning Summit",
    type: "Conference",
    location: "Grand Hall",
    status: "Open",
    description: "A full-day summit featuring talks from industry leaders on the latest trends in AI, from LLMs to computer vision applications.",
    speaker: "Industry Experts Panel",
    duration: "8 hours",
    prerequisites: ["Basic ML understanding recommended"],
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800"
  }
];
