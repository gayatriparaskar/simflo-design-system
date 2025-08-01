import React from 'react';

interface BaseBadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'primary' | 'success' | 'warning' | 'error';
  size?: 'small' | 'medium' | 'large';
  className?: string;
  [key: string]: any;
}

const BaseBadge: React.FC<BaseBadgeProps> = ({
  children,
  variant = 'default',
  size = 'medium',
  className = '',
  ...props
}) => {
  const variants = {
    default: 'bg-simflo-bg-secondary text-simflo-text',
    primary: 'bg-simflo-purple text-white',
    success: 'bg-simflo-success text-white',
    warning: 'bg-simflo-warning text-simflo-text',
    error: 'bg-simflo-error text-white'
  };

  const sizes = {
    small: 'px-2 py-1 text-xs',
    medium: 'px-3 py-1 text-sm',
    large: 'px-4 py-2 text-base'
  };

  return (
    <span
      className={`inline-flex items-center font-medium rounded-simflo-avatar ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </span>
  );
};

export default BaseBadge; 