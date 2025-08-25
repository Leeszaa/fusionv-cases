import { ref, onMounted } from 'vue';
import { socket } from '../socket.js';

export function useGroupsStore() {
  const groups = ref([]);

  const bindEvents = () => {
    socket.on('server::update_groups', (newGroups) => {
      console.log('update_groups', newGroups);
      groups.value = newGroups;
    });
  };

  const addGroup = (groupData) => {
    socket.emit('client::add_group', groupData);
  };

  const getGroups = () => {
    socket.emit('get_groups');
  };

  onMounted(() => {
    bindEvents();
  });

  return { groups, bindEvents, addGroup, getGroups };
}
