<template>
  <q-page class="items-start content-start">
    <q-dialog v-model="openTemplateDialog">
      <q-card>
        <q-card-section>
          <q-list>
            <q-item
              v-for="(template, index) in templates"
              :key="index"
              clickable
              @click="insertTemplateAtCursor(template)"
            >
              <q-item-section> Template {{ index + 1 }} </q-item-section>
            </q-item>
          </q-list>
        </q-card-section>
      </q-card>
    </q-dialog>
    <n-page-header
      class="q-dark q-pd-md"
      subtitle=""
      @back="$router.go(-1)"
      :theme="theme"
    >
      <template #title
        ><div>StVo § 1 Abs. 1, zu langsames Fahren</div>
      </template>
      <template #extra>
        <q-btn
          class="q-ma-sm"
          icon="edit"
          label="Bearbeiten"
          color="primary"
        ></q-btn>
        <q-btn icon="description" label="Markieren" color="secondary"></q-btn>
        <q-btn flat round dense>
          <q-icon name="more_horiz" />
        </q-btn>
      </template>
      <div class="q-ma-md">
        <div class="row wrap q-ma-md q-pa-md">
          <div class="col-4">
            <div class="row no-wrap">
              <div class="col-auto text-grey">Az.:</div>
              <div class="col">
                <q-input dark borderless v-model="az"></q-input>
              </div>
            </div>
          </div>
          <div class="col-4"><div class="text-grey">Typ:</div></div>
          <div class="col-4"><div class="text-grey">Erstellt von:</div></div>
          <div class="col-12 q-ma-md"></div>
          <div class="col-4"><div class="text-grey">Vorfallsdatum:</div></div>
          <div class="col-4">
            <div class="text-grey">Erstellungsdatum:</div>
          </div>
          <div class="col-12 q-ma-md"></div>
          <div class="col-4"><div class="text-grey">Querverweise</div></div>
          <div class="col-4"><div class="text-grey">Sachbearbeiter</div></div>
          <div class="col-4"><div class="text-grey">Tags</div></div>
          <div class="col-12"></div>
          <div class="col-4">
            Keine <q-btn size="sm" outline round color="grey" icon="add" />
          </div>
          <div class="col-4">
            <q-chip square dense outline color="grey"> Alice Barret</q-chip>
            <q-btn size="sm" outline round color="grey" icon="add" />
          </div>
          <div class="col-4">
            Keine <q-btn size="sm" outline round color="grey" icon="add" />
          </div>
          <div class="col-12 q-ma-md"></div>
          <div class="col-4"><div class="text-grey">Beschuldigter</div></div>
          <div class="col-4"><div class="text-grey">Beteiligte</div></div>
          <div class="col"></div>
        </div>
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
          <q-tab name="details" label="Details" />
          <q-tab name="forensic" label="Forensische Beweise" />
          <q-tab name="urteil" label="Urteil" />
          <q-tab name="datein" label="Datein" />
          <q-tab name="aufgaben" label="Aufgaben" />
          <q-tab name="termine" label="Termine" />
          <q-tab name="log" label="Änderungen" />
        </q-tabs>

        <q-separator />

        <q-tab-panels v-model="tab" animated>
          <q-tab-panel name="details">
            <q-card flat>
              <q-card-section>
                <div class="row wrap q-ma-md">
                  <div class="col-10">
                    <div class="text-grey text-h6">Beschreibung</div>
                  </div>
                  <div class="column col-2 items-end">
                    <q-btn
                      outline
                      icon="edit"
                      label="Bearbeiten"
                      color="grey"
                      @click="editMode = !editMode"
                    ></q-btn>
                  </div>
                </div>
              </q-card-section>
              <q-card-section>
                <div v-if="editMode">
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
                  <q-select
                    v-model="selectedTemplate"
                    :options="templates"
                    label="Select a template"
                    @update:modelValue="insertTemplate(selectedTemplate)"
                  />
                </div>
                <div v-else>
                  <md-preview
                    v-model="text"
                    :theme="themeEditor"
                    language="en-US"
                    previewTheme="github"
                  />
                </div>
              </q-card-section>
              <q-separator />
              <q-card-section>
                <div class="row wrap q-ma-md">
                  <div class="col-10">
                    <div class="text-grey text-h6">Berichte</div>
                  </div>
                  <div class="column col-2 items-end">
                    <q-btn
                      outline
                      icon="edit"
                      label="Bericht hinzufügen"
                      color="grey"
                      @click=""
                    ></q-btn>
                  </div>
                </div>
              </q-card-section>
              <q-card-section>
                <q-list bordered class="rounded-borders">
                  <q-expansion-item
                    expand-separator
                    icon="perm_identity"
                    label="Account settings"
                    caption="John Doe"
                    switch-toggle-side
                  >
                    <template v-slot:header>
                      <div
                        class="row flex justify-between items-center full-width"
                      >
                        <div>
                          <span class="text-h6">Aussage </span>
                          <span class="text-h6">PD-90 Alice Barret</span>
                        </div>
                        <div>
                          <q-btn
                            flat
                            label="Bearbeiten"
                            icon="edit"
                            @click.stop=""
                          />
                          <q-btn flat label="Löschen" icon="delete" />
                        </div>
                        <div class="col-12"></div>
                        <div>
                          Samstag, 04.05.2024 08:08 Uhr von PD-90 Alice Barret
                        </div>
                      </div>
                    </template>

                    <q-card>
                      <q-card-section>
                        Lorem ipsum dolor sit amet, consectetur adipisicing
                        elit. Quidem, eius reprehenderit eos corrupti commodi
                        magni quaerat ex numquam, dolorum officiis modi facere
                        maiores architecto suscipit iste eveniet doloribus ullam
                        aliquid.
                      </q-card-section>
                    </q-card>
                  </q-expansion-item>
                  <q-expansion-item
                    expand-separator
                    icon="perm_identity"
                    label="Account settings"
                    caption="John Doe"
                    switch-toggle-side
                  >
                    <template v-slot:header>
                      <div
                        class="row flex justify-between items-center full-width"
                      >
                        <div>
                          <span class="text-h6">Aussage </span>
                          <span class="text-h6">PD-90 Alice Barret</span>
                        </div>
                        <div>
                          <q-btn flat label="Bearbeiten" icon="edit" />
                          <q-btn flat label="Löschen" icon="delete" />
                        </div>
                        <div class="col-12"></div>
                        <div>
                          Samstag, 04.05.2024 08:08 Uhr von PD-90 Alice Barret
                        </div>
                      </div>
                    </template>

                    <q-card>
                      <q-card-section>
                        Lorem ipsum dolor sit amet, consectetur adipisicing
                        elit. Quidem, eius reprehenderit eos corrupti commodi
                        magni quaerat ex numquam, dolorum officiis modi facere
                        maiores architecto suscipit iste eveniet doloribus ullam
                        aliquid.
                      </q-card-section>
                    </q-card>
                  </q-expansion-item>
                  <q-expansion-item
                    expand-separator
                    icon="perm_identity"
                    label="Account settings"
                    caption="John Doe"
                    switch-toggle-side
                  >
                    <template v-slot:header>
                      <div
                        class="row flex justify-between items-center full-width"
                      >
                        <div>
                          <span class="text-h6">Aussage </span>
                          <span class="text-h6">PD-90 Alice Barret</span>
                        </div>
                        <div>
                          <q-btn flat label="Bearbeiten" icon="edit" />
                          <q-btn flat label="Löschen" icon="delete" />
                        </div>
                        <div class="col-12"></div>
                        <div>
                          Samstag, 04.05.2024 08:08 Uhr von PD-90 Alice Barret
                        </div>
                      </div>
                    </template>

                    <q-card>
                      <q-card-section>
                        Lorem ipsum dolor sit amet, consectetur adipisicing
                        elit. Quidem, eius reprehenderit eos corrupti commodi
                        magni quaerat ex numquam, dolorum officiis modi facere
                        maiores architecto suscipit iste eveniet doloribus ullam
                        aliquid.
                      </q-card-section>
                    </q-card>
                  </q-expansion-item>
                </q-list>
              </q-card-section>
            </q-card>
          </q-tab-panel>

          <q-tab-panel name="forensic">
            <div class="text-h6">Tracking</div>
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
          </q-tab-panel>

          <q-tab-panel name="urteil">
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
import {
  MdEditor,
  MdPreview,
  DropdownToolbar,
  NormalToolbar,
} from 'md-editor-v3';
import 'md-editor-v3/lib/style.css';

