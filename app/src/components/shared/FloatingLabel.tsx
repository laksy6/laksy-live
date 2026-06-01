interface FloatingLabelProps {
  children: React.ReactNode;
  className?: string;
}

export function FloatingLabel({ children, className = '' }: FloatingLabelProps) {
  return (
    <span className={`text-subtitle font-sans font-light uppercase tracking-[0.2em] text-white/50 ${className}`}>
      {children}
    </span>
  );
}
