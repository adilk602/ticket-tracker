import { useCallback, useEffect, useState } from 'react';
import {
  getTickets, createTicket, updateTicket, deleteTicket, getErrorMessage,
} from './services/api';
import TicketForm from './components/TicketForm';
import TicketList from './components/TicketList';
import FilterBar from './components/FilterBar';
import './App.css';

export default function App() {
  const [tickets, setTickets] = useState([]);
  const [filters, setFilters] = useState({ status: '', search: '' });
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadTickets = useCallback(async () => {
    try {
      setError('');
      setLoading(true);
      setTickets(await getTickets(filters));
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, [filters]);

  // Small delay so we don't call the API on every keystroke
  useEffect(() => {
    const timer = setTimeout(loadTickets, 300);
    return () => clearTimeout(timer);
  }, [loadTickets]);

  const handleSave = async (data) => {
    if (editing) await updateTicket(editing._id, data);
    else await createTicket(data);
    setEditing(null);
    await loadTickets();
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this ticket?')) return;
    try {
      await deleteTicket(id);
      await loadTickets();
    } catch (err) {
      setError(getErrorMessage(err));
    }
  };

  const handleStatusChange = async (id, status) => {
    try {
      await updateTicket(id, { status });
      await loadTickets();
    } catch (err) {
      setError(getErrorMessage(err));
    }
  };

  return (
    <div className="container">
      <h1>Ticket Tracker</h1>
            <TicketForm
        key={editing ? editing._id : 'new'}
        editing={editing}
        onSave={handleSave}
        onCancel={() => setEditing(null)}
      />
      <FilterBar filters={filters} onChange={setFilters} />
      {error && <p className="error">{error}</p>}
      {loading ? (
        <p className="empty">Loading...</p>
      ) : (
        <TicketList
          tickets={tickets}
          onEdit={setEditing}
          onDelete={handleDelete}
          onStatusChange={handleStatusChange}
        />
      )}
    </div>
  );
}
