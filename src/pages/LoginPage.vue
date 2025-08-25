<template>
  <q-page class="flex flex-center">
    <q-form
      enctype="multipart/form-data"
      id="loginform"
      @submit="handleLogin"
      @reset="onReset"
      class="q-gutter-md"
    >
      <q-input
        name="username"
        ref="username"
        v-model="username"
        filled
        label="Benutzername *"
        hint="Vor- und Nachname"
        lazy-rules
        :rules="[(val) => (val && val.length > 0) || 'Please type something']"
      />

      <q-input
        name="password"
        ref="password"
        v-model="password"
        filled
        type="password"
        hint="Password"
      />

      <div>
        <q-btn label="Einloggen" type="submit" color="primary" />
        <q-btn
          label="Zurücksetzen"
          type="reset"
          color="primary"
          flat
          class="q-ml-sm"
        />
      </div>
    </q-form>
  </q-page>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';
import { useRoute, useRouter, onBeforeRouteLeave } from 'vue-router';
import { useAuthStore } from '../stores/store';

const username = ref('');
const password = ref('');

// access the `store` variable anywhere in the component ✨
const store = useAuthStore();
const route = useRoute();
const router = useRouter();

const loading = ref(true);
const message = ref('');

let loginPromise = null;

const handleLogin = async (data) => {
  data.preventDefault();

  /*const formElement = document.querySelector('form');
  const formData = new FormData(formElement);

  const username_1 = formData.get('username')?.toString();
  const password_1 = formData.get('password')?.toString();

  console.log('username', username.value);
  console.log('password', password.value);*/

  let values = {
    username: username.value,
    password: password.value,
  };
  try {
    loginPromise = store.login(values);
    const response = await loginPromise;

    console.log('Login successful');

    await router.isReady();
    router.push('./uebersicht');
    const routes = router.getRoutes();
    console.log('routes', routes);

    return response;
  } catch (error) {
    console.log('Login failed', error);

    throw error;
  }
};

onBeforeRouteLeave(async (to, from, next) => {
  // Wait for the login promise to resolve before navigating away
  if (loginPromise) {
    await loginPromise;
  }
  next();
});
</script>
async
