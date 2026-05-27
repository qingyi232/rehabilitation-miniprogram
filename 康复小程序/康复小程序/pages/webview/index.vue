<template>
	<view class="webview-container">
		<view class="webview-header">
			<view class="webview-back" @click="goBack">
				<text>← 返回</text>
			</view>
			<view class="webview-title">{{ pageTitle }}</view>
			<view class="webview-close" @click="closeWebview">
				<text>关闭</text>
			</view>
		</view>
		<web-view :src="webviewUrl" class="webview-content"></web-view>
	</view>
</template>

<script>
export default {
	data() {
		return {
			webviewUrl: '',
			pageTitle: '视频内容'
		}
	},
	onLoad(options) {
		if (options.url) {
			this.webviewUrl = decodeURIComponent(options.url)
			// 从URL中提取标题
			try {
				const urlObj = new URL(this.webviewUrl)
				this.pageTitle = urlObj.hostname || '视频内容'
			} catch (e) {
				this.pageTitle = '视频内容'
			}
		}
	},
	methods: {
		goBack() {
			uni.navigateBack({
				delta: 1
			})
		},
		closeWebview() {
			uni.navigateTo({
				url: '/pages/video/index'
			})
		}
	}
}
</script>

<style lang="scss">
.webview-container {
	display: flex;
	flex-direction: column;
	height: 100vh;
	background: #fff;
}

.webview-header {
	display: flex;
	align-items: center;
	justify-content: space-between;
	padding: 16rpx 24rpx;
	background: linear-gradient(135deg, #e6a4b4, #d9fbff);
	color: #fff;
	font-size: 28rpx;
	font-weight: 600;
	box-shadow: 0 4rpx 12rpx rgba(230, 164, 180, 0.2);
}

.webview-back,
.webview-close {
	padding: 8rpx 16rpx;
	border-radius: 8rpx;
	background: rgba(255, 255, 255, 0.2);
	cursor: pointer;
	font-size: 24rpx;
}

.webview-back:active,
.webview-close:active {
	background: rgba(255, 255, 255, 0.4);
}

.webview-title {
	flex: 1;
	text-align: center;
	font-size: 28rpx;
	white-space: nowrap;
	overflow: hidden;
	text-overflow: ellipsis;
}

.webview-content {
	flex: 1;
	width: 100%;
}
</style>

