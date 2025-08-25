import { defineStore, acceptHMRUpdate } from 'pinia';
import { socket } from '../socket.js';
import { ref } from 'vue';
import { jwtDecode } from 'jwt-decode';

export const useUsersStore = defineStore('user', () => {
  const users = ref<User[]>([]);
  const dataUpdated = ref(false);
  const updateSucess = ref(false);

  const getUserById = (id: string) => {
    return users.value.find(
      (user: {
        _id?: string | undefined;
        username: string;
        password?: string | undefined;
        groups: string[];
        personFile: string;
        isOnline?: boolean | undefined;
        markedCases?: string[] | undefined;
        tasks?: string[] | undefined;
      }) => user._id === id
    );
  };

  const setUpdateSuccess = (value: boolean) => {
    updateSucess.value = value;
  };

  const bindEvents = () => {
    socket.on('connect', () => {
      socket.emit('client::get_users', (res) => {
        users.value = res.data;
      });

      const userString = localStorage.getItem('user');
      if (userString) {
        // Check if userString is not null
        const user = JSON.parse(userString); // Now safe to parse
        if (user && user.token) {
          const decoded = jwtDecode(user.token);
          const id = decoded.id;
          socket.emit('client::user_connected', id, (res) => {
            console.log('user_connected', res);
          });
        }
      }
    });

    socket.on('server::update_users', (res) => {
      users.value = res;
      console.log('update_users', res);
      dataUpdated.value = true;
    });
  };

  const addUser = (user: User) => {
    socket.emit('client::add_user', user, (res: string) => {
      console.log('add_user', res);
    });
  };

  const updateUser = (user: User) => {
    console.log('updateUser', user);
    socket.emit('client::update_user', user, (res: any) => {
      console.log('update_user: ', res);
      if (res.status === 'success') {
        updateSucess.value = true;
      }
    });
    console.log('update emitted');
  };

  const getUsers = () => {
    socket.emit('get_users');
  };

  return {
    users,
    dataUpdated,
    getUserById,
    bindEvents,
    addUser,
    getUsers,
    updateUser,
    updateSucess,
    setUpdateSuccess,
  };
});

if (import.meta.hot) {
  import.meta.hot.accept(acceptHMRUpdate(useUsersStore, import.meta.hot));
}
