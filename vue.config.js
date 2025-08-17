// const BundleAnalyzerPlugin = require('webpack-bundle-analyzer').BundleAnalyzerPlugin

module.exports = {
  publicPath: "/",
  devServer: {
    host: "localhost",
    port: 8080,
    open: true,
    hotOnly: true,
    proxy: {
      "/serve": {
        target: "http://121.43.149.30:18081/mucr",
        // target: "http://124.220.26.97:18081/mucr",
        pathRewrite: {
          "^/serve": "",
        },
        changeOrigin: true,
      },
    },
  },
  // configureWebpack:{

  //     plugins:[
  //         new BundleAnalyzerPlugin()
  //     ]
  // }
}

//192.168.43.215  192.168.33.205
//124.220.26.97
