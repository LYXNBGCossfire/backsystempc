import request from '@/utils/request';


export function claimVerifyList(pageIndex,pageSize,id,keys) {
    return request({
        url: '/claim/verifyList',
        method: 'get',
        params:{
            pageIndex,pageSize,id,keys
        }
    })
} 

export function claimDetail(orderId) {
    return request({
        url: '/claim/detail',
        method: 'get',
        params:{
            orderId
        }
    })
} 


export function claimVerifyTo(data) {
    return request({
        url: '/claim/verifyTo',
        method: 'post',
        data
    })
} 



