import { useState } from 'react';
import Modal from './Modal';

/** Grid of images that open into a lightbox modal on click. */
const ImageGallery = ({ images = [], alt = 'Screenshot' }) => {
  const [activeIndex, setActiveIndex] = useState(null);

  if (!images.length) return null;

  return (
    <>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {images.map((src, index) => (
          <button
            key={src}
            type="button"
            onClick={() => setActiveIndex(index)}
            className="group overflow-hidden rounded-xl border border-border/60 focus-visible:outline-2 focus-visible:outline-accent"
          >
            <img
              src={src}
              alt={`${alt} ${index + 1}`}
              loading="lazy"
              className="aspect-video w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </button>
        ))}
      </div>
      <Modal isOpen={activeIndex !== null} onClose={() => setActiveIndex(null)} title={alt}>
        {activeIndex !== null && (
          <img src={images[activeIndex]} alt={`${alt} ${activeIndex + 1}`} className="w-full rounded-lg" />
        )}
      </Modal>
    </>
  );
};

export default ImageGallery;
