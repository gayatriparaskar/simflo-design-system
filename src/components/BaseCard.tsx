import React from 'react';

interface BaseCardProps {
  children: React.ReactNode;
  className?: string;
  [key: string]: any;
}

const BaseCard: React.FC<BaseCardProps> = ({ children, className = '', ...props }) => {
  return (
    <div
      className={`bg-white rounded-simflo-card border border-simflo-border p-6 simflo-shadow ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

export default BaseCard; 