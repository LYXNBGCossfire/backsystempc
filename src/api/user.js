import request from '@/utils/request';

export function Test(){
    return request({
        url:`test`,
        method:'get',
    })
}
export function userList(pageIndex,pageSize,id,keys){
    return request({
        url:`/system/userList?pageIndex=${pageIndex}&pageSize=${pageSize}&id=${id}&keys=${keys}`,
        method:'get',
    })
}
export function addUser(data){
    return request({
        url:'/system/addUser',
        method:'post',
        data
    })
}

export function deleteUser(data){
    return request({
        url:'/system/deleteUser',
        method:'post',
        data
    })
}

export function userExcel(id,keys,pageIndex,pageSize,name,password){
    return request({
        url:'/system/userExcel',
        method:'post',
        responseType: 'blob',
        params:{
            id, 
            keys,
            pageIndex,
            pageSize,
            name,
            password,
        }
    })
}


export function addSelected(pageIndex,pageSize,id,keys){
    return request({
        url:'/system/addSelected',
        method:'get',
    })
}




export function updateUser(data){
    return request({
        url:'/system/updateUser',
        method:'post',
        data
    })
}

export function authupdate(data){
    return request({
        url:'/auth/update',
        method:'post',
        data
    })
}
