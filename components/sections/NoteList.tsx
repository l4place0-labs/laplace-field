import { type Note, notePath, readingTime } from '@/content/notes';
import { SiteLink } from '@/components/ui/SiteLink';

export function NoteList({ entries }: { entries: Note[] }) {
  return (
    <ul className="note-list">
      {entries.map((note) => (
        <li key={note.slug}>
          <SiteLink href={notePath(note)}>
            <span className="meta">{note.category}</span>
            <h3>{note.title}</h3>
            <span className="meta">{readingTime(note)}</span>
          </SiteLink>
        </li>
      ))}
    </ul>
  );
}
