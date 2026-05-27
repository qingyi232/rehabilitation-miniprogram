<template>
	<view class="page-shell">
		<view class="hero-card hero-card--warm">
			<view class="hero-card__title">视频科普二维码专区</view>
			<view class="hero-card__desc">由三甲医院造口治疗师审核，仅作护理参考。</view>
			<view class="safe-note">{{ hub.notice }}</view>
		</view>

		<view class="section-block">
			<view class="chip-switcher">
				<view
					v-for="item in hub.groups"
					:key="item.key"
					:class="['chip-switcher__item', currentTab === item.key ? 'chip-switcher__item--active' : '']"
					:data-key="item.key"
					@click="changeTab"
				>
					{{ item.title }}
				</view>
			</view>
		</view>

		<view class="section-block">
			<view v-for="item in visibleGroups" :key="item.key" class="surface-card">
				<view class="section-head">
					<text class="section-head__title">{{ item.title }}</text>
				</view>
				<view class="video-card__desc">{{ item.desc }}</view>
				<view class="qrcode-grid" style="margin-top: 18rpx;">
					<view v-for="(video, index) in item.videos" :key="index" class="qrcode-card">
						<image
							:src="video.image"
							mode="aspectFill"
							class="qrcode-image"
							:data-url="video.url"
							:data-image="video.image"
							@click="handleQrcodeClick"
						></image>
						<view class="qrcode-title">{{ video.title || '' }}</view>
					</view>
				</view>
			</view>
		</view>

		<bottom-nav current="/pages/video/index"></bottom-nav>
	</view>
</template>

<script>
	import { demoData } from '@/common/demo-data.js'
	import { CACHE_KEYS, readCache, writeCache } from '@/common/storage.js'
	import BottomNav from '@/components/bottom-nav.vue'

	export default {
		components: {
			BottomNav
		},
		data() {
			const hub = demoData.videoHub
			return {
				hub,
				currentTab: readCache(CACHE_KEYS.videoHubTab, hub.groups[0].key)
			}
		},
		computed: {
			visibleGroups() {
				return this.hub.groups.filter((item) => item.key === this.currentTab)
			}
		},
		onLoad(options) {
			if (options && options.tab && this.hub.groups.some((item) => item.key === options.tab)) {
				this.currentTab = options.tab
				writeCache(CACHE_KEYS.videoHubTab, this.currentTab)
			}
		},
		methods: {
			changeTab(event) {
				const key = event.currentTarget.dataset.key
				if (!key) {
					return
				}
				this.currentTab = key
				writeCache(CACHE_KEYS.videoHubTab, key)
			},
			handleQrcodeClick(event) {
				const url = event.currentTarget.dataset.url
				const image = event.currentTarget.dataset.image

				console.log('点击二维码:', { url, image })

				// 如果有配置的URL，直接打开
				if (url) {
					// #ifdef MP-WEIXIN
					// 微信小程序：复制链接并提示
					uni.showModal({
						title: '打开视频',
						content: '即将复制链接到剪贴板，请在浏览器中粘贴打开',
						confirmText: '复制链接',
						cancelText: '取消',
						success: (res) => {
							if (res.confirm) {
								uni.setClipboardData({
									data: url,
									success: () => {
										uni.showToast({
											title: '链接已复制',
											icon: 'success'
										})
									}
								})
							}
						}
					})
					// #endif

					// #ifdef H5
					// Web环境：直接打开
					window.open(url, '_blank')
					// #endif

					// #ifdef APP-PLUS
					// App环境：用系统浏览器打开
					plus.runtime.openURL(url)
					// #endif
				} else {
					// 如果没有URL，预览图片
					uni.previewImage({
						urls: [image],
						current: image
					})
				}
			},
			decodeQrcodeFromImage(src) {
				console.log('开始识别二维码:', src)

				// Web环境下使用canvas识别二维码
				const canvas = document.createElement('canvas')
				const ctx = canvas.getContext('2d')
				const img = new Image()
				img.crossOrigin = 'Anonymous'

				img.onload = () => {
					console.log('图片加载成功，尺寸:', img.width, 'x', img.height)
					canvas.width = img.width
					canvas.height = img.height
					ctx.drawImage(img, 0, 0)

					try {
						const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height)
						console.log('获取图片数据成功')

						// 使用jsQR库识别
						if (window.jsQR) {
							console.log('jsQR库已加载，开始识别')
							const code = window.jsQR(imageData.data, imageData.width, imageData.height)
							if (code && code.data) {
								console.log('识别成功:', code.data)
								// 直接打开链接
								window.open(code.data, '_blank')
							} else {
								console.log('识别失败，未找到二维码')
								uni.showToast({
									title: '无法识别二维码',
									icon: 'none'
								})
							}
						} else {
							console.error('jsQR库未加载')
							uni.previewImage({
								urls: [src],
								current: src
							})
						}
					} catch (e) {
						console.error('识别二维码失败:', e)
						uni.showToast({
							title: '识别失败',
							icon: 'none'
						})
					}
				}

				img.onerror = (e) => {
					console.error('加载图片失败:', e)
					uni.showToast({
						title: '加载图片失败',
						icon: 'none'
					})
				}

				img.src = src
			}
		}
	}
</script>

<style lang="scss">
	.video-card__desc {
		margin-top: 12rpx;
		font-size: 22rpx;
		line-height: 1.66;
		color: #6e5964;
	}

	.qrcode-grid {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 16rpx;
	}

	.qrcode-card {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 12rpx;
		padding: 20rpx 12rpx;
		border-radius: 16rpx;
		background: rgba(255, 255, 255, 0.5);
	}

	.qrcode-image {
		width: 260rpx;
		height: 260rpx;
		border-radius: 12rpx;
		border: 1rpx solid rgba(230, 164, 180, 0.2);
	}

	.qrcode-title {
		font-size: 42rpx;
		color: #5b3f4c;
		text-align: center;
		font-weight: 700;
		line-height: 1.4;
		margin-top: 12rpx;
	}

	@media (max-width: 768px) {
		.qrcode-grid {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
	}
</style>
