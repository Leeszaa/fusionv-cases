import { RouteRecordRaw } from 'vue-router';

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    component: () => import('layouts/MainLayout.vue'),
    children: [
      { path: '', component: () => import('pages/IndexPage.vue') },
      {
        path: 'uebersicht',
        component: () => import('pages/UebersichtSite.vue'),
        meta: { requiresAuth: true },
      },
      {
        path: 'leitstelle',
        component: () => import('pages/LeitstelleSite.vue'),
        meta: { requiresAuth: true },
      },
      {
        path: 'personen',
        component: () => import('pages/PersonSite.vue'),
        meta: { requiresAuth: true },
      },
      {
        path: 'personen/:id',
        name: 'PersonDetailSite',
        component: () => import('pages/PersonDetailSite.vue'),
        meta: { requiresAuth: true },
      },
      { path: 'login', component: () => import('pages/LoginPage.vue') },
      { path: 'faelle', component: () => import('pages/FallSite.vue') },
      {
        path: 'faelle/:id',
        name: 'FallDetailSeite',
        component: () => import('pages/FallDetailSeite.vue'),
        meta: { requiresAuth: true },
      },
      {
        path: 'admin/userGroups',
        name: 'UserGroupsSite',
        component: () => import('pages/UserGroups.vue'),
        meta: { requiresAuth: true },
      },
      {
        path: 'admin/users',
        name: 'UsersSite',
        component: () => import('pages/UsersSite.vue'),
        meta: { requiresAuth: true },
      },
    ],
  },

  // Always leave this as last one,
  // but you can also remove it
  {
    path: '/:catchAll(.*)*',
    component: () => import('pages/ErrorNotFound.vue'),
  },
];

export default routes;
