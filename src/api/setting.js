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

export function uploadPdf(data, type) {
  return request({
    url: `/auth/upload?type=${type}`,
    method: "post",
    data,
    headers: { "Content-Type": "multipart/form-data" },
  })
}

export function pdfImgs(fileType) {
  return request({
    url: "/vx/pdfImgs",
    method: "get",
    params: {
      fileType,
    },
  })
}
