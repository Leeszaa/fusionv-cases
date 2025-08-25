import { defineStore } from 'pinia';
import { socket } from '../socket.js';

export const useCasesStore = defineStore({
  id: 'cases',
  state: () => ({
    cases: [],
  }),
  actions: {
    bindEvents() {
      socket.on('server::update_cases', (cases) => {
        console.log('update_cases', cases);
        this.cases = cases;
      });
    },
    sendCase(caseData) {
      socket.emit('add_case', caseData);
    },
    getCases() {
      socket.emit('get_cases');
    },
  },
});
