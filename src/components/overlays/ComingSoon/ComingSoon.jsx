import { Icon, ProjectIcon } from '@/components/ui';
import { person } from '@/data/site';
import { useOverlay } from '@/hooks';
import '../Overlay.css';
import './ComingSoon.css';

const GRAND = { slug: 'grand', icon: 'sparkles', hue: 265 };
const NOTIFY_LINK = `mailto:${person.email}?subject=${encodeURIComponent('Notify me: the Grand portfolio')}`;

/** Full-page "something grand is being built" screen, shown over the whole portfolio. */
export function ComingSoon({ onClose }) {
  const { ref, close, overlayProps } = useOverlay(onClose, { className: 'soon-page', dismissOnBackdrop: false });

  return (
    <div {...overlayProps}>
      <div className="soon" ref={ref} role="dialog" aria-modal="true" aria-labelledby="soon-title" style={{ '--h': GRAND.hue }}>
        <button type="button" className="close" onClick={close} aria-label="Back to portfolio" data-autofocus><Icon name="x" /></button>

        <div className="soon-stage" aria-hidden="true">
          {[0, 1, 2].map((i) => <i key={i} style={{ '--d': `${i * 1.2}s` }} />)}
          <ProjectIcon project={GRAND} size={96} />
        </div>
        <p className="pill soon-status"><i />Coming soon</p>
        <h2 id="soon-title">Something grand is being built.</h2>
        <p className="soon-lead">A bigger, bolder way to experience this portfolio is on its way. <b>Original</b> stays right where it is until then.</p>
        <div className="soon-bar" aria-hidden="true" />
        <div className="actions">
          <a className="btn btn-primary" href={NOTIFY_LINK}><Icon name="mail" />Notify me when it ships</a>
          <button type="button" className="btn btn-ghost" onClick={close}>Back to portfolio</button>
        </div>
      </div>
    </div>
  );
}
