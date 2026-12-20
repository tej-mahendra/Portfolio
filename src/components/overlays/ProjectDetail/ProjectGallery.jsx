import { useRef, useState } from 'react';
import { FiArrowUpRight, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { ProjectIcon } from '@/components/ui';
import { projectImage } from '@/lib/assets';

export function ProjectGallery({ project: p }) {
  const [active, setActive] = useState(0);
  const rail = useRef(null);
  const slides = [
    { file: p.screenshot, alt: p.title + ' interface' },
    { file: p.cover, alt: p.alt },
    ...(p.gallery || []),
  ].filter(({ file }, i, list) => file && list.findIndex(item => item.file === file) === i);

  if (!slides.length) return <div className="case-art"><ProjectIcon project={p} size={106} /></div>;
  const multiple = slides.length > 1;
  const current = slides[active];

  function show(index) {
    const next = (index + slides.length) % slides.length;
    rail.current.scrollTo({ left: next * rail.current.clientWidth });
  }

  function sync() {
    const { scrollLeft, clientWidth } = rail.current;
    if (clientWidth) setActive(Math.max(0, Math.min(slides.length - 1, Math.round(scrollLeft / clientWidth))));
  }

  function navigate(event) {
    if (!multiple || event.altKey || event.metaKey || event.ctrlKey) return;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      show(active + (event.key === 'ArrowLeft' ? -1 : 1));
    }
  }

  return (
    <div className="case-art" role="group" aria-label={p.title + ' gallery'} onKeyDown={navigate}>
      <div className="case-rail" ref={rail} onScroll={sync} tabIndex={-1}>
        {slides.map(({ file, alt }, i) => (
          <img key={file} src={projectImage(p.slug, file)} alt={alt} aria-hidden={i !== active} draggable="false" />
        ))}
      </div>
      <div className="case-tools">
        {multiple && (
          <div className="case-controls">
            <button type="button" aria-label="Previous image" onClick={() => show(active - 1)}><FiChevronLeft /></button>
            <span aria-live="polite" aria-atomic="true">{active + 1} / {slides.length}</span>
            <button type="button" aria-label="Next image" onClick={() => show(active + 1)}><FiChevronRight /></button>
          </div>
        )}
        <a href={projectImage(p.slug, current.file)} target="_blank" rel="noopener noreferrer">
          Open full image <FiArrowUpRight aria-hidden="true" />
        </a>
      </div>
      {multiple && (
        <div className="case-thumbs">
          {slides.map(({ file, alt }, i) => (
            <button type="button" key={file} aria-label={'Show ' + alt} aria-pressed={active === i} onClick={() => show(i)}>
              <img src={projectImage(p.slug, file)} alt="" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
