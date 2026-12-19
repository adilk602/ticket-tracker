import axios from 'axios';

const api = axios.create({ baseURL: '/api' });

export const getTickets = async ({ status, search }) => {
  const params = {};
  if (status) params.status = status;
  if (search) params.search = search;
  const { data } = await api.get('/tickets', { params });
  return data;
};

export const createTicket = async (ticket) => (await api.post('/tickets', ticket)).data;
export const updateTicket = async (id, ticket) => (await api.put(`/tickets/${id}`, ticket)).data;
export const deleteTicket = async (id) => (await api.delete(`/tickets/${id}`)).data;

export const getErrorMessage = (err) =>
  err.response?.data?.errors?.join(', ') ||
  err.response?.data?.message ||
  err.message ||
  'Something went wrong';
