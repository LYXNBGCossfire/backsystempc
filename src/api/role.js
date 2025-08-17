import request from '@/utils/request';

export function roleList(pageIndex,pageSize,id,keys){
    return request({
        url:'/system/roleList',
        method:'get',
        params:{
            pageIndex,
            pageSize,
            id,
            keys
        }
    })
}


export function updateRole(data){
    return request({
        url:'/system/updateRole',
        method:'post',
        data,
    })
}

export function addRole(data){
    return request({
        url:'/system/addRole',
        method:'post',
        data,
    })
}

export function deleteRole(data){
    return request({
        url:'/system/deleteRole',
        method:'post',
        data,
    })
}