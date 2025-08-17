import request from '@/utils/request';

export function dictList(pageIndex, pageSize, id, keys) {
    return request({
        url: '/system/dictList',
        method: 'get',
        params: {
            pageIndex, pageSize, id, keys
        }
    })
}
export function dictExcel(id,keys,pageIndex,pageSize,name,password){
    return request({
        url:'/system/dictExcel',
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

export function addSelectDict() {
    return request({
        url: '/system/addSelectDict',
        method: 'post',
    })
}

export function updateDict(data) {
    return request({
        url: '/system/updateDict',
        method: 'post',
        data
    })
}


export function addDict(data) {
    return request({
        url: '/system/addDict',
        method: 'post',
        data
    })
}

export function deleteDict(data) {
    return request({
        url: '/system/deleteDict',
        method: 'post',
        data
    })
}