import { defineStore } from 'pinia';
import { socket } from '../socket.js';
import { ref } from 'vue';

export const usePersonStore = defineStore({
  id: 'person',
  state: () => ({
    persons: [],
    dataUpdated: ref(false),
  }),
  getters: {
    getPersonById: (state) => (id: string) => {
      return state.persons.find((person: { _id: string }) => person._id === id);
    },
  },
  actions: {
    bindEvents() {
      socket.on('server::update_persons', (persons) => {
        console.log('update_persons', persons);
        this.persons = persons;
        //this.dataUpdated = true;
      });
    },
    sendPerson(person: Person) {
      socket.emit('client::add_person', person);
    },
    getPersons() {
      socket.emit('client::get_persons');
    },
  },
});
