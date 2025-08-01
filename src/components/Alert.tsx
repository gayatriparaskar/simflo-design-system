import React from 'react';

interface AlertProps {
  children: React.ReactNode;
  variant?: 'success' | 'warning' | 'error' | 'info';
  title?: string;
  onClose?: () => void;
  className?: string;
}

const Alert: React.FC<AlertProps> = ({
  children,
  variant = 'info',
  title,
  onClose,
  className = ''
}) => {
  const variants = {
    success: 'bg-green-50 border-simflo-success text-green-800',
    warning: 'bg-yellow-50 border-simflo-warning text-yellow-800',
    error: 'bg-red-50 border-simflo-error text-red-800',
    info: 'bg-blue-50 border-blue-400 text-blue-800'
  };

  const icons = {
    success: '✅',
    warning: '⚠️',
    error: '❌',
    info: 'ℹ️'
  };

  return (
    <div className={`p-4 rounded-simflo-button border-l-4 flex items-start space-x-3 ${variants[variant]} ${className}`}>
      <span className="text-lg">{icons[variant]}</span>
      <div className="flex-1">
        {title && <h4 className="font-medium mb-1">{title}</h4>}
        <div>{children}</div>
      </div>
      {onClose && (
        <button
          onClick={onClose}
          className="text-current hover:opacity-70"
        >
          ✕
        </button>
      )}
    </div>
  );
};

export default Alert; 