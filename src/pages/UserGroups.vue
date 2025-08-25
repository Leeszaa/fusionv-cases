<template>
  <q-card>
    <q-card-section>
      <q-item>
        <q-item-section avatar>
          <q-icon name="person" />
        </q-item-section>
        <q-item-section>
          <q-item-label>Benutzergruppen</q-item-label>
        </q-item-section>
        <q-item-section side>
          <q-btn
            flat
            round
            dense
            icon="add"
            @click="addGroupDialog = true"
            label="Gruppe hinzufügen"
          />
        </q-item-section>
      </q-item>
    </q-card-section>
    <q-card-section>
      <q-list bordered class="rounded-borders">
        <q-expansion-item
          v-for="group in userGroups"
          :key="group._id"
          :label="group.name"
          :caption="group.description"
          expand-icon-toggle
          expand-separator
        >
          <q-card>
            <q-card-section>
              <div class="row wrap q-ma-md">
                <div
                  class="col-2"
                  v-for="permission in permissions"
                  :key="permission._id"
                >
                  <q-checkbox
                    :label="permission.description"
                    v-model="group.permissions"
                    :val="permission._id"
                    :disable="isDisabled(group._id)"
                  />
                </div>
              </div>
            </q-card-section>
            <q-card-actions align="right">
              <q-btn flat label="Edit" @click="enableEditMode(group._id)" />
              <q-btn flat label="Save" @click="saveChanges(group)" />
            </q-card-actions>
          </q-card>
        </q-expansion-item>
      </q-list>
    </q-card-section>
  </q-card>
  <q-dialog persistent v-model="addGroupDialog">
    <q-card style="width: 65vw; max-width: 80vw;">
      <q-form @submit="addNewGroup">
        <q-card-section>
          <div class="text-h6">Add Group</div>
        </q-card-section>
        <q-card-section class="q-gutter-md">
          <q-input filled v-model="newGroupName" label="Group Name" />
          <q-input filled v-model="newGroupDescription" label="Description" />
          <q-card-section>
              <div class="row wrap q-ma-md">
                <div
                  class="col-2"
                  v-for="permission in permissions"
                  :key="permission._id"
                >
                  <q-checkbox
                    :label="permission.description"
                    v-model="selectedGroups"
                    :val="permission._id"
                  />
                </div>
              </div>
            </q-card-section>
        </q-card-section>
        <q-card-actions align="right">
          <q-btn type="submit" label="Add" color="primary" />
          <q-btn @click="closeAddDialog" label="Cancel" color="primary" />
        </q-card-actions>
      </q-form>
    </q-card>
  </q-dialog>
</template>

<script setup lang="ts">
import { ref, onMounted, computed, reactive } from 'vue';
import { apiService } from 'src/services/api.service';
import { useUsersStore } from '../stores/users.js';
import { useGroupsStore } from '../stores/groups.js';
import { usePersonStore } from '../stores/person.js';
import { useQuasar } from 'quasar';

const personStore = usePersonStore();
const usersStore = useUsersStore();
const groupsStore = useGroupsStore();

interface Groups {
  _id: string;
  name: string;
  description: string;
  permissions: string[];
}

interface Permissions {
  _id: string;
  name: string;
  description: string;
}

const userGroups = ref<Groups[]>([
  {
    _id: '',
    name: '',
    description: '',
    permissions: [],
  },
]);

const permissions = ref<Permissions[]>([
  {
    _id: '',
    name: '',
    description: '',
  },
]);

const loading = ref(true);

const addGroupDialog = ref(false);

const newGroupName = ref('');
const newGroupDescription = ref('');
const selectedGroups = ref<string[]>([]);

const editMode = reactive<Record<string, boolean>>({});

const addNewGroup = async () => {
  // Save the new group to the server
  groupsStore.addGroup({
    name: newGroupName.value,
    description: newGroupDescription.value,
    permissions: selectedGroups.value,
  });
  // Close the dialog
  closeAddDialog();
  // Refresh the user groups
};

const closeAddDialog = () => {
  addGroupDialog.value = false;
  newGroupName.value = '';
  newGroupDescription.value = '';
  selectedGroups.value = [];
};

const saveChanges = async (group: Groups) => {
  // Save the changes to the server
  await apiService.updateUserGroups(group);
  // Exit edit mode
  editMode[group._id] = true;
};

const enableEditMode = (groupId: string) => {
  console.log(groupId);
  editMode[groupId] = false;
  console.log(editMode);
};
const isDisabled = (groupId: string) => editMode[groupId];

onMounted(async () => {
  await apiService.getPermissions().then((response) => {
    if (response) {
      permissions.value = response.data;
      console.log(permissions.value);
    }
  });

  await apiService.getUserGroups().then((response) => {
    if (response) {
      userGroups.value = response.data;
      for (const group of userGroups.value) {
        editMode[group._id] = true;
      }
      console.log(userGroups.value);
      loading.value = false;
    }
  });
  // allPersonsn.value = await apiService.getAllPersonsn();
});
</script>

<style lang="scss" scoped></style>
