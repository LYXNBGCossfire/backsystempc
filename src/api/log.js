import request from '@/utils/request';

export function logList(pageIndex, pageSize, keys) {
    return request({
        url: `/system/logList`,
        method: 'get',
        params: {
            pageIndex, pageSize, keys
        }
    })
}