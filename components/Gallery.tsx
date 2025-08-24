
import React from 'react';
import { GALLERY_IMAGES } from '../constants';
import { useFadeIn } from '../hooks/useFadeIn';

interface GalleryItemProps {
  src: string;
  caption: string;
  index: number;
}

const GalleryItem: React.FC<GalleryItemProps> = ({ src, caption, index }) => {
  const [ref, isVisible] = useFadeIn();
  return (
    <figure 
      ref={ref}
      className={`group relative overflow-hidden rounded-lg transition-all duration-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
      style={{ transitionDelay: `${(index % 5) * 50}ms` }}
    >
      <img src={src} alt={caption} className="w-full h-52 object-cover transition-transform duration-300 group-hover:scale-110" />
      <figcaption className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/80 to-transparent p-3 text-white text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-y-4 group-hover:translate-y-0">
        {caption}
      </figcaption>
    </figure>
  );
}

const Gallery: React.FC = () => {
  return (
    <section id="gallery" className="py-16">
      <div className="text-center mb-12">
        <h2 className="font-serif text-4xl font-bold">Galeri Kenangan</h2>
        <p className="max-w-2xl mx-auto text-brand-soft mt-2">
          Kumpulan momen acak yang mewakili cerita kebersamaan keluarga Lestiyant.
        </p>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
        {GALLERY_IMAGES.map((image, index) => (
          <GalleryItem key={image.id} src={image.src} caption={image.caption} index={index}/>
        ))}
      </div>
    </section>
  );
};

export default Gallery;
