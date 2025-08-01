import React from 'react';

interface BaseInputProps {
  type?: string;
  placeholder?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  disabled?: boolean;
  error?: boolean;
  className?: string;
  [key: string]: any;
}

const BaseInput: React.FC<BaseInputProps> = ({
  type = 'text',
  placeholder,
  value,
  onChange,
  disabled = false,
  error = false,
  className = '',
  ...props
}) => {
  return (
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      disabled={disabled}
      className={`w-full px-3 py-2 border rounded-simflo-button transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-simflo-purple focus:ring-opacity-20 ${
        error
          ? 'border-simflo-error focus:border-simflo-error'
          : 'border-simflo-border focus:border-simflo-purple'
      } ${disabled ? 'bg-simflo-bg-secondary cursor-not-allowed' : 'bg-white'} ${className}`}
      {...props}
    />
  );
};

export default BaseInput; 