import { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
}

function Card({ children, className = '' }: CardProps) {
  return (
    <div className={`bg-white rounded-2xl shadow-lg p-6 md:p-8 w-full max-w-md mx-auto ${className}`}>
      {children}
    </div>
  );
}

export default Card;
