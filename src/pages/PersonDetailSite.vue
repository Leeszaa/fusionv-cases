<template>
  <q-page class="items-start content-start">
    <n-page-header
      class="q-dark q-pd-md"
      subtitle=""
      @back="$router.go(-1)"
      :theme="theme"
    >
      <template #title
        ><div>{{ person.name }}</div>
      </template>
      <template #extra>
        <q-btn
          class="q-ma-sm"
          icon="edit"
          label="Bearbeiten"
          color="primary"
        ></q-btn>
        <q-btn icon="description" label="Neuer Fall" color="secondary"></q-btn>
        <q-btn flat round dense>
          <q-icon name="more_horiz" />
        </q-btn>
      </template>
      <div class="q-ma-md">
        <div class="row items-center q-ma-md">
          <div class="col">Alias: {{ person.alias }}</div>
          <div class="col">Geschlecht:</div>
          <div class="col">Geburtsdatum: {{ person.geburtsdatum }}</div>
        </div>
        <div class="row items-center q-ma-md">
          <div class="col">Telefonnummer: {{ person.telefonnummer }}</div>
          <div class="col">E-Mail:</div>
          <div class="col">Social:</div>
        </div>
        <q-banner class="" style="background-color: #473713">
          <template v-slot:avatar>
            <q-icon name="error" color="amber-9" />
          </template>
          <div class="text-h6 text-weight-regular">Offene Blitzer</div>
          <br />
          <div>Max Mustermann hat mindestens ein offenes Blitzer-Ticket!</div>
        </q-banner>
        <q-banner class="" style="background-color: #471313">
          <template v-slot:avatar>
            <q-icon name="error" color="red-5" />
          </template>
          <div class="text-h6 text-weight-regular">Fahndung</div>
          <br />
          <div>
            Max Mustermann ist in mindestens einem laufenden Fall zur Fahndung
            ausgeschrieben!
          </div>
        </q-banner>
      </div>
      <div class="row"></div>
    </n-page-header>
    <div class="q-pa-md" style="width: 100%">
      <q-card style="width: 100%; height: 100%">
        <q-tabs
          v-model="tab"
          dense
          class="text-grey"
          active-color="primary"
          indicator-color="primary"
          align="justify"
          narrow-indicator
        >
          <q-tab name="laufenden_fälle" label="Laufende Fälle" />
          <q-tab name="alle_fälle" label="Alle Fälle" />
          <q-tab name="beteiligte_fälle" label="Beteiligte Fälle" />
          <q-tab name="blitzer" label="Blitzer" />
          <q-tab name="waffen" label="Waffen" />
          <q-tab name="bilder" label="Bilder" />
          <q-tab name="querverweise" label="Querverweise" />
          <q-tab name="bemerkungen" label="Bemerkung" />
          <q-tab name="fahndungsinformationen" label="Fahndungsinformationen" />
          <q-tab name="änderungen" label="Änderungen" />
        </q-tabs>

        <q-separator />

        <q-tab-panels v-model="tab" animated>
          <q-tab-panel name="laufenden_fälle">
            <div class="text-h6">Zuordnung</div>
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
          </q-tab-panel>

          <q-tab-panel name="alle_fälle">
            <div class="text-h6">Tracking</div>
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
          </q-tab-panel>

          <q-tab-panel name="beteiligte_fälle">
            <div class="text-h6">Fahndungsliste</div>
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
          </q-tab-panel>
        </q-tab-panels>
      </q-card>
    </div>
  </q-page>
  <div></div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import axios from 'axios';
import { NPageHeader } from 'naive-ui';
import { darkTheme } from 'naive-ui';
import { apiService } from 'src/services/api.service';
import { usePersonStore } from 'src/stores/person';

const route = useRoute();
const id = ref(route.params.id.toString());
const person = ref([]);

const store = usePersonStore();

const tab = ref('laufenden_fälle');

const theme = darkTheme;

onMounted(async () => {
  /*try {
    const response = await apiService.getPersonById(id.value);
    person.value = response.data;
    console.log('Person:', person.value);
  } catch (error) {
    console.error('Error fetching person:', error);
  }*/

  person.value = store.getPersonById(id.value);
});
</script>

<style></style>
