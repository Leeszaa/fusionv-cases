<template>
  <q-page class="row items-start content-start">
    <q-toolbar class="bg-grey-10 text-white">
      <q-btn flat round dense>
        <q-icon name="arrow_back" />
      </q-btn>
      <q-toolbar-title> Leitstelle </q-toolbar-title>
      <q-btn flat round dense>
        <q-icon name="more_vert" />
      </q-btn>
    </q-toolbar>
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
          <q-tab name="zuordnung" label="Zuordnung" />
          <q-tab name="tracking" label="Tracking" />
          <q-tab name="fahndung" label="Fahndungsliste" />
          <q-tab name="blitzer" label="Blitzer" />
          <q-tab name="waffen" label="Waffen" />
          <q-tab name="abfragen" label="Abfragen" />
        </q-tabs>

        <q-separator />

        <q-tab-panels v-model="tab" animated>
          <q-tab-panel name="zuordnung">
            <div class="text-h6">Zuordnung</div>
            <LeistelleComponent />
          </q-tab-panel>

          <q-tab-panel st name="tracking">
            <div style="height: 38vw; width: 80%">
              <TrackingComponent style="width: 100%; height: 100%" />
            </div>
          </q-tab-panel>

          <q-tab-panel name="fahndung">
            <div class="text-h6">Fahndungsliste</div>
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
          </q-tab-panel>
        </q-tab-panels>
      </q-card>
    </div>
  </q-page>
</template>

<script setup lang="ts">
import { ref, onBeforeMount } from 'vue';
import TrackingComponent from 'components/TrackingComponent.vue';
import LeistelleComponent from 'components/LeistelleComponent.vue';

defineOptions({
  name: 'LeitstellenSite',
});

const tab = ref('zuordnung');
</script>

<style>
.leaflet-container {
  background-color: var(--q-dark) im !important;
}
</style>
