module.exports = {
	configureWebpack: {
		devtool: false,
		performance: {
			maxEntrypointSize: 512000,
			maxAssetSize: 512000
		}
	},
	chainWebpack: (config) => {
		// 关闭 sourcemap
		config.devtool(false)

		// 移除预加载和预连接
		config.plugins.delete('prefetch')
		config.plugins.delete('preload')

		// 优化图片
		config.module
			.rule('images')
			.test(/\.(gif|png|jpe?g|svg)(\?.*)?$/)
			.use('url-loader')
			.loader('url-loader')
			.tap(options => Object.assign(options, { limit: 10240 }))

		// 压缩 JS
		config.optimization.minimize(true)

		// 分离 vendor
		config.optimization.splitChunks({
			chunks: 'all',
			cacheGroups: {
				vendor: {
					test: /[\\/]node_modules[\\/]/,
					name: 'vendors',
					priority: 10,
					reuseExistingChunk: true
				}
			}
		})
	}
}

