interface SectionHeaderProps {
  label: string;
  heading: string;
  className?: string;
}

export function SectionHeader({ label, heading, className = '' }: SectionHeaderProps) {
  return (
    <div className={`mb-12 lg:mb-16 ${className}`}>
      <p className="text-subtitle font-sans font-light uppercase tracking-[0.2em] text-white/50 mb-4">
        {label}
      </p>
      <h2 className="text-h1 font-serif text-white">
        {heading}
      </h2>
    </div>
  );
}
