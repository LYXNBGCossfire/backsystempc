import request from '@/utils/request';

export function login(name,password){
    return request({
        url:`/auth/login?name=${name}&password=${password}`,
        method:'get',
    })
}