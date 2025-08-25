import { defineStore } from 'pinia';
import { socket } from '../socket.js';

export const useLeitstelleStore = defineStore({
  id: 'leitstelle',
  state: () => ({
    leitstelle: [],
  }),
  actions: {
    bindEvents() {
      socket.on('server::update_leitstellen', (leitstelle) => {
        console.log('update_leistelle', leitstelle);
        this.leitstelle = leitstelle;
      });
    },
    sendLeistelle(leitstelleData) {
      socket.emit('add_leistelle', leitstelleData);
    },
    getLeistelle() {
      socket.emit('get_leistelle');
    },
  },
});
