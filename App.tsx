import React, { useState } from 'react';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { ChatModal } from './components/ChatModal';
import { NavItem, ViewState } from './types';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<string>(ViewState.NEWS);
  const [isChatOpen, setIsChatOpen] = useState(false);

  const navItems: NavItem[] = [
    { label: 'Home', href: ViewState.HOME },
    { label: 'Profile', href: ViewState.PROFILE },
    { label: 'News', href: ViewState.NEWS },
    { label: 'Sculpture', href: ViewState.SCULPTURE },
    { label: 'Painting', href: ViewState.PAINTING },
    { label: 'Archive', href: ViewState.ARCHIVE },
    { label: 'Contact', href: ViewState.CONTACT },
  ];

  const handleNavigate = (view: string) => {
    if (view === ViewState.HOME) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        setCurrentView(ViewState.NEWS); // Reset to default content view
        return;
    }
    
    if (view === ViewState.CONTACT) {
        setIsChatOpen(true);
        // We don't change the main view content for contact, just open modal
        return;
    }

    setCurrentView(view);
    // Scroll past hero to content
    const contentElement = document.getElementById('content-area');
    if (contentElement) {
        contentElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen w-full flex flex-col bg-white">
        
        {/* Top Hero Section */}
        <Hero />

        {/* Navigation Bar - Sticks between Hero and Content */}
        <div className="sticky top-0 z-30">
            <Navigation 
                items={navItems} 
                currentView={currentView}
                onNavigate={handleNavigate}
            />
        </div>

        {/* Content Area */}
        <main id="content-area" className="flex-grow w-full max-w-7xl mx-auto px-4 py-16 md:px-12 md:py-24 bg-white min-h-[60vh]">
            
            {/* News View (Default) */}
            {(currentView === ViewState.NEWS || currentView === ViewState.HOME) && (
                 <div className="max-w-3xl mx-auto space-y-16 animate-[fadeIn_0.5s_ease-out]">
                    <div className="space-y-2">
                        <p className="font-display text-xl text-neutral-800">2024.10.15</p>
                        <p className="text-neutral-600 font-light leading-relaxed">
                            Solo Exhibition "Silent Forms" at Galerie Perrotin, Paris. <br/>
                            Opening reception on October 15th, 18:00 - 21:00.
                        </p>
                    </div>

                    <div className="space-y-2">
                        <p className="font-display text-xl text-neutral-800">2024.08.02</p>
                        <p className="text-neutral-600 font-light leading-relaxed">
                            Sculpture section updated with new works from the "Void" series.
                        </p>
                    </div>

                    <div className="space-y-2">
                        <p className="font-display text-xl text-neutral-800">2024.06.20</p>
                        <p className="text-neutral-600 font-light leading-relaxed">
                            Featured in ArtReview Magazine, Issue 124. Interview regarding sustainable materials in modern sculpture.
                        </p>
                    </div>

                    <div className="space-y-2">
                        <p className="font-display text-xl text-neutral-800">2024.03.10</p>
                        <p className="text-neutral-600 font-light leading-relaxed">
                            Archive updated. Added early sketches and prototypes from 2018-2020.
                        </p>
                    </div>
                 </div>
            )}

            {/* Profile View */}
            {currentView === ViewState.PROFILE && (
                 <div className="max-w-3xl mx-auto animate-[fadeIn_0.5s_ease-out] grid grid-cols-1 md:grid-cols-2 gap-12">
                     <div className="aspect-[3/4] bg-neutral-100">
                        <img src="https://images.unsplash.com/photo-1544531586-fde5298cdd40?q=80&w=1000&auto=format&fit=crop" alt="Profile" className="w-full h-full object-cover grayscale contrast-125" />
                     </div>
                     <div className="flex flex-col justify-center space-y-6">
                        <h2 className="font-display text-3xl font-semibold">Ingrid Aszkenasy</h2>
                        <p className="text-neutral-600 font-light leading-relaxed">
                            Born in Berlin, 1988. <br/><br/>
                            Ingrid Aszkenasy explores the intersection of raw material and negative space. Her work challenges the viewer's perception of weight and balance. Using primarily reclaimed steel, clay, and organic binders, she creates forms that feel both ancient and futuristic.
                        </p>
                        <div className="pt-4 space-y-1 text-sm text-neutral-500">
                            <p>2012 MFA, University of the Arts Berlin</p>
                            <p>2015 Residency, Villa Kujoyama, Kyoto</p>
                            <p>2020 Prize for Young Sculpture, Hamburg</p>
                        </div>
                     </div>
                 </div>
            )}

            {/* Works Grids (Sculpture / Painting) */}
            {(currentView === ViewState.SCULPTURE || currentView === ViewState.PAINTING || currentView === ViewState.ARCHIVE) && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 animate-[fadeIn_0.5s_ease-out]">
                    {[1, 2, 3, 4, 5, 6].map((i) => (
                        <div key={i} className="group cursor-pointer">
                            <div className="aspect-square bg-neutral-100 overflow-hidden mb-3">
                                <img 
                                    src={`https://picsum.photos/800/800?random=${i + (currentView === ViewState.PAINTING ? 100 : 0)}`} 
                                    alt="Work" 
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                            </div>
                            <p className="font-display text-lg text-neutral-800">Untitled No. {i}</p>
                            <p className="text-xs text-neutral-500 font-light uppercase tracking-wide">
                                {currentView === ViewState.SCULPTURE ? 'Bronze, 2023' : 'Oil on Canvas, 2024'}
                            </p>
                        </div>
                    ))}
                </div>
            )}
        </main>

        <ChatModal 
            isOpen={isChatOpen} 
            onClose={() => setIsChatOpen(false)} 
        />
        
        <footer className="w-full bg-neutral-100 py-12 text-center text-xs text-neutral-400 uppercase tracking-widest">
            © 2024 Ingrid Aszkenasy
        </footer>
    </div>
  );
};

export default App;