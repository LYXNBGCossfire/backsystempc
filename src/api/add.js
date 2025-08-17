import request from '@/utils/request';


export function claimInsert(data) {
    return request({
        url: '/claim/insert',
        method: 'post',
        data
    })
} 

export function authupload(data,orderId) {
    return request({
        url: `/auth/upload?orderId=${orderId}`,
        method: 'post',
        data,
        headers: { "Content-Type": "multipart/form-data" }
    })
}

export function insertSelected(data) {
    return request({
        url: '/claim/insertSelected',
        method: 'get',
    })
}


export function findInfoByUserId(data) {
    return request({
        url: `claim/findInfoByUserId?userId=${data}`,
        method: 'get',
    })
}
export function findInfoByUserIds(data) {
    return request({
        url: `claim/findInfoByUserIds?userId=${data}`,
        method: 'get',
    })
}

export function findInvoiceNumber(data) {
    return request({
        url: `/claim/findInvoiceNumber?invoiceNumber=${data}`,
        method: 'get',
    })
}


