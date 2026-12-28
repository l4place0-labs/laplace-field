import { navigation } from '@/config/navigation';
import { profile } from '@/config/profile';
import { Mark, Spark } from '@/components/ui/Mark';
import { SiteLink } from '@/components/ui/SiteLink';

export function ContactBand() {
  return (
    <section className="contact-band">
      <div className="wrap" data-reveal>
        <div className="eyebrow">
          <Spark />
          Contact
        </div>
        <SiteLink href="/contact/" className="contact-title">
          Get in touch<span>.</span>
        </SiteLink>
      </div>
    </section>
  );
}

export default function Footer() {
  return (
    <footer>
      <div className="wrap footer-line">
        <SiteLink className="brand" href="/">
          <Mark />
          {profile.name}
        </SiteLink>
        <nav aria-label="Footer">
          {navigation.slice(1).map((item) => (
            <SiteLink href={item.href} key={item.href}>
              {item.name}
            </SiteLink>
          ))}
        </nav>
        <a className="under" href="#top">
          Back to top
        </a>
      </div>
    </footer>
  );
}
