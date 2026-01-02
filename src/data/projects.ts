export interface Project {
  id: number;
  title: string;
  category: string;
  image: string;
  description: string;
  tech: string[];
  link: string;
}

export const projects: Project[] = [
  {
    id: 1,
    title: "Neural Vision AI",
    category: "Artificial Intelligence",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800",
    description: "A real-time image recognition system optimized for mobile devices. Developed by the CS Chapter R&D team to push computer vision boundaries.",
    tech: ["Python", "TensorFlow", "React Native"],
    link: "#"
  },
  {
    id: 2,
    title: "BlockAuth Secure",
    category: "Blockchain",
    image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&q=80&w=800",
    description: "Decentralized authentication protocol using smart contracts to eliminate traditional password vulnerabilities and central authority risks.",
    tech: ["Solidity", "Next.js", "Web3.js"],
    link: "#"
  },
  {
    id: 3,
    title: "EdgeCompute Grid",
    category: "Cloud Computing",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc51?auto=format&fit=crop&q=80&w=800",
    description: "Distributed computing infrastructure reducing latency for critical IoT applications through edge-node orchestration.",
    tech: ["Go", "Kubernetes", "Rust"],
    link: "#"
  }
];
