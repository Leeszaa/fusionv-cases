<template>
  <div>
    <q-table
      title="Benutzer"
      :loading="loading"
      :rows="users"
      :columns="columns"
      row-key="_id"
    >
      <template v-slot:top>
        <q-btn
          color="primary"
          :disable="loading"
          label="Neuer Benutzer"
          @click="addUserDialog = true"
        />
        <q-space />
        <q-space />
        <q-space />
        <q-space />
        <q-space />
        <q-space />
        <q-space />
        <q-space />
        <q-space />
        <q-input dense debounce="300" color="primary" v-model="filterInput">
          <template v-slot:append>
            <q-icon name="search" />
          </template>
        </q-input>
      </template>
      <template v-slot:body-cell-groups="props">
        <q-td :props="props">
          <q-chip
            v-for="group in props.row.groups"
            :key="group"
            color="primary"
          >
            {{ group.name }}
          </q-chip>
        </q-td>
      </template>
      <template v-slot:body-cell-onlinestatus="props">
        <q-td :props="props">
          <q-icon
            :name="'fiber_manual_record'"
            :color="props.row.isOnline ? 'green' : 'red'"
          />
        </q-td>
      </template>
      <template v-slot:body-cell-personenakte="props">
        <q-td :props="props">
          <q-btn flat dense>
            <router-link :to="`/personen/${props.row.personFile}`">
              <q-icon color="primary" size="sm" name="open_in_new" />
            </router-link>
          </q-btn>
        </q-td>
      </template>
      <template v-slot:body-cell-aktion="props">
        <q-td :props="props">
          <q-btn flat dense color="primary" @click="openEditDialog(props.row)">
            <q-icon name="edit" />
          </q-btn>
          <q-btn flat dense color="negative" @click="deleteUser(props.row._id)">
            <q-icon name="delete" />
          </q-btn>
        </q-td>
      </template>
    </q-table>
    <q-dialog persistent v-model="editDialog">
      <q-card style="width: 25vw;">
        <q-form @submit="saveUser">
          <q-card-section>
            <div class="text-h6">Benutzer bearbeiten</div>
          </q-card-section>
          <q-card-section class="q-gutter-md">
            <q-input filled v-model="editUsername" label="Benutzername" />
            <q-select
              filled
              v-model="editGroups"
              multiple
              :options="groupsStore.groups.value"
              option-value="_id"
              option-label="name"
              use-chips
              stack-label
              label="Benutzergruppen"
            />
            <q-toggle v-model="togglePassword" label="Passwort bearbeiten" />
            <q-input
              :disable="!togglePassword"
              filled
              v-model="editPassword"
              label="Neues Passwort"
              type="password"
            />
            <q-input
              :disable="!togglePassword"
              filled
              v-model="editPassword2"
              label="Passwort wiederholen"
              :rules="[
                (val) =>
                  val == editPassword || 'Das Passwort muss übereinstimmen',
              ]"
              type="password"
            />
            <q-select
              filled
              v-model="editPersonFile"
              :options="personStore.persons"
              option-value="_id"
              option-label="name"
              label="Personenakte"
            ></q-select>
          </q-card-section>
          <q-card-actions align="right">
            <q-btn type="submit" label="Speichern" color="primary" />
            <q-btn @click="closeDialog" label="Abbrechen" color="primary" />
          </q-card-actions>
        </q-form>
      </q-card>
    </q-dialog>
    <q-dialog persistent v-model="addUserDialog" >
      <q-card style="width: 25vw">
        <q-form @submit="addUser()">
          <q-card-section>
            <div class="text-h6">Neuer Benutzer</div>
          </q-card-section>
          <q-card-section class="q-gutter-md">
            <q-input filled v-model="newUsername" label="Benutzername" />
            <q-select
              filled
              v-model="newGroups"
              multiple
              :options="groupsStore.groups.value"
              option-value="_id"
              option-label="name"
              use-chips
              stack-label
              label="Benutzergruppen"
            />
            <q-input filled v-model="newPassword" label="Passwort" type="password" />
            <q-input filled v-model="newPassword2" label="Passwort wiederholen" type="password" :rules="[(val) => val == newPassword || 'Das Passwort muss übereinstimmen']" />
            <q-select
              filled
              v-model="newPersonFile"
              :options="personStore.persons"
              option-value="_id"
              option-label="name"
              label="Personenakte"
            ></q-select>
          </q-card-section>
          <q-card-actions align="right">
            <q-btn type="submit" label="Speichern" color="primary" />
            <q-btn @click="closeAddUserDialog" label="Abbrechen" color="primary" />
          </q-card-actions>
        </q-form>
      </q-card>
    </q-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed, watchEffect, watch } from 'vue';
