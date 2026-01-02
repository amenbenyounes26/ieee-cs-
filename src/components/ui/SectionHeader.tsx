import { ReactNode } from 'react';

interface SectionHeaderProps {
  badge?: ReactNode;
  badgeText?: string;
  title: string;
  centered?: boolean;
}

const SectionHeader = ({ badge, badgeText, title, centered = false }: SectionHeaderProps) => {
  return (
    <div className={centered ? 'text-center' : ''}>
      <div className="text-primary font-bold tracking-widest uppercase mb-4 flex items-center gap-2" style={{ justifyContent: centered ? 'center' : 'flex-start' }}>
        {badge}
        {badgeText}
      </div>
      <h2 className="text-5xl md:text-6xl font-black tracking-tighter uppercase">{title}</h2>
    </div>
  );
};

export default SectionHeader;
