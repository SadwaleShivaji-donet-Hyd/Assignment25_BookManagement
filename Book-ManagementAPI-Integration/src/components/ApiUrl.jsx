import axios from "axios";

const instance = axios.create({
    baseURL:"http://localhost:5260",
})
export default instance;