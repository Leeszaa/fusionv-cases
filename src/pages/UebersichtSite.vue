<template>
  <q-page class="row items-start content-start">
    <q-toolbar class="bg-grey-10 text-white">
      <q-btn flat round dense>
        <q-icon name="arrow_back" />
      </q-btn>
      <q-toolbar-title> Übersicht </q-toolbar-title>
      <q-btn flat round dense>
        <q-icon name="more_vert" />
      </q-btn>
    </q-toolbar>
    <div class="q-pa-md" style="width: 100%">
      <q-card class="fall-card" flat bordered>
        <q-item>
          <q-item-section>
            <q-item-label class="text-h6">Meine offenen Fälle</q-item-label>
          </q-item-section>
          <q-item-section side>
            <q-icon name="refresh" />
          </q-item-section>
        </q-item>

        <q-separator />

        <q-card-section>
          <q-card-section>
            <q-table
              :rows="rows"
              :columns="columns"
              row-key="name"
              style="width: 100%"
            >
              <template v-slot:body-cell-status="props">
                <q-td :props="props">
                  <q-chip dense :color="getStatusChip(props.row.status).color">
                    {{ getStatusChip(props.row.status).text }}
                  </q-chip>
                </q-td>
              </template>
              <template v-slot:body-cell-gegen="props">
                <q-td :props="props">
                  <q-chip square dense color="grey-9">
                    {{ props.row.gegen }}
                  </q-chip>
                </q-td>
              </template>
              <template v-slot:body-cell-bearbeiter="props">
                <q-td :props="props">
                  <div class="row q-gutter-sm">
                    <div
                      v-for="bearbeiter in props.row.bearbeiter"
                      :key="bearbeiter.name"
                    >
                      <q-chip square dense outline color="grey">
                        {{ bearbeiter.name }}
                      </q-chip>
                    </div>
                  </div>
                </q-td>
              </template>
              <template v-slot:body-cell-titel="props">
                <q-td class="row" :props="props">
                  <!-- Prefix chip -->

                  <div
                    class="col-auto"
                    v-for="(prefix, index) in props.row.title.prefix"
                    :key="index"
                  >
                    <q-icon
                      v-if="prefix.type === 'attention'"
                      color="orange"
                      size="sm"
                      name="error"
                      left
                    />
                    <q-chip
                      v-else
                      dense
                      :color="getChipColor(prefix.type)"
                      :icon="getChipIcon(prefix.type)"
                    >
                      {{ getChipText(prefix.text, prefix.type) }}
                    </q-chip>
                  </div>
                  <div class="col-auto text-subtitle1">
                    {{ props.row.title.name }}
                  </div>
                  <!-- Title text -->

                  <!-- Suffix chip -->
                  <div
                    class="col-auto"
                    v-if="props.row.title.suffix"
                    v-for="(suffix, index) in props.row.title.suffix"
                    :key="index"
                  >
                    <q-chip
                      dense
                      :color="getChipColor(suffix.type)"
                      :icon="getChipIcon(suffix.type)"
                    >
                      {{ getChipText(suffix.text, suffix.type) }}
                    </q-chip>
                  </div>
                </q-td>
              </template>
            </q-table>
          </q-card-section>
        </q-card-section>
      </q-card>
      <div class="row" style="height: 1vw; width: 100%"></div>
      <div class="row justify-around" style="width: 100%">
        <q-card class="aufgaben-card" flat bordered>
          <q-item>
            <q-item-section>
              <q-item-label class="text-h6">Meine Aufgaben</q-item-label>
            </q-item-section>
            <q-item-section side>
              <q-icon name="refresh" />
            </q-item-section>
          </q-item>

          <q-separator />

          <q-card-section>
            <q-table
              :rows="rows_aufgaben"
              :columns="columns_aufgaben"
              row-key="name"
              style="width: 100%"
            >
              <template v-slot:body-cell-aufgabe_fuer="props">
                <q-td :props="props">
                  <div class="row q-gutter-sm">
                    <div
                      v-for="aufgabe_fuer in props.row.aufgabe_fuer"
                      :key="aufgabe_fuer.name"
                    >
                      <q-chip square dense outline color="grey">
                        {{ aufgabe_fuer.name }}
                      </q-chip>
                    </div>
                  </div>
                </q-td>
              </template>
            </q-table>
          </q-card-section>
        </q-card>
        <div class="col"></div>
        <q-card class="termin-card" flat bordered>
          <q-item>
            <q-item-section>
              <q-item-label class="text-h6">Termine</q-item-label>
            </q-item-section>
            <q-item-section side>
              <q-icon name="refresh" />
            </q-item-section>
            <q-item-section side>
              <q-icon name="add" />
              <q-item-label>Termin erstellen</q-item-label>
            </q-item-section>
          </q-item>

          <q-separator />

          <q-card-section></q-card-section>
        </q-card>
      </div>
    </div>
  </q-page>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { Todo, Meta } from 'components/models';

