import request from '@/utils/request';

export function list(pageIndex, pageSize, id, keys) {
    return request({
        url: '/user/list',
        method: 'get',
        params: {
            pageIndex,
            pageSize,
            id,
            keys
        }
    })
}
export function update(data) {
    return request({
        url: '/user/update',
        method: 'post',
        data,
    })
}


export function del(data) {
    return request({
        url: '/user/delete',
        method: 'post',
        data,
    })
}

export function userExcel(pageIndex, pageSize, keys, id, name, password) {
    return request({
        url: '/user/excel',
        method: 'post',
        responseType: 'blob',
        params: {
            pageIndex, pageSize, keys, id, name, password
        }
    })
}