import axios from 'axios';

const client = axios.create({
    baseURL: 'http://localhost:8080', // Spring Boot server
    // If you later use cookies/sessions, add: withCredentials: true
});

export default client;
