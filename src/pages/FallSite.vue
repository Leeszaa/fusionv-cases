<template>
  <q-page class="items-start content-start">
    <q-toolbar class="bg-grey-10 text-white">
      <q-btn flat round dense>
        <q-icon name="arrow_back" />
      </q-btn>
      <q-toolbar-title> Alle Fälle </q-toolbar-title>
    </q-toolbar>
    <div class="q-pa-md" style="width: 100%">
      <q-table
        :rows="filteredRows"
        :columns="columns"
        row-key="name"
        style="width: 100%"
        @row-click="
          (event, row) =>
            $router.push({
              name: 'FallDetailSeite',
              params: { id: row.aktenzeichen },
            })
        "
      >
        <template v-slot:top>
          <q-btn
            color="primary"
            :disable="loading"
            label="Neuer Fall"
            @click="createNewCase()"
          />
          <q-space />
          <q-space />
          <q-space />
          <q-space />
          <q-space />
          <q-space />
          <q-space />
          <q-checkbox v-model="filterCheck" label="nur offene Fälle anzeigen" />
          <q-space />
          <q-select
            v-model="selectedBearbeiter"
            :options="bearbeiter"
            label="Sachbearbeiter"
            style="width: 15%"
            clearable
          />
          <q-space />
          <q-input dense debounce="300" color="primary" v-model="filterInput">
            <template v-slot:append>
              <q-icon name="search" />
            </template>
          </q-input>
        </template>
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
    </div>
    <q-dialog backdrop-filter="blur(4px)" v-model="createCase">
      <q-card flat dense style="width: 65vw; max-width: 65vw">
        <CaseAssistant></CaseAssistant>
      </q-card>
    </q-dialog>
  </q-page>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { Todo, Meta } from 'components/models';
import { NPageHeader } from 'naive-ui';
import { darkTheme } from 'naive-ui';
import CaseAssistant from 'components/CaseAssistant.vue';
import AuthService from '../services/auth.service';
import { useQuasar } from 'quasar';

const theme = darkTheme;

const az = ref('');
const date = ref('');
const tv = ref('');
const case_titel = ref('');
const case_worker = ref('');

const $q = useQuasar();

const createCase = ref(false);

const filterCheck = ref(false);
const filterInput = ref('');

defineOptions({
  name: 'FallSite',
});

const bearbeiter = ref([
  { label: 'Alice Barret', value: 'Alice Barret' },
  { label: 'Luke Barret', value: 'Luke Barret' },
  { label: 'Justus Henker', value: 'Justus Henker' },
  { label: 'Niklas Sol', value: 'Niklas Sol' },
]);

const selectedBearbeiter = ref('');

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

const addCase = () => {
  console.log('addCase');
};

const createNewCase = () => {
  if (AuthService.userHasPermission('addCase')) {
    createCase.value = true;
  } else {
    $q.notify({
      type: 'negative',
      position: 'top',
      message: 'Sie haben keine Berechtigung, um einen neuen Fall zu erstellen',
    });

    console.log('User has no permission');
  }
};

const filteredRows = computed(() => {
  let filtered = rows;

  // Apply checkbox filter
  if (filterCheck.value) {
    filtered = filtered.filter((row) => row.status !== 'closed');
  }

  // Apply input filter
  if (filterInput.value) {
    const lowerCaseFilter = filterInput.value.toLowerCase();
    filtered = filtered.filter((row) => {
      // Check if aktenzeichen or gegen includes the filter input
      if (
        row.aktenzeichen.toLowerCase().includes(lowerCaseFilter) ||
        row.gegen.toLowerCase().includes(lowerCaseFilter)
      ) {
        return true;
      }

      // Check if any bearbeiter name includes the filter input
      if (
        row.bearbeiter.some((bearbeiter) =>
          bearbeiter.name.toLowerCase().includes(lowerCaseFilter)
        )
      ) {
        return true;
      }

      // Check if title name includes the filter input
      if (row.title.name.toLowerCase().includes(lowerCaseFilter)) {
        return true;
      }

      return false;
    });
  }
  // Apply bearbeiter filter
  if (selectedBearbeiter.value) {
    filtered = filtered.filter((row) =>
      row.bearbeiter.some(
        (bearbeiter) => bearbeiter.name === selectedBearbeiter.value.value
      )
    );
  }

  return filtered;
});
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
