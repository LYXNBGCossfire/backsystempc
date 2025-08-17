import request from '@/utils/request';


export function uploadExcel(data,userName) {
    return request({
        url: `claim/uploadExcel?userName=${userName}`,
        method: 'post',
        data,
        headers: { "Content-Type": "multipart/form-data" }
    })
} 


export function uploadZip(data,userName) {
    return request({
        url: `claim/uploadZip?userName=${userName}`,
        method: 'post',
        data,
        headers: { "Content-Type": "multipart/form-data" }
    })
} 
