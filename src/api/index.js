import axios from "../utils/requests";
import path from "./path";

const api =  {
    // 成品详情地址
    getChengpin(){
        return axios.get(path.chengpin)
    }
}

export default api;