const route = useRoute();
const id = ref(route.params.id.toString());
const person = ref(null);
const text = ref(
  '**Tathergang:**\n- folgt\n\n**Sichergestellte Beweise:**\n- (Gegenstände)\n\n**Rechte mitgeteilt durch:** (Dienstang + Name)\n\n**Bezeugt durch:** (Dienstrang + Name)\n\n**Hattermin mitgeteilt durch:** (Dienstrang + Name)\n\n**Abhandlung durchgeführt:** (PD/ BCSO/ vor Ort)\n'
);

const editorRef = ref(null);

const tab = ref('details');

const theme = darkTheme;

const editMode = ref(false);
const themeEditor = ref('dark');

const openTemplateDialog = ref(false);

const insertTemplateAtCursor = (template) => {
  editorRef.value?.insert(() => {
    return {
      targetValue: `${template}`,
      select: true,
      deviationStart: 0,
      deviationEnd: 0,
    };
  });
};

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

const handler = () => {
  console.log('NormalToolbar clicked!');
};

const templates = ref([
  '# Template 1\n\nThis is template 1.',
  '# Template 2\n\nThis is template 2.',
  // Add more templates as needed
]);

const selectedTemplate = ref('');

const insertTemplate = (template) => {
  text.value += '\n' + template;
};

onMounted(async () => {
  /*try {
    const response = await axios.get(
      `http://localhost:3000/api/person/${id.value}`
    );
    person.value = response.data;
    console.log('Person:', person.value);
  } catch (error) {
    console.error('Error fetching person:', error);
  }*/
});
</script>

<style>
.editor {
  background-color: var(--q-dark) im !important;
}

.md-editor-dark {
  background-color: var(--q-dark) !important;
}

.ͼo {
  background-color: var(--q-dark) !important;
}
</style>
