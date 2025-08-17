import request from "@/utils/request"

export function listNew() {
  return request({
    url: "/claim/listNew",
    method: "get",
  })
}

export function verifyTo(data) {
  return request({
    url: "/claim/verifyTo",
    method: "post",
    data,
  })
}
