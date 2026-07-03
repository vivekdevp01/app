import axios from "axios";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
export const API = `${BACKEND_URL}/api`;

export const api = axios.create({
    baseURL: API,
    headers: { "Content-Type": "application/json" },
});

export const fetchBranches = () => api.get("/branches").then((r) => r.data);
export const fetchBranch = (slug) => api.get(`/branches/${slug}`).then((r) => r.data);
export const fetchGames = (params) => api.get("/games", { params }).then((r) => r.data);
export const fetchPackages = () => api.get("/packages").then((r) => r.data);
export const fetchOffers = (branch) => api.get("/offers", { params: branch ? { branch } : {} }).then((r) => r.data);
export const fetchUpcoming = () => api.get("/upcoming-stores").then((r) => r.data);
export const fetchTestimonials = () => api.get("/testimonials").then((r) => r.data);

export const createBooking = (data) => api.post("/bookings", data).then((r) => r.data);
export const createFranchise = (data) => api.post("/franchise-enquiries", data).then((r) => r.data);
export const createCareer = (data) => api.post("/careers", data).then((r) => r.data);
export const createContact = (data) => api.post("/contact", data).then((r) => r.data);
export const notifyMe = (data) => api.post("/notify-me", data).then((r) => r.data);
export const subscribeNewsletter = (data) => api.post("/newsletter", data).then((r) => r.data);
