import { person } from '@/data/site';
import { Icon } from '@/components/ui';
import './Contact.css';

export function Contact({ onResume }) {
  return (
    <footer id="contact" className="section contact">
      <div className="wrap reveal">
        <h2>Have a role, a project or an idea?</h2>
        <p>Hiring, freelance work or a collaboration: send a note and I will reply within a couple of days.</p>
        <div className="actions">
          <a className="btn btn-primary" href={`mailto:${person.email}`}><Icon name="mail" />{person.email}</a>
          <button type="button" className="btn btn-ghost" onClick={onResume}><Icon name="printer" />Print résumé</button>
        </div>
        <p className="legal">© {new Date().getFullYear()} {person.name}. Built with React.</p>
      </div>
    </footer>
  );
}
