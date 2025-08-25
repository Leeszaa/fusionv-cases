import { route } from 'quasar/wrappers';
import {
  createMemoryHistory,
  createRouter,
  createWebHashHistory,
  createWebHistory,
} from 'vue-router';

import routes from './routes';
import AuthService from '../services/auth.service';

export default route(function (/* { store, ssrContext } */) {
  const createHistory = process.env.SERVER
    ? createMemoryHistory
    : process.env.VUE_ROUTER_MODE === 'history'
    ? createWebHistory
    : createWebHashHistory;

  const Router = createRouter({
    scrollBehavior: () => ({ left: 0, top: 0 }),
    routes,

    // Leave this as is and make changes in quasar.conf.js instead!
    // quasar.conf.js -> build -> vueRouterMode
    // quasar.conf.js -> build -> publicPath
    history: createHistory(process.env.VUE_ROUTER_BASE),
  });

  Router.beforeEach(async (to, from, next) => {
    // 1. Zuerst auf 'requiresAuth' prüfen
    if (to.matched.some((record) => record.meta.requiresAuth)) {
      try {
        // 2. User-Daten aus localStorage laden (mit Fehlerbehandlung)
        let user = null;
        try {
          user = JSON.parse(localStorage.getItem('user'));
        } catch (parseError) {
          console.error('Fehler beim Parsen des User-Objekts:', parseError);
          // Eventuell Fehlermeldung anzeigen oder auf eine Fehlerseite weiterleiten
        }

        // 3. Token prüfen und ggf. aktualisieren
        if (user && user.token) {
          await AuthService.refreshTokenIfNeeded();
          next(); // Weiterleiten, falls Token gültig ist oder aktualisiert wurde
          return;
        }
      } catch (error) {
        if (error === 'Token is expired') {
          next('/login');
          return;
        } else {
          console.error(error);
          next(false);
          return;
        }
      }

      // 4. Weiterleitung zum Login, falls nicht authentifiziert
      next('/login');
    } else {
      // 5.  Falls keine Authentifizierung erforderlich ist, direkt weiterleiten
      next();
    }
  });

  return Router;
});
