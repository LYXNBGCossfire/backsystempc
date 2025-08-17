import request from '@/utils/request';

export function agentSubmit(data){
    return request({
        url:'/statis/agentSumit',
        method:'post',
        data
    })
}

export function agentList(data){
    return request({
        url:'/statis/agentList',
        method:'post',
        data
    })
}

export function agentDoClaim(data){
    return request({
        url:'/statis/agentDoClaim',
        method:'post',
        data
    })
}