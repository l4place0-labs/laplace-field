'use client';

import { useState } from 'react';
import { Search, ChevronDown } from 'lucide-react';
import { notes } from '@/content/notes';
import { NoteList } from './NoteList';

const topics = ['All topics', ...new Set(notes.map((n) => n.category))];

export function Notebook() {
  const [term, setTerm] = useState('');
  const [topic, setTopic] = useState(topics[0]);
  const filtered = notes.filter(
    (n) =>
      (topic === topics[0] || n.category === topic) &&
      [n.title, n.category, n.excerpt, ...n.sections.flat()]
        .join(' ')
        .toLowerCase()
        .includes(term.trim().toLowerCase()),
  );
  return (
    <section className="wrap notebook" aria-label="Note archive">
      <div className="tools">
        <label>
          <Search size={20} />
          <input
            type="search"
            placeholder="Search notes"
            aria-label="Search notes"
            value={term}
            onChange={(e) => setTerm(e.target.value)}
          />
        </label>
        <label>
          <select value={topic} aria-label="Filter by topic" onChange={(e) => setTopic(e.target.value)}>
            {topics.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
          <ChevronDown size={16} />
        </label>
      </div>
      <p className="sr-only" role="status">
        {filtered.length} {filtered.length === 1 ? 'note' : 'notes'}
      </p>
      {filtered.length > 0 ? (
        <NoteList entries={filtered} />
      ) : (
        <div className="empty">
          <p>No notes match this search.</p>
          <button
            className="under"
            onClick={() => {
              setTerm('');
              setTopic(topics[0]);
            }}
          >
            Clear filters
          </button>
        </div>
      )}
    </section>
  );
}
