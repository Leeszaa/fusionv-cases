import axios from 'axios';
import { jwtDecode } from 'jwt-decode';

const API_URL = 'http://localhost:3000/api/auth/';

class AuthService {
  login(user) {
    return axios
      .post(API_URL + 'signin', {
        username: user.username,
        password: user.password,
      })
      .then((response) => {
        if (response.data.token) {
          localStorage.setItem('user', JSON.stringify(response.data));
        }

        return response.data;
      });
  }

  logout() {
    localStorage.removeItem('user');
  }

  refreshToken() {
    const user = JSON.parse(localStorage.getItem('user'));
    if (user && user.token) {
      return axios
        .post(
          API_URL + 'refresh-token',
          {
            token: user.token,
          },
          {
            withCredentials: true, // Sendet Cookies und Authorization-Header mit
            headers: {
              Authorization: `Bearer ${user.token}`, // Füge den Token zum Authorization-Header hinzu
            },
          }
        )
        .then((response) => {
          if (response.data.token) {
            console.log('Token refreshed');
            localStorage.setItem('user', JSON.stringify(response.data));
          }

          return response.data;
        });
    }

    return Promise.resolve(null);
  }

  refreshTokenIfNeeded() {
    const user = JSON.parse(localStorage.getItem('user'));
    if (!user || !user.token) {
      return Promise.reject('No user or token found');
    }

    // Assuming you have a function to decode JWT and check expiration
    const isTokenExpired = this.isTokenExpired(user.token);

    if (!isTokenExpired) {
      return Promise.resolve(user.token);
    } else {
      // Clear the token from localStorage
      localStorage.removeItem('user');
      return Promise.reject('Token is expired');
    }
  }

  // Example implementation of isTokenExpired function
  isTokenExpired(token) {
    const decodedToken = jwtDecode(token); // Use jwt-decode or similar library
    const currentTime = Date.now() / 1000; // Convert to seconds
    return decodedToken.exp < currentTime;
  }

  register(user) {
    return axios.post(API_URL + 'signup', {
      username: user.username,
      email: user.email,
      password: user.password,
    });
  }

  getUserPermissions() {
    const user = JSON.parse(localStorage.getItem('user'));
    if (user && user.token) {
      const decoded = jwtDecode(user.token);
      return decoded.permissions;
    }

    return [];
  }

  userHasPermission(permission) {
    const permissions = this.getUserPermissions();
    console.log(permissions);
    return permissions.some((perm) => perm.name === permission);
  }
}

export default new AuthService();
