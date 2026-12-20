import './LayoutSwitch.css';

/**
 * Grand / Original switch with a sliding thumb.
 * Original is the portfolio as it is today. Grand is still being built, so it opens a "coming soon" page.
 */
export function LayoutSwitch({ grandOpen, onGrand }) {
  return (
    <div className="modes" role="group" aria-label="Layout" data-active={grandOpen ? 'grand' : 'original'}>
      <span className="modes-thumb" aria-hidden="true" />
      <button type="button" aria-pressed={grandOpen} aria-haspopup="dialog" onClick={onGrand}>Grand</button>
      <button type="button" aria-pressed={!grandOpen}>Original</button>
    </div>
  );
}
