import PageIntro from '@/components/ui/PageIntro';
import { SiteLink } from '@/components/ui/SiteLink';

export default function NotFound() {
  return (
    <PageIntro title="Page not found" kicker="404">
      This path has no entry.{' '}
      <SiteLink className="under" href="/">
        Return home
      </SiteLink>
    </PageIntro>
  );
}
