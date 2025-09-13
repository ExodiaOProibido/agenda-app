import axios from 'axios';

export const api = axios.create({
  baseURL: 'http://10.110.12.26:3000'
});