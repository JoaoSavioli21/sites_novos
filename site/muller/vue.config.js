const { defineConfig } = require('@vue/cli-service')
module.exports = defineConfig({
  transpileDependencies: true,
  publicPath: '/'
  // publicPath: '/restrito/ApiceRestrito',  // Caminho público que corresponde ao caminho no servidor
})