defineOptions({
  name: 'UebersichtSite',
});

const columns = [
  {
    name: 'aktenzeichen',
    required: true,
    label: 'Aktenzeichen',
    align: 'left',
    field: (row) => row.aktenzeichen,
    format: (val) => `${val}`,
    sortable: true,
  },
  {
    name: 'datum',
    align: 'left',
    label: 'Datum',
    field: 'datum',
    sortable: true,
  },
  { name: 'status', align: 'left', label: 'Status', field: 'status' },
  {
    name: 'gegen',
    align: 'left',
    label: 'Gegen',
    field: 'gegen',
    sortable: true,
  },
  { name: 'titel', align: 'center', label: 'Aktentitel', field: 'titel' },
  {
    name: 'bearbeiter',
    align: 'right',
    label: 'Sachbearbeiter',
    field: 'bearbeiter',
  },
];

const rows = [
  {
    aktenzeichen: '29042024/01',
    datum: '29.04.2024',
    status: 'open',
    gegen: 'Justus Henker',
    title: {
      name: 'StVo § 1 Abs. 1, zu langsames Fahren',
      prefix: [
        {
          type: 'attention',
          text: null,
        },
      ],
      suffix: [
        {
          type: 'aussagen',
          text: null,
        },
      ],
    },
    bearbeiter: [{ name: 'Alice Barret' }, { name: 'Luke Barret' }],
  },
  {
    aktenzeichen: '29042024/02',
    datum: '29.04.2024',
    status: 'closed',
    gegen: 'Niklas Sol',
    title: {
      name: 'BtMG § 29 Abs. 1 Nr. 1, Besitz von Betäubungsmitteln',
      prefix: [
        {
          type: 'attention',
          text: null,
        },
      ],
      suffix: [
        {
          type: 'aussagen',
          text: null,
        },
        {
          type: 'beschwerde',
          text: null,
        },
      ],
    },
    bearbeiter: [{ name: 'Luke Barret' }],
  },
];

const chipTypes = [
  {
    name: 'beschwerde',
    color: 'primary',
    text: 'Beschwerde',
    icon: 'check',
  },
  {
    name: 'warning',
    color: 'warning',
    text: 'FAHNDUNG',
    icon: 'check',
  },
  {
    name: 'attention',
    color: 'orange',
    text: '',
    icon: 'error',
  },
  {
    name: 'aussagen',
    color: 'info',
    text: 'Aussagen',
    icon: 'check',
  },
];

const columns_aufgaben = [
  {
    name: 'erstelldatum',
    required: true,
    label: 'Erstellt am',
    align: 'left',
    field: (row) => row.erstelldatum,
    format: (val) => `${val}`,
    sortable: true,
  },
  {
    name: 'erstellt_von',
    align: 'left',
    label: 'Erstellt von',
    field: 'erstellt_von',
    sortable: true,
  },
  {
    name: 'aufgabe_fuer',
    align: 'left',
    label: 'Aufgabe für',
    field: 'aufgabe_fuer',
  },
  {
    name: 'aufgabe',
    align: 'left',
    label: 'Aufgabe',
    field: 'aufgabe',
    sortable: true,
  },
  { name: 'link', align: 'center', label: 'Link', field: 'link' },
];

const rows_aufgaben = [
  {
    erstelldatum: '28.04.2024',
    erstellt_von: 'Justus Henker',
    aufgabe_fuer: [{ name: 'Alice Barret' }, { name: 'Luke Barret' }],
    aufgabe: 'StVo § 1 Abs. 1, zu langsames Fahren',
    link: 'https://www.google.com',
  },
  {
    erstelldatum: '29.04.2024',
    erstellt_von: 'Niklas Sol',
    aufgabe_fuer: [{ name: 'Luke Barret' }],
    aufgabe: 'BtMG § 29 Abs. 1 Nr. 1, Besitz von Betäubungsmitteln',
    link: 'https://www.google.com',
  },
];

function getChipColor(type: string) {
  console.log('type', type);
  const chipType = chipTypes.find((chip) => chip.name === type);
  console.log('chipType', chipType);
  return chipType ? chipType.color : 'primary';
}

function getChipIcon(type: string) {
  const chipType = chipTypes.find((chip) => chip.name === type);
  console.log('chipType', chipType);
  return chipType ? chipType.icon : '';
}

function getChipText(text: string | null, type: string) {
  if (text) return text;
  const chipType = chipTypes.find((chip) => chip.name === type);
  console.log('chipType', chipType);
  return chipType ? chipType.text : '';
}

function getStatusChip(status: string) {
  switch (status) {
    case 'open':
      return { color: 'green', text: 'Offen' };
    case 'closed':
      return { color: 'red', text: 'GESCHLOSSEN' };
    default:
      return { color: 'grey', text: 'Unknown' };
  }
}
</script>

<style scoped>
.fall-card {
  width: 100%;
}

.aufgaben-card {
  width: 59%;
}

.termin-card {
  width: 39%;
}
</style>
