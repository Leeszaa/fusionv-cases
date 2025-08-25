import { io } from 'socket.io-client';

const URL =
  process.env.NODE_ENV === 'production' ? undefined : 'http://localhost:3000';

const token = JSON.parse(localStorage.getItem('user'))?.token;

export const socket = io(URL, {
  extraHeaders: {
    // Verwende 'extraHeaders' statt 'auth'
    Authorization: `Bearer ${token}`, // Token im Authorization Header senden
  },
});
