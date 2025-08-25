import { defineStore } from 'pinia';
import { socket } from '../socket.js';

export const useOffensesStore = defineStore({
  id: 'offenses',
  state: () => ({
    offenses: [],
  }),
  actions: {
    bindEvents() {
      socket.on('server::update_offenses', (offenses) => {
        console.log('update_offenses', offenses);
        this.offenses = offenses;
      });
    },
    sendOffense(offenseData) {
      socket.emit('add_offense', offenseData);
    },
    getOffenses() {
      socket.emit('get_offenses');
    },
  },
});
