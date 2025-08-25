import { defineStore } from 'pinia';
import { socket } from '../socket.js';

export const useTagsStore = defineStore({
  id: 'tags',
  state: () => ({
    tags: [],
  }),
  actions: {
    bindEvents() {
      socket.on('server::update_tags', (tags) => {
        console.log('update_tags', tags);
        this.tags = tags;
      });
    },
    sendTag(tagData) {
      socket.emit('add_tag', tagData);
    },
    getTags() {
      socket.emit('get_tags');
    },
  },
});
