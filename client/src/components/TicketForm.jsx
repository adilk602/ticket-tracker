import { useState } from 'react';
import { getErrorMessage } from '../services/api';

const emptyForm = { title: '', description: '', priority: 'Medium', status: 'Open' };

export default function TicketForm({ editing, onSave, onCancel }) {
  const [form, setForm] = useState(() =>
    editing
      ? {
          title: editing.title,
          description: editing.description || '',
          priority: editing.priority,
          status: editing.status,
        }
      : emptyForm
  );
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.title.trim().length < 3) {
      setError('Title must be at least 3 characters');
      return;
    }
    try {
      setSaving(true);
      setError('');
      await onSave(form);
      if (!editing) setForm(emptyForm);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  return (
    <form className="card form" onSubmit={handleSubmit}>
      <h2>{editing ? 'Edit ticket' : 'New ticket'}</h2>
      {error && <p className="error">{error}</p>}
      <input name="title" placeholder="Title" value={form.title} onChange={handleChange} maxLength={100} />
      <textarea name="description" placeholder="Description (optional)" rows={3} value={form.description} onChange={handleChange} maxLength={1000} />
      <div className="row">
        <select name="priority" value={form.priority} onChange={handleChange}>
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>
        <select name="status" value={form.status} onChange={handleChange}>
          <option>Open</option>
          <option>In Progress</option>
          <option>Resolved</option>
        </select>
      </div>
      <div className="row">
        <button type="submit" disabled={saving}>{saving ? 'Saving...' : editing ? 'Update' : 'Create'}</button>
        {editing && <button type="button" className="secondary" onClick={onCancel}>Cancel</button>}
      </div>
    </form>
  );
}