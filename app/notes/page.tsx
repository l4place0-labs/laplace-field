import { pageMeta } from '@/config/site';
import PageIntro from '@/components/ui/PageIntro';
import { Notebook } from '@/components/sections/Notebook';
import { ContactBand } from '@/components/layout/Footer';

export const metadata = pageMeta(
  'Notes',
  'Short essays on tools, feedback, agent design and computation.',
  '/notes/',
);
export default function NotesPage() {
  return (
    <>
      <PageIntro title="Notes" kicker="Open notebook">
        Short pieces on engineering, mathematics, and the habits of thought that connect them.
      </PageIntro>
      <Notebook />
      <ContactBand />
    </>
  );
}
