import axios from 'axios';
import querystring from 'querystring';


// 请求数据状态码的检测（请求失败时的报错状态码）,给下面引用
const errorHandle = (status, info) => {
    switch(status){
        case 400:
            console.log("语义有误");
            break;
        case 401:
            console.log("服务器认证失败");
            break;
        case 403:
            console.log("服务器拒绝访问");
            break;
        case 404:
            console.log("地址错误");
            break;
        case 500:
            console.log("服务器遇到意外");
            break;
        case 502:
            console.log("服务器无响应");
            break;
        default:
            console.log(info);
            break;
    }
}


const instance = axios.create({
    // 网络请求的公共配置
    timeout:10000
})


// 拦截器
// 请求拦截器，发请求之前的处理
instance.interceptors.request.use(
    // 请求数据成功
    config => {
        if(config.method === "post"){
            config.data = querystring.stringify(config.data)
        }
        return config;
    },
    // 请求发送数据失败
    error => {
        return Promise.reject(error)
    }
)

// 响应拦截器，接收返回数据前的处理
instance.interceptors.response.use(
    // 获取数据成功
    response => {
        return response.status === 200 ? Promise.resolve(response) : Promise.reject(response)
    },
    // 获取数据失败
    error => {
        const { response } = error;
        if(response) {
            errorHandle(response.status, response.info)
        }else{
            console.log("网络连接失败，服务器无响应")
        }
        return Promise.reject(error) // 必须返回reject，否则组件拿不到错误
    }
)


export default instance;