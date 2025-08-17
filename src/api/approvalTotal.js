import request from '@/utils/request';


export function shenheList(data) {
    return request({
        url: 'statis/shenheList',
        method: 'post',
        data
    })
} 