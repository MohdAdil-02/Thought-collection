import { useState } from 'react';

function formatDate(iso) {
  if (!iso) return '';
  const d = new Date(iso);
  return 'Updated ' + d.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
}

export default function NoteCard({ note, onUpdate, onDelete }) {
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(note.title);
  const [content, setContent] = useState(note.content);
  const canSave = title.trim() && content.trim();

  function handleSave() {
    if (!canSave) return;
    onUpdate(note._id, { title: title.trim(), content: content.trim() });
    setEditing(false);
  }

  function handleCancel() {
    setTitle(note.title);
    setContent(note.content);
    setEditing(false);
  }

  if (editing) {
    return (
      <div className="note-card editing">
        <div className="edit-fields">
          <label>
            <span>Title</span>
            <input value={title} onChange={(e) => setTitle(e.target.value)} />
          </label>
          <label>
            <span>Content</span>
            <textarea value={content} onChange={(e) => setContent(e.target.value)} />
          </label>
          <div className="note-actions">
            <button onClick={handleSave} disabled={!canSave}>Save</button>
            <button className="ghost" onClick={handleCancel}>Cancel</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="note-card">
      <h3 className="note-title">{note.title}</h3>
      <p className="note-content">{note.content}</p>
      <div className="note-meta">{formatDate(note.updatedAt)}</div>
      <div className="note-actions">
        <button className="ghost" onClick={() => setEditing(true)}>Edit</button>
        <button className="danger" onClick={() => onDelete(note._id)}>Delete</button>
      </div>
    </div>
  );
}
