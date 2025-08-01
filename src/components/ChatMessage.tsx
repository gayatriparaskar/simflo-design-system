import React from 'react';

interface ChatMessageProps {
  message: string;
  sender: string;
  timestamp: string;
  isOwn?: boolean;
}

const ChatMessage: React.FC<ChatMessageProps> = ({ message, sender, timestamp, isOwn = false }) => {
  return (
    <div className={`flex ${isOwn ? 'justify-end' : 'justify-start'} mb-4`}>
      <div className={`max-w-xs lg:max-w-md px-4 py-2 rounded-simflo-card ${
        isOwn
          ? 'bg-simflo-purple text-white'
          : 'bg-simflo-bg-secondary text-simflo-text'
      }`}>
        {!isOwn && (
          <p className="text-xs font-medium text-simflo-text-secondary mb-1">
            {sender}
          </p>
        )}
        <p className="text-sm">{message}</p>
        <p className={`text-xs mt-1 ${
          isOwn ? 'text-white text-opacity-70' : 'text-simflo-text-secondary'
        }`}>
          {timestamp}
        </p>
      </div>
    </div>
  );
};

export default ChatMessage; 