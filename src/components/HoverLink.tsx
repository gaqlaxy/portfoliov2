import React from 'react';
import { Link } from 'react-router-dom';

interface HoverLinkProps {
  to?: string;
  href?: string;
  text: string;
  className?: string;
  onClick?: () => void;
}

export default function HoverLink({ to, href, text, className = "", onClick }: HoverLinkProps) {
  const content = (
    <span className="relative inline-flex overflow-hidden group-hover:text-current">
      <span className="flex">
        {text.split('').map((char, i) => (
          <span 
            key={i} 
            className="transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:-translate-y-full" 
            style={{ transitionDelay: `${i * 0.015}s` }}
          >
            {char === ' ' ? '\u00A0' : char}
          </span>
        ))}
      </span>
      <span className="absolute inset-0 flex" aria-hidden="true">
        {text.split('').map((char, i) => (
          <span 
            key={i} 
            className="transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] translate-y-full group-hover:translate-y-0" 
            style={{ transitionDelay: `${i * 0.015}s` }}
          >
            {char === ' ' ? '\u00A0' : char}
          </span>
        ))}
      </span>
    </span>
  );

  if (to) {
    return <Link to={to} className={`group inline-block ${className}`} onClick={onClick}>{content}</Link>;
  }
  if (href) {
    return <a href={href} className={`group inline-block ${className}`} onClick={onClick}>{content}</a>;
  }
  return <button onClick={onClick} className={`group inline-block ${className}`}>{content}</button>;
}
