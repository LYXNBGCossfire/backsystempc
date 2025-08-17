import request from "@/utils/request"

export function appImgs() {
  return request({
    url: "/vx/appImgs",
    method: "get",
  })
}

export function delAppImg(data) {
  return request({
    url: "/vx/delAppImg",
    method: "post",
    data,
  })
}
