<template>
  <q-page class="row items-start content-start">
    <q-toolbar class="bg-grey-10 text-white">
      <q-btn flat round dense @click="$router.go(-1)">
        <q-icon name="arrow_back" />
      </q-btn>
      <q-toolbar-title> Personen </q-toolbar-title>
      <q-btn flat round dense>
        <q-icon name="more_vert" />
      </q-btn>
    </q-toolbar>
    <div class="q-pa-md" style="widows: 100%"></div>
    <q-card style="width: 100%; height: 100%">
      <q-table
        :loading="loading"
        :rows="allPersons"
        :columns="columns"
        row-key="_id"
        @row-click="
          (event, row) =>
            $router.push({ name: 'PersonDetailSite', params: { id: row._id } })
        "
      >
        <template v-slot:loading>
          <q-inner-loading showing color="primary" />
        </template>
      </q-table>
    </q-card>
  </q-page>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';

import { apiService } from 'src/services/api.service';

import { usePersonStore } from '../stores/person.js';

const store = usePersonStore();

const allPersons = ref([]);

const loading = ref(true);

const rows = [
  {
    id: 1,
    name: 'Max Mustermann',
    alias: 'Max',
    telefonnummer: '123456789',
    geschlecht: 'männlich',
    geburtsdatum: '01.01.2000',
  },
  {
    id: 2,
    name: 'Maxine Musterfrau',
    alias: 'Maxine',
    telefonnummer: '987654321',
    geschlecht: 'weiblich',
    geburtsdatum: '01.01.2000',
  },
  {
    id: 3,
    name: 'Maximilian Mustermann',
    alias: 'Maximilian',
    telefonnummer: '123456789',
    geschlecht: 'männlich',
    geburtsdatum: '01.01.2000',
  },
  {
    id: 4,
    name: 'Maximiliane Musterfrau',
    alias: 'Maximiliane',
    telefonnummer: '987654321',
    geschlecht: 'weiblich',
    geburtsdatum: '01.01.2000',
  },
  {
    id: 5,
    name: 'Maximilianus Mustermann',
    alias: 'Maximilianus',
    telefonnummer: '123456789',
    geschlecht: 'männlich',
    geburtsdatum: '01.01.2000',
  },
  {
    id: 6,
    name: 'Maximilianus Musterfrau',
    alias: 'Maximilianus',
    telefonnummer: '987654321',
    geschlecht: 'weiblich',
    geburtsdatum: '01.01.2000',
  },
  {
    id: 7,
    name: 'Maximilianus Mustermann',
    alias: 'Maximilianus',
    telefonnummer: '123456789',
    geschlecht: 'männlich',
    geburtsdatum: '01.01.2000',
  },
  {
    id: 8,
    name: 'Maximilianus Musterfrau',
    alias: 'Maximilianus',
    telefonnummer: '987654321',
    geschlecht: 'weiblich',
    geburtsdatum: '01.01.2000',
  },
];

const columns = [
  {
    name: 'name',
    label: 'Name',
    align: 'left',
    field: 'name',
  },
  {
    name: 'alias',
    label: 'Alias',
    align: 'center',
    field: 'alias',
  },
  {
    name: 'telefonnummer',
    label: 'Telefonnummer',
    align: 'center',
    field: 'telefonnummer',
  },
  {
    name: 'geschlecht',
    label: 'Geschlecht',
    align: 'center',
    field: 'geschlecht',
  },
  {
    name: 'geburtsdatum',
    label: 'Geburtsdatum',
    align: 'center',
    field: 'geburtsdatum',
  },
];

onMounted(async () => {
  allPersons.value = store.persons;
  loading.value = false;
  /*await apiService.getAllPersons().then((response) => {
    if (response) {
      allPersons.value = response.data;
      console.log(allPersons.value);
      loading.value = false;
    }
  });*/
  // allPersonsn.value = await apiService.getAllPersonsn();
});

defineOptions({
  name: 'LeitstellenSite',
});
</script>
