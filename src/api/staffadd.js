import request from '@/utils/request';

export function insert(data){
    return request({
        url:'/user/insert',
        method:'post',
        data
    })
}


export function selected(dictId){
    return request({
        url:`/user/selected?dictId=${dictId}`,
        method:'get',
    })
}