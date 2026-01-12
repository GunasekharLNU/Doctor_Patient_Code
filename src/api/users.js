import client from './client';

export const getUsers = () => client.get('/api/users');

export const createUser = (payload) => client.post('/api/users', payload);
// payload must be: { name: '...', email: '...' }
