import axios from 'axios';

export const axiosInstance = axios.create({
    baseURL: 'https://portfolioserve.onrender.com/auth',
    withCredentials: false
})