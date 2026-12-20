import { useState } from 'react';
import { Icon } from '@/components/ui';
import { galleryImage, projectImage } from '@/lib/assets';

/** Cover, interface capture and every gallery image, with arrows, keyboard control and thumbnails. */
export function Gallery({ project: p }) {
  const images = [
    p.cover && { src: projectImage(p.slug, p.cover), caption: 'Cover', alt: p.alt || `${p.title} cover` },
    p.screenshot && { src: projectImage(p.slug, p.screenshot), caption: 'Interface capture', alt: `${p.title} interface` },
    ...p.gallery.map((g) => ({ src: galleryImage(p.slug, g.file), caption: g.caption, alt: g.alt })),
  ].filter(Boolean);

  const [index, setIndex] = useState(0);
  if (!images.length) return null;

  const step = (delta) => setIndex((n) => (n + delta + images.length) % images.length);
  const current = images[index];

  return (
    <section className="gallery" aria-label="Project gallery">
      <h3>Project gallery</h3>
      <div
        className="viewer"
        tabIndex={0}
        onKeyDown={(e) => { if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); }}
        aria-label={`Image ${index + 1} of ${images.length}. Use the arrow keys to browse.`}
      >
        <img key={current.src} src={current.src} alt={current.alt} />
        <button type="button" className="viewer-btn prev" onClick={() => step(-1)} aria-label="Previous image"><Icon name="left" /></button>
        <button type="button" className="viewer-btn next" onClick={() => step(1)} aria-label="Next image"><Icon name="right" /></button>
        <p className="viewer-cap">{current.caption}<span>{index + 1} / {images.length}</span></p>
      </div>
      <ul className="thumbs">
        {images.map((img, i) => (
          <li key={img.src}>
            <button type="button" onClick={() => setIndex(i)} aria-label={`Show ${img.caption}`} aria-current={i === index ? 'true' : undefined}>
              <img src={img.src} alt="" loading="lazy" />
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
