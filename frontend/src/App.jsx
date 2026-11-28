import React, { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Navbar } from './components/Navbar';
import { HeroShortener } from './components/HeroShortener';
import { Dashboard } from './components/Dashboard';
import { Features } from './components/Features';
import { Footer } from './components/Footer';
import { AuthModal } from './components/AuthModal';
import { QRCodeModal } from './components/QRCodeModal';
import { Toast } from './components/Toast';

function AppContent() {
  const { isAuthenticated } = useAuth();
  const [activeTab, setActiveTab] = useState('home'); // 'home' | 'dashboard' | 'features'
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState('login');
  const [qrModalLink, setQrModalLink] = useState(null);
  const [toast, setToast] = useState(null);

  const notify = (message, type = 'info') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast((prev) => (prev?.message === message ? null : prev));
    }, 3500);
  };

  const handleOpenAuth = (mode = 'login') => {
    setAuthMode(mode);
    setIsAuthOpen(true);
  };

  const handleOpenQrCode = (link) => {
    setQrModalLink(link);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#090a0f] text-slate-100 bg-mesh-glow relative">
      <Navbar
        onOpenAuth={() => handleOpenAuth('login')}
        onOpenDashboard={() => setActiveTab('dashboard')}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      <main className="flex-1">
        {activeTab === 'home' && (
          <>
            <HeroShortener
              onOpenAuth={() => handleOpenAuth('login')}
              onOpenQrCode={handleOpenQrCode}
              onLinkCreated={(newLink) => {
                // If user is authenticated, give option or notification
              }}
              notify={notify}
            />
            {isAuthenticated && (
              <div className="border-t border-slate-800/80">
                <Dashboard
                  onOpenQrCode={handleOpenQrCode}
                  notify={notify}
                  onGoToShortener={() => {
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                />
              </div>
            )}
            {!isAuthenticated && (
              <div className="border-t border-slate-800/80">
                <Features onGetStarted={() => handleOpenAuth('signup')} />
              </div>
            )}
          </>
        )}

        {activeTab === 'dashboard' && (
          <Dashboard
            onOpenQrCode={handleOpenQrCode}
            notify={notify}
            onGoToShortener={() => {
              setActiveTab('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {activeTab === 'features' && (
          <Features
            onGetStarted={() => {
              if (isAuthenticated) {
                setActiveTab('home');
              } else {
                handleOpenAuth('signup');
              }
            }}
          />
        )}
      </main>

      <Footer />

      {/* Modals & Popups */}
      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        initialMode={authMode}
        onSuccess={(msg) => notify(msg, 'success')}
      />

      <QRCodeModal
        isOpen={!!qrModalLink}
        link={qrModalLink}
        onClose={() => setQrModalLink(null)}
        onCopySuccess={(msg) => notify(msg, 'success')}
      />

      <Toast toast={toast} onClose={() => setToast(null)} />
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
