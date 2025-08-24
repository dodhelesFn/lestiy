
import React from 'react';
import Header from './components/Header';
import Navigation from './components/Navigation';
import ProfileGrid from './components/ProfileGrid';
import Gallery from './components/Gallery';
import Footer from './components/Footer';

const App: React.FC = () => {
  const navLinks = [
    { id: 'profiles', label: 'Profil' },
    { id: 'gallery', label: 'Galeri' },
  ];

  return (
    <div className="relative min-h-screen overflow-x-hidden">
       <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.3),rgba(255,255,255,0))] -z-10"></div>
      <Header />
      <Navigation links={navLinks} />
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <ProfileGrid />
        <Gallery />
      </main>
      <Footer />
    </div>
  );
};

export default App;
