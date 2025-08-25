<template>
  <q-card flat dense>
    <q-card-section>
      <div class="text-subtitle2">Fallakten-Assisstent</div>
    </q-card-section>
    <q-card-section>
      <q-tab-panels v-model="panel" animated class="rounded-borders">
        <q-tab-panel name="caseType">
          <q-card-section>
            <div class="text-h6">SAPD</div>
            <div class="q-md-md q-gutter-sm">
              <q-btn
                outline
                color="primary"
                @click="selectCaseType(1)"
                label="Straf-und Bußgeldsachen"
              ></q-btn>
              <q-btn
                outline
                color="primary"
                @click="selectCaseType(2)"
                label="Ermittlung/Anzeige"
              ></q-btn>
              <q-btn outline color="primary" label="Supervisor"></q-btn>
            </div>
          </q-card-section>
          <q-card-section>
            <div class="text-h6">DOJ</div>
            <div class="q-md-md">
              <q-btn
                outline
                color="primary"
                @click="selectCaseType(3)"
                label="Zivil"
              ></q-btn>
            </div>
          </q-card-section>
          <q-card-section>
            <div class="text-h6">Sonstiges</div>
            <div class="q-md-md">
              <q-btn
                outline
                color="primary"
                @click="selectCaseType(4)"
                label="Verwaltung"
              ></q-btn>
            </div>
          </q-card-section>
        </q-tab-panel>

        <q-tab-panel name="caseForm">
          <q-form>
            <div class="q-md-md q-gutter-sm">
              <q-input
                filled
                v-model="titel"
                label="Titel"
                :rules="[(val) => !!val || 'Bitte geben Sie einen Titel ein']"
              />
              <q-select
                label="Beschuldigter"
                v-model="suspect"
                :options="suspects"
              />
              <md-editor
                v-model="text"
                :theme="themeEditor"
                language="en-US"
                :toolbars="toolbars"
                ref="editorRef"
                previewTheme="github"
              >
                <template #defToolbars>
                  <NormalToolbar
                    title="Vorlagen"
                    @onClick="openTemplateDialog = true"
                  >
                    <template #trigger>
                      <q-icon name="text_snippet" />
                    </template>
                  </NormalToolbar>
                </template>
              </md-editor>
              <q-btn label="Fall eröffnen" type="submit" color="primary" />
              <q-btn
                label="Abbruch"
                type="reset"
                color="primary"
                flat
                class="q-ml-sm"
              />
            </div>
          </q-form>
        </q-tab-panel>
      </q-tab-panels>
    </q-card-section>
  </q-card>
</template>

<script setup lang="ts">
import { ref, onMounted, computed, reactive, defineProps } from 'vue';
import {
  MdEditor,
  MdPreview,
  DropdownToolbar,
  NormalToolbar,
} from 'md-editor-v3';
import 'md-editor-v3/lib/style.css';

const themeEditor = ref('dark');

const props = defineProps({
  suspect: {
    type: String,
    required: false,
  },
});

const titel = ref('');

const toolbars = [
  'bold',
  'underline',
  'italic',
  '-',
  'title',
  'strikeThrough',
  'sub',
  'sup',
  'quote',
  'unorderedList',
  'orderedList',
  'task',
  0,
  '-',
  'codeRow',
  'code',
  'link',
  'image',
  'table',
  'mermaid',
  'katex',
  '-',
  'revoke',
  'next',
  'save',
  '=',
  'pageFullscreen',
  'fullscreen',
  'preview',
  'previewOnly',
  'htmlPreview',
  'catalog',
];

const suspect = props.suspect;

const selectCaseType = (type: number) => {
  switch (type) {
    case 1:
      panel.value = 'caseForm';
      break;
    case 2:
      panel.value = 'caseForm';
      break;
    case 3:
      panel.value = 'caseForm';
      break;
    case 4:
      panel.value = 'caseForm';
      break;
    default:
      break;
  }
};

const panel = ref<string>('caseType');
</script>

<style scoped></style>
