import { useState } from 'react';

const disciplines = ['Product strategy', 'Brand systems', 'Digital experiences', 'Software engineering', 'Creative technology', 'Digital products'];

export function CapabilitiesRibbon() {
  const [paused, setPaused] = useState(false);

  return (
    <section className={`capabilities-ribbon${paused ? ' capabilities-ribbon--paused' : ''}`} aria-label="Our capabilities">
      <div className="capabilities-ribbon__track" aria-hidden="true">
        {[0, 1, 2, 3].map((copy) => (
          <div className="capabilities-ribbon__set" key={copy}>
            {disciplines.map((discipline) => <span key={discipline}>{discipline}<i aria-hidden="true">✳</i></span>)}
          </div>
        ))}
      </div>
      <ul className="sr-only">{disciplines.map(discipline => <li key={discipline}>{discipline}</li>)}</ul>
      <button className="capabilities-ribbon__toggle" type="button" aria-label={paused ? 'Resume capability animation' : 'Pause capability animation'} aria-pressed={paused} onClick={() => setPaused(value => !value)}>
        {paused ? 'Play' : 'Pause'} <span aria-hidden="true">{paused ? '▶' : 'Ⅱ'}</span>
      </button>
    </section>
  );
}
