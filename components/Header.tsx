
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="text-center py-16 px-4">
      <h1 className="font-serif text-5xl md:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-brand-accent to-brand-accent2 mb-4">
        Keluarga Lestiyant
      </h1>
      <p className="max-w-3xl mx-auto text-brand-soft text-lg">
        Website hangat untuk Aldo, Nanda, Bunda, dan Ayah. Ada cerita singkat, countdown ulang tahun, dan galeri kenangan kita.
      </p>
    </header>
  );
};

export default Header;
