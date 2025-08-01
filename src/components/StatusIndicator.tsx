import React from 'react';

interface StatusIndicatorProps {
  status: 'online' | 'offline' | 'busy' | 'away';
  label?: string;
}

const StatusIndicator: React.FC<StatusIndicatorProps> = ({ status, label }) => {
  const statusConfig = {
    online: { color: 'bg-simflo-success', label: 'Online' },
    offline: { color: 'bg-simflo-text-secondary', label: 'Offline' },
    busy: { color: 'bg-simflo-warning', label: 'Busy' },
    away: { color: 'bg-simflo-error', label: 'Away' }
  };

  const config = statusConfig[status] || statusConfig.offline;

  return (
    <div className="flex items-center space-x-2">
      <div className={`w-2 h-2 rounded-full ${config.color}`}></div>
      <span className="text-sm text-simflo-text-secondary">
        {label || config.label}
      </span>
    </div>
  );
};

export default StatusIndicator; 