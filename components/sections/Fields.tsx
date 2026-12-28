import { Plus } from 'lucide-react';
import { profile } from '@/config/profile';
import { SiteLink } from '@/components/ui/SiteLink';

export function Contours() {
  return (
    <svg
      data-draw
      className="contours"
      aria-hidden="true"
      viewBox="0 0 240 152"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.15"
    >
      {Array.from({ length: 24 }, (_, i) => (
        <path
          key={i}
          pathLength="1"
          d="M43 76C43 20 197 6 197 76S43 139 43 76Z"
          transform={'rotate(' + (i * 3.2 - 56) + ' 120 76)'}
        />
      ))}
    </svg>
  );
}
export default function Fields() {
  return (
    <section className="wrap split section-pad fields">
      <div data-reveal>
        <h2>
          Fields of <br />
          exploration
        </h2>
        <Contours />
      </div>
      <div className="field-list" data-reveal>
        {profile.fields.map((field) => (
          <details name="field" key={field.name}>
            <summary>
              {field.name}
              <Plus size={26} />
            </summary>
            <div>
              <p>{field.text}</p>
              <SiteLink href={field.link} className="under">
                {field.label}
              </SiteLink>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
