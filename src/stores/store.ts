import { defineStore } from 'pinia';
import { useQuery } from '@vue/apollo-composable';
import { gql } from '@apollo/client/core';
import AuthService from '../services/auth.service';
import { socket } from '../socket.js';
import { onUnmounted } from 'vue';
import io, { Socket } from 'socket.io-client';

export const useAuthStore = defineStore({
  id: 'auth',
  state: () => {
    const user = JSON.parse(localStorage.getItem('user') as string);
    return user
      ? { status: { loggedIn: true }, user }
      : { status: { loggedIn: false }, user: null };
  },
  actions: {
    bindEvents() {
      socket.on('connect', () => {
        console.log('connected');
      });

      socket.on('server::update_token', (res) => {
        AuthService.refreshToken();
      });
    },
    login(user: { username: string; password: string }) {
      return AuthService.login(user).then(
        (user) => {
          this.loginSuccess(user);
          return Promise.resolve(user);
        },
        (error) => {
          this.loginFailure();
          return Promise.reject(error);
        }
      );
    },
    logout() {
      AuthService.logout();
      this.logout();
      this.status.loggedIn = false;
      this.user = null;
    },
    register(user: { username: string; email: string; password: string }) {
      return AuthService.register(user).then(
        (response) => {
          this.registerSuccess();
          return Promise.resolve(response.data);
        },
        (error) => {
          this.registerFailure();
          return Promise.reject(error);
        }
      );
    },
    loginSuccess(user: any) {
      this.status.loggedIn = true;
      this.user = user;
    },
    loginFailure() {
      this.status.loggedIn = false;
      this.user = null;
    },
    registerSuccess() {
      this.status.loggedIn = false;
    },
    registerFailure() {
      this.status.loggedIn = false;
    },
  },
});
