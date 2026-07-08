import { useEffect, useState } from 'react';
import NoteForm from './NoteForm';
import NoteCard from './NoteCard';
import { getNotes, createNote, updateNote, deleteNote } from './api';
import './App.css';

export default function App() {
  const [notes, setNotes] = useState([]);
  const [status, setStatus] = useState('');
  const [statusType, setStatusType] = useState('info');
  const [isLoading, setIsLoading] = useState(true);

  async function loadNotes() {
    setStatus('Loading notes...');
    setStatusType('info');
    setIsLoading(true);
    try {
      const data = await getNotes();
      setNotes(data);
      setStatus(`${data.length} note${data.length === 1 ? '' : 's'} in your workspace`);
      setStatusType('success');
    } catch {
      setStatusType('error');
      setStatus('Could not reach the API. Is your backend running on port 5000?');
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    loadNotes();
  }, []);

  async function handleCreate(title, content) {
    setStatus('Saving note...');
    setStatusType('info');
    try {
      await createNote(title, content);
      await loadNotes();
      setStatus('Note saved');
      setStatusType('success');
    } catch (err) {
      setStatusType('error');
      setStatus(err.message);
    }
  }

  async function handleUpdate(id, updates) {
    setStatus('Updating note...');
    setStatusType('info');
    try {
      await updateNote(id, updates);
      await loadNotes();
      setStatus('Note updated');
      setStatusType('success');
    } catch (err) {
      setStatusType('error');
      setStatus(err.message);
    }
  }

  async function handleDelete(id) {
    if (!window.confirm('Delete this note?')) return;
    setStatus('Deleting note...');
    setStatusType('info');
    try {
      await deleteNote(id);
      await loadNotes();
      setStatus('Note deleted');
      setStatusType('success');
    } catch (err) {
      setStatusType('error');
      setStatus(err.message);
    }
  }

  return (
    <div className="wrap">
      <header>
        <div>
          <p className="eyebrow">Notes app</p>
          <h1>Capture ideas before they scatter.</h1>
          <p className="lede">Create, edit, and review quick notes from one clean workspace.</p>
        </div>
        <span className="drawer-label">{notes.length} total</span>
      </header>

      <div className={`status ${statusType}`} role={statusType === 'error' ? 'alert' : 'status'}>
        {status}
      </div>

      <NoteForm onCreate={handleCreate} />

      <section className="notes-section" aria-labelledby="notes-heading">
        <div className="section-heading">
          <h2 id="notes-heading">Saved notes</h2>
          <span>{isLoading ? 'Syncing' : 'Ready'}</span>
        </div>

        <div id="notes-grid">
          {notes.length === 0 && !isLoading && statusType !== 'error' && (
            <div className="empty">
              <strong>No notes yet</strong>
              <span>Use the form above to file your first thought, task, or reminder.</span>
            </div>
          )}
          {notes.map((note) => (
            <NoteCard
              key={note._id}
              note={note}
              onUpdate={handleUpdate}
              onDelete={handleDelete}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
