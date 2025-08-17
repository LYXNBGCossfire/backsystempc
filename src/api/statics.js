import request from '@/utils/request';

export function staticsList(data) {
    return request({
        url: `/statis/list`,
        method: 'post',
        data
    })
}

export function staticSelect() {
    return request({
        url: `/statis/selected`,
        method: 'get',
    })
}
export function staticClaimList(data) {
    return request({
        url: `/statis/claimList`,
        method: 'post',
        data
    })
}

export function claimListExcel(data) {
    return request({
        url: `/statis/claimListExcel`,
        method: 'post',
        responseType: 'blob',
        data
    })
}