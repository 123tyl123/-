// postcss-px-to-viewport 插件配置
// 配置px转vw单位
module.exports = {
  plugins: {
    'postcss-px-to-viewport': {
      // 设备宽度375计算vw的值
      viewportWidth: 375,
    },
  },
}
