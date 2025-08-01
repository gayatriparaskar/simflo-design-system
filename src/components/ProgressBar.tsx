import React from 'react';

interface ProgressBarProps {
  value?: number;
  max?: number;
  label?: string;
  className?: string;
}

const ProgressBar: React.FC<ProgressBarProps> = ({ value = 0, max = 100, label, className = '' }) => {
  const percentage = Math.min(Math.max((value / max) * 100, 0), 100);

  return (
    <div className={`w-full ${className}`}>
      {label && (
        <div className="flex justify-between text-sm text-simflo-text-secondary mb-2">
          <span>{label}</span>
          <span>{Math.round(percentage)}%</span>
        </div>
      )}
      <div className="w-full bg-simflo-bg-secondary rounded-simflo-avatar h-2">
        <div
          className="bg-simflo-purple h-2 rounded-simflo-avatar transition-all duration-300"
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
    </div>
  );
};

export default ProgressBar; 