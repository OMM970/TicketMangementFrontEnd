import axios from "axios";

const API = axios.create({
    baseURL: "http://localhost:9090",
    headers: {
        "X-Internal-API-Key": "Z3Vuc3d1bmdwcmVzaWRlbnRzdHJhbmdlcmxhc3Rk"
    },
});
export default API;