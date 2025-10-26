import axios from 'axios';

const API_BASE = 'http://127.0.0.1:8000/api/';
const DOGS_URL = `${API_BASE}dogs/`;

export const fetchDogs = async (page=null) => {
    try {
        const url = page ? `${DOGS_URL}?page=${page}` : DOGS_URL;
        const { data } = await axios.get(url);
        return data;
    } catch (err) {
        console.error('fetchDogs error', err);
        throw err;
    }
};

export const fetchDogById = async (id) => {
    try {
        const { data } = await axios.get(`${DOGS_URL}${id}/`);
        return data;
    } catch (err) {
        console.error('fetchDogById error', err);
        throw err;
    }
};

export const likeDog = async (id) => {
    try {
        const { data } = await axios.post(`${DOGS_URL}${id}/like/`);
        return data;
    } catch (err) {
        console.error('likeDog error', err);
        throw err;
    }
};

export const fetchWebsiteSettings = async () => {
    try {
        const { data } = await axios.get(`${API_BASE}settings/`);
        return data;
    } catch (err) {
        console.error('fetchWebsiteSettings error', err);
        throw err;
    }
};

export const submitContactMessage = async (messageData) => {
    try {
        const { data } = await axios.post(`${API_BASE}contact/`, messageData);
        return data;
    } catch (err) {
        console.error('submitContactMessage error', err);
        throw err;
    }
};

export const createDog = async (dogData) => {
    try {
        const { data } = await axios.post(DOGS_URL, dogData);
        return data;
    } catch (err) {
        console.error('createDog error', err);
        throw err;
    }
};

export const updateDog = async (id, dogData) => {
    try {
        const { data } = await axios.put(`${DOGS_URL}${id}/`, dogData);
        return data;
    } catch (err) {
        console.error('updateDog error', err);
        throw err;
    }
};

export const deleteDog = async (id) => {
    try {
        await axios.delete(`${DOGS_URL}${id}/`);
    } catch (err) {
        console.error('deleteDog error', err);
        throw err;
    }
};