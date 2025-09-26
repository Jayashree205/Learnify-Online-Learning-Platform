// src/api.js
import axios from "axios";

const API = axios.create({ baseURL: "http://localhost:5000/api" });

// Attach token for protected routes
API.interceptors.request.use((req) => {
  const token = localStorage.getItem("learnify_token");
  if (token) req.headers.Authorization = `Bearer ${token}`;
  return req;
});

// ================== AUTH ==================
export const signup = (data) => API.post("/auth/signup", data);
export const login = (data) => API.post("/auth/login", data);
export const setAuthToken = (token) => {
  if (token) localStorage.setItem("learnify_token", token);
  else localStorage.removeItem("learnify_token");
};

// ================== COURSES ==================
export const createCourse = (data) => API.post("/courses", data);
export const getCourses = () => API.get("/courses");
export const fetchCourses = () => getCourses();
export const getCourse = (id) => API.get(`/courses/${id}`);
export const updateCourse = (id, data) => API.put(`/courses/${id}`, data);
export const deleteCourse = (id) => API.delete(`/courses/${id}`);

// ================== PROGRESS ==================
export const getProgress = (courseId) => API.get(`/progress/${courseId}`);
export const updateProgress = (courseId, lessons) =>
  API.post(`/progress/${courseId}`, { progress: lessons });

// ================== QUIZ ==================
export const getQuiz = (courseId) => API.get(`/quiz/${courseId}`);
export const submitQuiz = (courseId, score, total) =>
  API.post(`/quiz/${courseId}/submit`, { score, total });

// ================== FEEDBACK ==================
export const submitFeedback = (courseId, rating, comment) =>
  API.post(`/progress/${courseId}/feedback`, { rating, comment });

// ================== CERTIFICATE ==================
export const issueCertificate = (courseId) =>
  API.post(`/progress/${courseId}/certificate`);
