import React from 'react';
import BaseCard from './BaseCard';

interface DocumentTemplateProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  onClick?: () => void;
}

const DocumentTemplate: React.FC<DocumentTemplateProps> = ({ title, description, icon, onClick }) => {
  return (
    <BaseCard className="cursor-pointer hover:simflo-shadow-hover transition-shadow duration-200" onClick={onClick}>
      <div className="flex items-start space-x-4">
        <div className="text-3xl">{icon}</div>
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-simflo-text mb-2">{title}</h3>
          <p className="text-sm text-simflo-text-secondary">{description}</p>
        </div>
      </div>
    </BaseCard>
  );
};

export default DocumentTemplate; 