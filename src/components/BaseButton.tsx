import React from 'react';

interface BaseButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'small' | 'medium' | 'large';
  disabled?: boolean;
  onClick?: () => void;
  className?: string;
  [key: string]: any;
}

const BaseButton: React.FC<BaseButtonProps> = ({
  children,
  variant = 'primary',
  size = 'medium',
  disabled = false,
  onClick,
  className = '',
  ...props
}) => {
  const baseStyles = 'inline-flex items-center justify-center font-medium rounded-simflo-button transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-simflo-purple focus:ring-opacity-20';

  const variants = {
    primary: 'bg-simflo-purple text-white hover:bg-opacity-90 disabled:bg-opacity-50',
    secondary: 'bg-simflo-bg-secondary text-simflo-text hover:bg-gray-200 disabled:bg-opacity-50',
    outline: 'border border-simflo-border text-simflo-text hover:bg-simflo-bg-secondary disabled:opacity-50',
    ghost: 'text-simflo-purple hover:bg-simflo-purple hover:bg-opacity-10 disabled:opacity-50'
  };

  const sizes = {
    small: 'px-3 py-1.5 text-sm',
    medium: 'px-4 py-2 text-base',
    large: 'px-6 py-3 text-lg'
  };

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${disabled ? 'cursor-not-allowed' : ''} ${className}`}
      disabled={disabled}
      onClick={onClick}
      {...props}
    >
      {children}
    </button>
  );
};

export default BaseButton; 