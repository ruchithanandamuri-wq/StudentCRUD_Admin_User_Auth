
import axios from "axios";

const API_URL = "http://localhost:5000/api";

const api = axios.create({
    baseURL: API_URL
});

// Automatically send login token
api.interceptors.request.use((config) => {
    const token = localStorage.getItem("studentCrudToken");

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
});

// Login
export const login = async (email, password) => {
    const response = await api.post("/auth/login", {
        email,
        password
    });
    return response.data;
};

// Student operations
export const getStudents = async () =>
    (await api.get("/students")).data;

export const addStudent = async (student) =>
    (await api.post("/students", student)).data;

export const updateStudent = async (id, student) =>
    (await api.put(`/students/${id}`, student)).data;

export const deleteStudent = async (id) =>
    (await api.delete(`/students/${id}`)).data;
