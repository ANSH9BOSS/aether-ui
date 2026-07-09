import React, { useState, useEffect } from 'react';
import { LoadingScreen } from './components/LoadingScreen';
import { Footer } from './components/ui/modem-animated-footer';
import { UIComponentsPage } from './components/UIComponentsPage';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Github, 
  Mail, 
  MessageSquare, 
  Code2, 
  Twitter
} from 'lucide-react';

type AppState = 'loading' | 'ui-components';

function App() {
  const [appState, setAppState] = useState<AppState>('loading');

  useEffect(() => {
    const loadingTimer = setTimeout(() => setAppState('ui-components'), 1500);
    return () => clearTimeout(loadingTimer);
  }, []);

  const socialLinks = [
    { icon: <Twitter className="w-5 h-5" />, href: "https://twitter.com", label: "Twitter" },
    { icon: <Github className="w-5 h-5" />, href: "https://github.com", label: "GitHub" },
    { icon: <MessageSquare className="w-5 h-5" />, href: "https://discord.com/users/ansh9boss", label: "Discord" },
    { icon: <Mail className="w-5 h-5" />, href: "mailto:anshkumar19zx@gmail.com", label: "Email" },
  ];

  const navLinks = [
    { label: "Box Loader", href: "#3d-box-loader" },
    { label: "Gooey Text", href: "#gooey-text" },
    { label: "Vaporize Text", href: "#vaporize-text" },
    { label: "ASCII Glitch", href: "#ascii-text" },
    { label: "3D Stack", href: "#card-swap" },
    { label: "Lanyard Physics", href: "#physics-lanyard" },
    { label: "Fibonacci Spiral", href: "#spiral-background" },
  ];

  // Scroll to Top instantly when mounting
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [appState]);

  return (
    <div className="min-h-screen bg-neutral-50 transition-colors duration-500 overflow-x-hidden">
      {/* Sticky Header */}
      {appState === 'ui-components' && (
        <motion.header 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-neutral-200/50 px-6 py-4"
        >
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Code2 className="w-6 h-6 text-purple-600" />
              <span className="text-xl font-black tracking-tighter text-neutral-900 uppercase italic">Aether UI</span>
              <span className="hidden sm:inline-block text-[10px] font-mono font-bold uppercase tracking-widest text-purple-600 bg-purple-50 border border-purple-100 px-2 py-0.5 rounded-full">
                Creative Lab v1.0
              </span>
            </div>
            <div className="flex items-center gap-5">
              {socialLinks.map((link) => (
                <a 
                  key={link.label} 
                  href={link.href} 
                  target="_blank" 
                  rel="noreferrer" 
                  className="text-neutral-500 hover:text-purple-600 transition-colors"
                  title={link.label}
                >
                  {link.icon}
                </a>
              ))}
            </div>
          </div>
        </motion.header>
      )}

      <AnimatePresence mode="wait">
        {appState === 'loading' && (
          <motion.div
            key="loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.1, filter: "blur(20px)" }}
            transition={{ duration: 0.8 }}
            className="fixed inset-0 z-[10000]"
          >
            <LoadingScreen />
          </motion.div>
        )}

        {appState === 'ui-components' && (
          <motion.div 
            key="ui-components" 
            initial={{ opacity: 0, y: 50 }} 
            animate={{ opacity: 1, y: 0 }} 
            exit={{ opacity: 0, y: -50 }} 
            className="w-full"
          >
            <UIComponentsPage />
            <Footer 
              brandName="Aether UI" 
              brandDescription="A premium aesthetic-focused React + Tailwind UI component library featuring WebGL shaders, rigid-body physics, and kinetic animation layers." 
              socialLinks={socialLinks} 
              navLinks={navLinks} 
              creatorName="ANSH9BOSS" 
              creatorUrl="https://github.com/ANSH9BOSS" 
              brandIcon={<Code2 className="w-8 sm:w-10 md:w-14 h-8 sm:h-10 md:h-14 text-purple-600 drop-shadow-lg" />} 
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;