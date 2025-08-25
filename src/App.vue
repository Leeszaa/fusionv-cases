<template>
  <router-view />
</template>

<script setup lang="ts">
defineOptions({
  name: 'App',
});
import { usePersonStore } from './stores/person.js';
import { useCasesStore } from './stores/cases.js';
import { useTagsStore } from './stores/tags.js';
import { useUsersStore } from './stores/users.js';
import { useGroupsStore } from './stores/groups.js';
import { useLeitstelleStore } from './stores/leitstelle.js';
import { useAuthStore } from './stores/store.js';
import { socket } from './socket.js';
import { onBeforeMount, onBeforeUnmount, onUnmounted } from 'vue';

const personStore = usePersonStore();
const casesStore = useCasesStore();
const tagsStore = useTagsStore();
const usersStore = useUsersStore();
const groupsStore = useGroupsStore();
const leitstelleStore = useLeitstelleStore();
const authStore = useAuthStore();

socket.off();

authStore.bindEvents();
personStore.bindEvents();
casesStore.bindEvents();
tagsStore.bindEvents();
usersStore.bindEvents();
groupsStore.bindEvents();
leitstelleStore.bindEvents();


onUnmounted(() => {
  socket.off();
});
// remove any existing listeners (after a hot module replacement)
</script>
