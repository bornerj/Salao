import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { PlansSection } from './components/PlansSection';
import { ServicesSection } from './components/ServicesSection';
import { Footer } from './components/Footer';
import { SubscriptionModal } from './components/SubscriptionModal';
import { AboutModal } from './components/AboutModal';
import { FranchiseModal } from './components/FranchiseModal';
import { AiAssistant } from './components/AiAssistant';
import { AdminPanel } from './components/AdminPanel';
import { Plan } from './types';

function App() {
  // Modal States
  const [selectedPlan, setSelectedPlan] = useState<Plan | null>(null);
  const [isSubscriptionOpen, setIsSubscriptionOpen] = useState(false);
  const [isAboutOpen, setIsAboutOpen] = useState(false);
  const [isFranchiseOpen, setIsFranchiseOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  
  // Chat States
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [selectedServiceForChat, setSelectedServiceForChat] = useState<string | null>(null);

  // Handlers
  const handleSelectPlan = (plan: Plan) => {
    setSelectedPlan(plan);
    setIsSubscriptionOpen(true);
  };

  const handleOpenChat = (service?: string) => {
    if (service) {
      setSelectedServiceForChat(service);
    } else {
      setSelectedServiceForChat(null);
    }
    setIsChatOpen(true);
  };

  return (
    <div className="min-h-screen bg-midnight-900 text-gray-200 font-sans selection:bg-tiffany selection:text-midnight-900">
      <Header 
        onOpenChat={() => handleOpenChat()} 
        onOpenAbout={() => setIsAboutOpen(true)}
        onOpenFranchise={() => setIsFranchiseOpen(true)}
      />
      
      <main>
        <Hero onOpenChat={() => handleOpenChat()} />
        <ServicesSection onServiceSelect={(serviceName) => handleOpenChat(serviceName)} />
        <PlansSection onSelectPlan={handleSelectPlan} />
      </main>

      <Footer onOpenAdmin={() => setIsAdminOpen(true)} />
      
      {/* Modals */}
      <SubscriptionModal 
        plan={selectedPlan} 
        isOpen={isSubscriptionOpen} 
        onClose={() => setIsSubscriptionOpen(false)} 
      />

      <AboutModal 
        isOpen={isAboutOpen}
        onClose={() => setIsAboutOpen(false)}
      />

      <FranchiseModal
        isOpen={isFranchiseOpen}
        onClose={() => setIsFranchiseOpen(false)}
      />

      <AdminPanel 
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
      />

      {/* Chat Assistant */}
      <AiAssistant 
        isOpen={isChatOpen} 
        onToggle={() => setIsChatOpen(!isChatOpen)} 
        initialService={selectedServiceForChat}
      />
    </div>
  );
}

export default App;