import React from 'react';

interface NavItem {
  id: string;
  label: string;
  icon: React.ReactNode;
}

interface SimfloNavigationProps {
  activeItem: string;
  onItemClick: (id: string) => void;
}

const navItems: NavItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: '📊' },
  { id: 'documents', label: 'Documents', icon: '📄' },
  { id: 'slides', label: 'Slides', icon: '🎯' },
  { id: 'spreadsheets', label: 'Spreadsheets', icon: '📈' },
  { id: 'chat', label: 'Chat', icon: '💬' },
];

const SimfloNavigation: React.FC<SimfloNavigationProps> = ({ activeItem, onItemClick }) => {
  return (
    <nav className="bg-white border-b border-simflo-border">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-8">
            <div className="text-xl font-bold text-simflo-purple">Simflo</div>
            <div className="flex space-x-1">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => onItemClick(item.id)}
                  className={`px-3 py-2 rounded-simflo-button text-sm font-medium transition-colors duration-200 ${
                    activeItem === item.id
                      ? 'bg-simflo-purple text-white'
                      : 'text-simflo-text-secondary hover:text-simflo-text hover:bg-simflo-bg-secondary'
                  }`}
                >
                  <span className="mr-2">{item.icon}</span>
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default SimfloNavigation;