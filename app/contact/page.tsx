import { publicPath } from '@/config/paths';
import { Mail, Rss } from 'lucide-react';
import { pageMeta, site } from '@/config/site';
import { profile } from '@/config/profile';
import { Copy } from '@/components/ui/Copy';
import { Spark } from '@/components/ui/Mark';
import { SiteLink } from '@/components/ui/SiteLink';

export const metadata = pageMeta(
  'Contact',
  'Ways to connect with ' + profile.name + ' and follow new notes.',
  '/contact/',
);

export default function Contact() {
  return (
    <section className="wrap contact-page">
      <header className="work-intro">
        <div className="eyebrow">
          <Spark />
          Contact
        </div>
        <h1>
          Get in touch<span>.</span>
        </h1>
        <p>
          I’m interested in conversations about systems, tools for thinking, and the expressive side of
          code.
        </p>
      </header>
      <div className="contact-options">
        {profile.email && (
          <div>
            <a href={'mailto:' + profile.email}>
              <Mail />
              {profile.email}
            </a>
            <Copy label="Copy email" text={profile.email} />
          </div>
        )}
        {profile.social.map((item) => (
          <div key={item.url}>
            <a href={item.url}>{item.name}</a>
            <Copy label="Copy link" text={item.url} />
          </div>
        ))}
        {!profile.email && !profile.social.length && (
          <p>No public inbox is listed yet. You can follow new notes in your feed reader.</p>
        )}
        <div>
          <a href={publicPath('/feed.xml')}>
            <Rss />
            Notes feed
          </a>
          <Copy text={site.url + '/feed.xml'} label="Copy RSS link" />
        </div>
        <div>
          <SiteLink href="/">{profile.name}</SiteLink>
          <Copy label="Copy site link" text={site.url + '/'} />
        </div>
      </div>
      <svg className="postmark" viewBox="0 0 220 190" aria-hidden="true" data-draw>
        <circle cx="125" cy="90" r="71" fill="var(--accent)" />
        {Array.from({ length: 13 }, (_, i) => (
          <path
            key={i}
            d="M8 80Q54 26 110 80T212 80"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            transform={'translate(0 ' + i * 5 + ')'}
            pathLength="1"
          />
        ))}
      </svg>
    </section>
  );
}
