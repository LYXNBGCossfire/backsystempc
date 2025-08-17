import axios from 'axios'
import { MessageBox, Message } from 'element-ui'
import store from '@/store'
// import { getToken } from '@/utils/auth'处理token的暂时不用

// create an axios instance
const service = axios.create({
    baseURL: process.env.VUE_APP_BASE_API, // url = base url + request url
    // baseURL:'http://127.0.0.1:18081/mucr',
    // withCredentials: true, // send cookies when cross-domain requests
    timeout: 120000 // request timeout  请求超时直接报错
})
// console.log(process.env,'qimhq')
// request interceptor 请求拦截 固定写法
service.interceptors.request.use(
    config => {
        if (config.url == "/auth/upload") {
            config.headers = { "Content-Type": "multipart/form-data" }
        }
        // do something before request is sent
        // console.log(config);
        // config.headers.authorization = localStorage.token;
        return config//将拦截的请求在发出去
    },
    error => {
        // do something with request error
        console.log(error) // for debug
        return Promise.reject(error)  //拦截错误
    }
)

// response interceptor  响应拦截
service.interceptors.response.use(
    (response) => {
        return response
    }, (err) => {
        const { response } = err
        // if (response.status !== 200) {
        //     Message.error(response.data.message)
        // }
        return Promise.reject(err)
    }
)

export default service
