import React from 'react';
import Link from 'next/link';

// Primary gradient button
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  to?: string;
  href?: string;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'primary' | 'secondary' | 'ghost';
  className?: string;
}

export function Button({
  children,
  to,
  href,
  onClick,
  size = 'md',
  variant = 'primary',
  className = '',
  ...props
}: ButtonProps) {
  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  };

  const base = `inline-flex items-center gap-2 font-semibold rounded-xl transition-all duration-300 cursor-pointer font-sans ${sizes[size]} ${className}`;
  const variants = {
    primary:   'btn-primary',
    secondary: 'btn-secondary',
    ghost:     'text-text-primary hover:text-brand-violet hover:bg-white/5 px-4 py-2 rounded-lg transition-colors duration-200',
  };

  const cls = `${base} ${variants[variant]}`;

  if (to) {
    return (
      <Link href={to} className={cls}>
        {children}
      </Link>
    );
  }
  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {children}
      </a>
    );
  }
  return (
    <button onClick={onClick} className={cls} {...props}>
      {children}
    </button>
  );
}

// Badge component
interface BadgeProps {
  children: React.ReactNode;
  color?: 'violet' | 'cyan' | 'pink' | 'green';
  className?: string;
}

export function Badge({ children, color = 'violet', className = '' }: BadgeProps) {
  const colors = {
    violet: 'bg-[#191919]/5 text-[#191919] border-black/10',
    cyan:   'bg-black/5 text-[#191919] border-black/10',
    pink:   'bg-black/5 text-[#191919] border-black/10',
    green:  'bg-black/5 text-[#191919] border-black/10',
  };
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border backdrop-blur-sm ${colors[color]} ${className}`}
    >
      {children}
    </span>
  );
}

// Glow card wrapper
interface GlowCardProps {
  children: React.ReactNode;
  className?: string;
  glowColor?: 'violet' | 'cyan';
  onClick?: () => void;
}

export function GlowCard({ children, className = '', glowColor = 'violet', onClick }: GlowCardProps) {
  const glows = {
    violet: 'hover:shadow-[0_8px_30px_rgba(0,0,0,0.04)] hover:border-black/20',
    cyan:   'hover:shadow-[0_8px_30px_rgba(0,0,0,0.04)] hover:border-black/20',
  };
  return (
    <div
      onClick={onClick}
      className={`glass rounded-2xl p-6 transition-all duration-400 cursor-default ${glows[glowColor]} hover:-translate-y-1 ${className}`}
    >
      {children}
    </div>
  );
}

// Section heading
interface SectionHeadingProps {
  badge?: string;
  title: string;
  highlight?: string;
  subtitle?: string;
  center?: boolean;
  className?: string;
}

export function SectionHeading({
  badge,
  title,
  highlight,
  subtitle,
  center = true,
  className = '',
}: SectionHeadingProps) {
  return (
    <div className={`mb-16 ${center ? 'text-center' : ''} ${className}`}>
      {badge && (
        <div className={`mb-4 ${center ? 'flex justify-center' : ''}`}>
          <Badge color="violet">{badge}</Badge>
        </div>
      )}
      <h2 className="font-syne font-bold text-3xl md:text-4xl lg:text-5xl text-text-primary leading-[1.2] mb-4">
        {title}{' '}
        {highlight && (
          <span className="relative inline-block underline decoration-[3.5px] underline-offset-[8px] decoration-[#191919]">
            {highlight}
          </span>
        )}
      </h2>
      {subtitle && (
        <p className="text-[#565656] text-lg max-w-2xl mx-auto leading-relaxed font-sans">
          {subtitle}
        </p>
      )}
    </div>
  );
}
