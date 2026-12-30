import { TYPE_META, TYPE_ORDER } from './data';
import { Icon } from './layout';

// Wash-type explainer cards shown on city guide pages while listings are not yet published.
export const TypeGuide = () => (
  <div class="grid g3">
    {TYPE_ORDER.map((t) => (
      <div class="type-tile">
        <span class="ico"><Icon name={t} /></span>
        <h3>{TYPE_META[t].label}</h3>
        <p>{TYPE_META[t].blurb}</p>
      </div>
    ))}
  </div>
);
