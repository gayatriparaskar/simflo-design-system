import React, { useState } from 'react';
import BaseButton from './components/BaseButton';
import BaseInput from './components/BaseInput';
import BaseCard from './components/BaseCard';
import BaseBadge from './components/BaseBadge';
import FormField from './components/FormField';
import StatusIndicator from './components/StatusIndicator';
import ChatMessage from './components/ChatMessage';
import ProgressBar from './components/ProgressBar';
import Modal from './components/Modal';
import Alert from './components/Alert';
import DocumentTemplate from './components/DocumentTemplate';

const sections = [
  { id: 'buttons', name: 'Buttons', icon: '🔘' },
  { id: 'forms', name: 'Forms', icon: '📝' },
  { id: 'layout', name: 'Layout', icon: '📐' },
  { id: 'feedback', name: 'Feedback', icon: '💬' },
  { id: 'templates', name: 'Templates', icon: '📄' },
  { id: 'chat', name: 'Chat', icon: '💭' },
];

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState('buttons');
  const [modalOpen, setModalOpen] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [alertVisible, setAlertVisible] = useState(true);

  const renderSection = () => {
    switch (activeSection) {
      case 'buttons':
        return (
          <div className="space-y-8">
            <BaseCard>
              <h3 className="text-xl font-semibold text-simflo-text mb-6">Button Variants</h3>
              <div className="flex flex-wrap gap-4">
                <BaseButton variant="primary">Primary</BaseButton>
                <BaseButton variant="secondary">Secondary</BaseButton>
                <BaseButton variant="outline">Outline</BaseButton>
                <BaseButton variant="ghost">Ghost</BaseButton>
              </div>
            </BaseCard>
            <BaseCard>
              <h3 className="text-xl font-semibold text-simflo-text mb-6">Button Sizes</h3>
              <div className="flex items-center gap-4">
                <BaseButton size="small">Small</BaseButton>
                <BaseButton size="medium">Medium</BaseButton>
                <BaseButton size="large">Large</BaseButton>
              </div>
            </BaseCard>
            <BaseCard>
              <h3 className="text-xl font-semibold text-simflo-text mb-6">Button States</h3>
              <div className="flex gap-4">
                <BaseButton>Normal</BaseButton>
                <BaseButton disabled>Disabled</BaseButton>
              </div>
            </BaseCard>
          </div>
        );
      case 'forms':
        return (
          <div className="space-y-8">
            <BaseCard>
              <h3 className="text-xl font-semibold text-simflo-text mb-6">Form Controls</h3>
              <div className="space-y-6 max-w-md">
                <FormField label="Full Name">
                  <BaseInput
                    placeholder="Enter your full name"
                    value={inputValue}
                    onChange={e => setInputValue(e.target.value)}
                  />
                </FormField>
                <FormField label="Email Address">
                  <BaseInput type="email" placeholder="your@email.com" />
                </FormField>
                <FormField label="Message">
                  <textarea
                    className="w-full px-3 py-2 border border-simflo-border rounded-simflo-button focus:outline-none focus:ring-2 focus:ring-simflo-purple focus:ring-opacity-20 focus:border-simflo-purple"
                    rows={4}
                    placeholder="Enter your message"
                  />
                </FormField>
                <FormField label="Error State" error="This field is required">
                  <BaseInput placeholder="This has an error" error={true} />
                </FormField>
              </div>
            </BaseCard>
          </div>
        );
      case 'layout':
        return (
          <div className="space-y-8">
            <BaseCard>
              <h3 className="text-xl font-semibold text-simflo-text mb-4">Card Component</h3>
              <p className="text-simflo-text-secondary">This is a card component with Simflo's signature styling - 12px border radius, subtle shadow, and clean borders.</p>
            </BaseCard>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <BaseCard>
                <h4 className="font-semibold text-simflo-text mb-2">Card 1</h4>
                <p className="text-simflo-text-secondary text-sm">Content for the first card in a grid layout using Simflo's 8px spacing system.</p>
              </BaseCard>
              <BaseCard>
                <h4 className="font-semibold text-simflo-text mb-2">Card 2</h4>
                <p className="text-simflo-text-secondary text-sm">Content for the second card showcasing consistent spacing and typography.</p>
              </BaseCard>
            </div>
            <BaseCard>
              <h3 className="text-xl font-semibold text-simflo-text mb-6">Progress Indicators</h3>
              <div className="space-y-6">
                <ProgressBar value={25} label="Project Progress" />
                <ProgressBar value={60} label="Upload Status" />
                <ProgressBar value={85} label="Completion Rate" />
              </div>
            </BaseCard>
          </div>
        );
      case 'feedback':
        return (
          <div className="space-y-8">
            <BaseCard>
              <h3 className="text-xl font-semibold text-simflo-text mb-6">Alerts</h3>
              <div className="space-y-4">
                {alertVisible && (
                  <Alert
                    variant="info"
                    title="Information"
                    onClose={() => setAlertVisible(false)}
                  >
                    This is an informational alert using Simflo's design system.
                  </Alert>
                )}
                <Alert variant="success" title="Success">
                  Your action was completed successfully!
                </Alert>
                <Alert variant="warning" title="Warning">
                  Please review your input before proceeding.
                </Alert>
                <Alert variant="error" title="Error">
                  Something went wrong. Please try again.
                </Alert>
              </div>
            </BaseCard>
            <BaseCard>
              <h3 className="text-xl font-semibold text-simflo-text mb-6">Badges & Status</h3>
              <div className="space-y-6">
                <div>
                  <h4 className="font-medium text-simflo-text mb-3">Badges</h4>
                  <div className="flex flex-wrap gap-2">
                    <BaseBadge>Default</BaseBadge>
                    <BaseBadge variant="primary">Primary</BaseBadge>
                    <BaseBadge variant="success">Success</BaseBadge>
                    <BaseBadge variant="warning">Warning</BaseBadge>
                    <BaseBadge variant="error">Error</BaseBadge>
                  </div>
                </div>
                <div>
                  <h4 className="font-medium text-simflo-text mb-3">Status Indicators</h4>
                  <div className="space-y-2">
                    <StatusIndicator status="online" />
                    <StatusIndicator status="busy" />
                    <StatusIndicator status="away" />
                    <StatusIndicator status="offline" />
                  </div>
                </div>
              </div>
            </BaseCard>
            <BaseCard>
              <h3 className="text-xl font-semibold text-simflo-text mb-6">Modal Dialog</h3>
              <BaseButton onClick={() => setModalOpen(true)}>Open Modal</BaseButton>
              <Modal
                isOpen={modalOpen}
                onClose={() => setModalOpen(false)}
                title="Simflo Modal"
              >
                <p className="text-simflo-text-secondary mb-6">This modal follows Simflo's design principles with proper spacing, typography, and the signature purple accent.</p>
                <div className="flex justify-end space-x-3">
                  <BaseButton variant="outline" onClick={() => setModalOpen(false)}>
                    Cancel
                  </BaseButton>
                  <BaseButton onClick={() => setModalOpen(false)}>
                    Confirm
                  </BaseButton>
                </div>
              </Modal>
            </BaseCard>
          </div>
        );
      case 'templates':
        return (
          <div className="space-y-8">
            <BaseCard>
              <h3 className="text-xl font-semibold text-simflo-text mb-6">Document Templates</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <DocumentTemplate
                  icon="📄"
                  title="Document Template"
                  description="Create professional documents with Simflo's clean formatting"
                  onClick={() => {}}
                />
                <DocumentTemplate
                  icon="🎯"
                  title="Slide Template"
                  description="Build engaging presentations with modern design"
                  onClick={() => {}}
                />
                <DocumentTemplate
                  icon="📈"
                  title="Spreadsheet Template"
                  description="Organize data with clean, functional layouts"
                  onClick={() => {}}
                />
                <DocumentTemplate
                  icon="📋"
                  title="Report Template"
                  description="Generate professional reports with consistent styling"
                  onClick={() => {}}
                />
              </div>
            </BaseCard>
          </div>
        );
      case 'chat':
        return (
          <div className="space-y-8">
            <BaseCard>
              <h3 className="text-xl font-semibold text-simflo-text mb-6">Chat Interface</h3>
              <div className="bg-simflo-bg-secondary rounded-simflo-card p-4 h-64 overflow-y-auto">
                <ChatMessage
                  message="Hey! How's the new design system coming along?"
                  sender="Alex"
                  timestamp="2:30 PM"
                />
                <ChatMessage
                  message="It's looking great! The Simflo purple really makes everything pop."
                  sender="You"
                  timestamp="2:32 PM"
                  isOwn={true}
                />
                <ChatMessage
                  message="I love the clean, minimalist approach. Very professional!"
                  sender="Alex"
                  timestamp="2:33 PM"
                />
                <ChatMessage
                  message="Thanks! The Inter font and 8px grid system really help with consistency."
                  sender="You"
                  timestamp="2:35 PM"
                  isOwn={true}
                />
              </div>
              <div className="mt-4 flex space-x-2">
                <BaseInput placeholder="Type your message..." className="flex-1" />
                <BaseButton>Send</BaseButton>
              </div>
            </BaseCard>
          </div>
        );
      default:
        return <div>Select a section to view components</div>;
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white border-b border-simflo-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div>
              <h1 className="text-2xl font-bold text-simflo-purple">Simflo Design System</h1>
              <p className="text-simflo-text-secondary mt-1">Modern, Professional, Friendly, Minimalist</p>
            </div>
            <div className="flex items-center space-x-4">
              <BaseBadge variant="primary">v1.0.0</BaseBadge>
              <BaseButton variant="outline" size="small">Documentation</BaseButton>
            </div>
          </div>
        </div>
      </header>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-8">
          {/* Sidebar */}
          <aside className="w-64 flex-shrink-0">
            <BaseCard className="sticky top-8">
              <nav className="space-y-1">
                {sections.map(section => (
                  <button
                    key={section.id}
                    onClick={() => setActiveSection(section.id)}
                    className={`w-full flex items-center px-3 py-2 text-left rounded-simflo-button transition-colors duration-200 ${
                      activeSection === section.id
                        ? 'bg-simflo-purple text-white'
                        : 'text-simflo-text-secondary hover:text-simflo-text hover:bg-simflo-bg-secondary'
                    }`}
                  >
                    <span className="mr-3">{section.icon}</span>
                    {section.name}
                  </button>
                ))}
              </nav>
            </BaseCard>
          </aside>
          {/* Main Content */}
          <main className="flex-1">
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-simflo-text mb-2">
                {sections.find(s => s.id === activeSection)?.name}
              </h2>
              <p className="text-simflo-text-secondary">
                Explore the {sections.find(s => s.id === activeSection)?.name.toLowerCase()} components built with Simflo's design principles.
              </p>
            </div>
            <div>{renderSection()}</div>
          </main>
        </div>
      </div>
    </div>
  );
};

export default App;
