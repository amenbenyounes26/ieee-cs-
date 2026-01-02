export interface BoardMember {
  id: number;
  name: string;
  role: string;
  img: string;
  linkedin?: string;
  github?: string;
  bio?: string;
}

export const board: BoardMember[] = [
  { 
    id: 1, 
    name: "Alexandre Dupont", 
    role: "President", 
    img: "https://i.pravatar.cc/150?u=alex",
    linkedin: "https://linkedin.com/in/alexandredupont",
    github: "https://github.com/alexdupont",
    bio: "Passionate about AI and community building. Leading IEEE TEK-UP CS SBC towards innovation."
  },
  { 
    id: 2, 
    name: "Sofia Benali", 
    role: "Vice-President", 
    img: "https://i.pravatar.cc/150?u=sofia",
    linkedin: "https://linkedin.com/in/sofiabenali",
    github: "https://github.com/sofiabenali",
    bio: "Full-stack developer and tech enthusiast. Organizing workshops and hackathons."
  },
  { 
    id: 3, 
    name: "Lucas Martin", 
    role: "Tech Lead", 
    img: "https://i.pravatar.cc/150?u=lucas",
    linkedin: "https://linkedin.com/in/lucasmartin",
    github: "https://github.com/lucasmartin",
    bio: "Cloud architecture expert. Building scalable solutions for the community."
  },
  { 
    id: 4, 
    name: "Emma Leroy", 
    role: "External Relations", 
    img: "https://i.pravatar.cc/150?u=emma",
    linkedin: "https://linkedin.com/in/emmaleroy",
    github: "https://github.com/emmaleroy",
    bio: "Connecting students with industry leaders. Building partnerships that matter."
  }
];
