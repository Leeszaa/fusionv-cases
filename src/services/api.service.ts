import axios from 'axios';

const API_URL = 'http://localhost:3000/api/';

const API_URL_SERVER = 'http://localhost:9090/';

export class ApiService {
  getAllTags() {
    return axios.get(API_URL + 'allTags');
  }

  getTagById(id) {
    return axios.get(API_URL + 'tag/' + id);
  }

  createTag(tag) {
    return axios.post(API_URL + 'tag', tag);
  }

  updateTag(tag) {
    return axios.put(API_URL + 'tag/' + tag.id, tag);
  }

  deleteTag(id) {
    return axios.delete(API_URL + 'tag/' + id);
  }

  getAllPersons() {
    return axios.get(API_URL + 'allPersons');
  }

  getPersonById(id) {
    return axios.get(API_URL + 'person/' + id);
  }

  createPerson(person) {
    return axios.post(API_URL + 'person', person);
  }

  updatePerson(person) {
    return axios.put(API_URL + 'person/' + person.id, person);
  }

  deletePerson(id) {
    return axios.delete(API_URL + 'person/' + id);
  }

  getAllVehicles() {
    return axios.get(API_URL_SERVER + 'vehicles/all');
  }

  getUserGroups() {
    return axios.get(API_URL + 'userGroups/all');
  }

  updateUserGroups(userGroup) {
    return axios.put(API_URL + 'userGroups/' + userGroup._id, userGroup);
  }

  getPermissions() {
    return axios.get(API_URL + 'permissions/all');
  }

  /*getUserBoard() {
        return axios.get(API_URL + 'user');
    }
    
    getModeratorBoard() {
        return axios.get(API_URL + 'mod');
    }
    
    getAdminBoard() {
        return axios.get(API_URL + 'admin');
    }*/
}

export const apiService = new ApiService();
