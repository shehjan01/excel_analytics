import axios from 'axios';


const api = axios.create({
    baseURL : process.env.REACT_APP_API_BASE_URL || 'http://localhost:5000/api',
});

api.interceptors.request.use(
    (config)=>{
        const user = JSON.parse(localStorage.getItem('user'));
        const token = user ? user.token :null;

        if(token){
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error)=>{
        return Promise.reject(error);
    }
);

api.interceptors.response.use(
    (response)=>response,
    (error)=>{
        if(error.response && error.response.status===401){
            console.warn('unauthorized Request , potentially token expired. Logging out...');
            localStorage.removeItem('user');
        }
        return Promise.reject(error);
    }
);

export default api;