import { useUsersStore } from '../stores/users.js';
import { useGroupsStore } from '../stores/groups.js';
import { usePersonStore } from '../stores/person.js';
import { useQuasar } from 'quasar';

const personStore = usePersonStore();
const usersStore = useUsersStore();
const groupsStore = useGroupsStore();

const editGroups = ref([]);
const editUsername = ref('');
const editPassword = ref('');
const togglePassword = ref(false);
const editPassword2 = ref('');
const editPersonFile = ref('');

const addUserDialog = ref(false);
const newUsername = ref('');
const newGroups = ref([]);
const newPassword = ref('');
const newPassword2 = ref('');
const newPersonFile = ref('');

const closeAddUserDialog = () => {
  addUserDialog.value = false;
  newUsername.value = '';
  newGroups.value = [];
  newPassword.value = '';
  newPassword2.value = '';
  newPersonFile.value = '';
};

const addUser = () => {
  const groupIds = newGroups.value.map((group) => {
    return group._id;
  });

  usersStore.addUser({
    username: newUsername.value,
    groups: groupIds,
    personFile: newPersonFile.value,
    password: newPassword.value,
  });

  closeAddUserDialog();
};

const updateSucess = computed(() => usersStore.updateSucess);

const users = computed(() => {
  return usersStore.users.map((user) => {
    return {
      ...user,
      groups: user.groups.map((groupId) => {
        const group = groupsStore.groups.value.find((group) => group._id === groupId);
        return group ? { name: group.name, _id: group._id } : { _id: groupId };
      }),
    };
  });
});

const $q = useQuasar();

watch(
  () => usersStore.updateSucess,
  (newVal, oldVal) => {
    console.log('watch triggered', newVal);
    if (newVal) {
      $q.notify({
        color: 'green',
        textColor: 'white',
        icon: 'check',
        message: 'Erfolgreich gespeichert!',
        position: 'top',
      });

      usersStore.setUpdateSuccess(false);
    }
  }
);

const loading = ref(true);

console.log(users.value);

onMounted(async () => {
  loading.value = false;
});

const editDialog = ref(false);
const selectedUser = ref('');

function openEditDialog(user) {
  selectedUser.value = user._id;
  editUsername.value = user.username;
  editGroups.value = user.groups;
  editDialog.value = true;
  editPersonFile.value = personStore.persons.find(
    (x) => x._id === user.personFile
  );
}

function closeDialog() {
  editDialog.value = false;
  selectedUser.value = '';
  editUsername.value = '';
  editGroups.value = [];
  editPassword.value = '';
  editPassword2.value = '';
  editPersonFile.value = '';
  togglePassword.value = false;
}

function saveUser() {
  // Your code for saving the user goes here
  const groupIds = editGroups.value.map((group) => {
    return group._id;
  });

  console.log('Personfile ', editPersonFile.value);

  usersStore.updateUser({
    _id: selectedUser.value,
    username: editUsername.value,
    groups: groupIds,
    personFile: editPersonFile.value,
    ...(togglePassword.value ? { password: editPassword.value } : {}),
  });
  editDialog.value = false;
}

function deleteUser(id) {
  // Your code for deleting the user goes here
}

const columns = [
  {
    name: 'username',
    required: true,
    label: 'Benutzername',
    align: 'left',
    field: 'username',
  },
  {
    name: 'groups',
    required: true,
    label: 'Gruppen',
    align: 'left',
    field: 'groups',
  },
  {
    name: 'onlinestatus',
    required: false,
    label: 'Online Status',
    align: 'left',
    field: 'isOnline',
  },
  {
    name: 'personenakte',
    required: false,
    label: 'Personenakte',
    align: 'left',
    field: 'personFile',
  },
  {
    name: 'aktion',
    required: false,
    label: 'Aktion',
    align: 'left',
    field: 'aktion',
  },
];
</script>

<style lang="scss"></style>
