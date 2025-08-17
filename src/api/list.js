import request from '@/utils/request';

export function claimList(pageIndex,pageSize,id,keys){
    return request({
        url:'/claim/list',
        method:'get',
        params:{
            pageIndex,pageSize,id,keys
        }
    })
}

export function listExcel(pageIndex,pageSize,id,keys){
    return request({
        url:'/claim/listExcel',
        method:'post',
        responseType: 'blob',
        params:{
            pageIndex,pageSize,id,keys
        }
    })
}
export function detail(orderId){
    return request({
        url:'/claim/detail',
        method:'get',
        params:{
            orderId
        }
    })
}
export function claimdelete(data){
    return request({
        url:'/claim/delete',
        method:'post',
        data
    })
}

export function claimFindReceipt(orderId){
    return request({
        url:'/claim/findReceipt',
        method:'get',
        params:{
            orderId
        }
    })
}

export function claimSubmitUpdate(data){
    return request({
        url:'/claim/submitUpdate',
        method:'post',
        data,
    })
}


export function updateClaimData(data){
    return request({
        url:'/claim/updateClaimData',
        method:'post',
        data
    })
}