<template>
  <div class="row">
    <div class="col-3">
      <q-card flat bordered class="full-height">
        <q-card-section><span class="text-h6">A69</span></q-card-section>
        <q-separator />
        <q-card-section style="min-height: 5vw">
          <draggable :list="usersStore.users" group="People" itemKey="name">
            <template #item="{ element }">
              <q-item style="background-color: darkmagenta">
                <q-item-section>
                  <q-btn
                    outline
                    color="grey"
                    dense
                    flat
                    :icon="getPersonStatus(element.status)"
                  >
                    <q-menu>
                      <q-list style="min-width: 100px">
                        <q-item clickable v-close-popup>
                          <q-item-section>New tab</q-item-section>
                        </q-item>
                        <q-item clickable v-close-popup>
                          <q-item-section>New incognito tab</q-item-section>
                        </q-item>
                        <q-separator />
                        <q-item clickable v-close-popup>
                          <q-item-section>Recent tabs</q-item-section>
                        </q-item>
                        <q-item clickable v-close-popup>
                          <q-item-section>History</q-item-section>
                        </q-item>
                        <q-item clickable v-close-popup>
                          <q-item-section>Downloads</q-item-section>
                        </q-item>
                        <q-separator />
                        <q-item clickable v-close-popup>
                          <q-item-section>Settings</q-item-section>
                        </q-item>
                        <q-separator />
                        <q-item clickable v-close-popup>
                          <q-item-section>Help &amp; Feedback</q-item-section>
                        </q-item>
                      </q-list>
                    </q-menu></q-btn
                  >
                </q-item-section>
                <q-item-section>
                  <q-item-label>{{ element.name }}</q-item-label>
                  <q-item-label caption>{{ element.rank }}</q-item-label>
                </q-item-section>
                <q-item-section side>
                  <q-icon :name="element.status" />
                </q-item-section>
              </q-item>
            </template>
          </draggable>
        </q-card-section>
      </q-card>
    </div>
    <div class="col-9">
      <draggable :list="initalPersons2" key="_id">
        <template #item="{ element }">
          <q-card flat bordered>
            <q-card-section
              ><span class="text-h6">{{ element.name }}</span></q-card-section
            >
            <q-card-section
              ><span class="text-h6">{{
                element.description
              }}</span></q-card-section
            >
            <q-separator />
            <q-card-section style="min-height: 5vw">
              <draggable
                :list="element.officer"
                group="Officer"
                itemKey="officerId"
              >
                <template #item="{ element: officer }">
                  <q-card-section>{{
                    usersStore.getUserById(officer.officerId)?.username
                  }}</q-card-section>
                </template>
              </draggable>
            </q-card-section>
          </q-card>
        </template>
      </draggable>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import draggable from 'vuedraggable';

import { useUsersStore } from 'src/stores/users';
import { useLeitstelleStore } from 'src/stores/leitstelle';

const usersStore = useUsersStore();
const leitstelleStore = useLeitstelleStore();

const initalPersons2 = computed(() => leitstelleStore.leitstelle);

console.log(initalPersons2);

const initialPersons = ref([
  {
    name: 'Max Mustermann',
    status: 'available',
    rank: 'Commander',
  },
  {
    name: 'Maxi Mustermann',
    status: 'off_duty',
    rank: 'Officer 3',
  },
  {
    name: 'Lax Mustermann',
    status: 'holiday',
    rank: 'Commander',
  },
  {
    name: 'Rax Mustermann',
    status: 'leitstelle',
    rank: 'Commander',
  },
]);

const cards = ref([{ list: [] }, { list: [] }, { list: [] }]);

const getPersonStatus = (status: string) => {
  switch (status) {
    case 'available':
      return 'check';
    case 'off_duty':
      return 'close';
    case 'holiday':
      return 'beach_access';
    case 'leitstelle':
      return 'headset';
    default:
      return 'person';
  }
};

const addCard = () => {
  cards.value.push({ list: [] });
};

const removeCard = (index: number) => {
  const removedCard = cards.value.splice(index, 1)[0];
  initialPersons.value.push(...removedCard.list);
};
</script>

<style></style>
