<template>
	<view class="bottom-nav">
		<view class="bottom-nav__panel">
			<view
				v-for="item in items"
				:key="item.path"
				class="bottom-nav__item"
				:data-path="item.path"
				@click="goPage"
				hover-class="none"
			>
				<view :class="['bottom-nav__icon-wrap', current === item.path ? 'bottom-nav__icon-wrap--active' : '']">
					<image class="bottom-nav__icon" :src="current === item.path ? item.activeIcon : item.icon" mode="aspectFit"></image>
				</view>
				<text :class="['bottom-nav__label', current === item.path ? 'bottom-nav__label--active' : '']">{{ item.label }}</text>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		name: 'BottomNav',
		props: {
			current: {
				type: String,
				default: ''
			}
		},
		data() {
			return {
				items: [
					{
						label: '首页',
						path: '/pages/index/index',
						icon: '/static/tabbar/home.svg',
						activeIcon: '/static/tabbar/home-active.svg'
					},
					{
						label: '康复计划',
						path: '/pages/plan/index',
						icon: '/static/tabbar/plan.svg',
						activeIcon: '/static/tabbar/plan-active.svg'
					},
					{
						label: '安全指引',
						path: '/pages/risk/index',
						icon: '/static/tabbar/risk.svg',
						activeIcon: '/static/tabbar/risk-active.svg'
					},
					{
						label: '陪伴支持',
						path: '/pages/support/index',
						icon: '/static/tabbar/support.svg',
						activeIcon: '/static/tabbar/support-active.svg'
					},
					{
						label: '个人中心',
						path: '/pages/profile/index',
						icon: '/static/tabbar/profile.svg',
						activeIcon: '/static/tabbar/profile-active.svg'
					}
				]
			}
		},
		methods: {
			goPage(event) {
				const path = event.currentTarget.dataset.path
				if (!path || path === this.current) {
					return
				}
				uni.redirectTo({
					url: path
				})
			}
		}
	}
</script>

<style lang="scss">
	.bottom-nav {
		position: fixed;
		left: 0;
		right: 0;
		bottom: 0;
		z-index: 100;
		padding: 0 24rpx calc(env(safe-area-inset-bottom) + 16rpx);
		background: linear-gradient(180deg, rgba(255, 249, 252, 0) 0%, rgba(255, 249, 252, 0.88) 24%, #fff9fc 100%);
	}

	.bottom-nav__panel {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 12rpx 10rpx 10rpx;
		border: 1rpx solid rgba(244, 232, 236, 0.95);
		border-radius: 34rpx;
		background: rgba(255, 255, 255, 0.92);
		box-shadow: 0 20rpx 44rpx rgba(230, 164, 180, 0.14);
		backdrop-filter: blur(16rpx);
	}

	.bottom-nav__item {
		display: flex;
		flex: 1;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: 6rpx;
		min-height: 116rpx;
		padding: 8rpx 0 6rpx;
		text-decoration: none;
		box-sizing: border-box;
	}

	.bottom-nav__icon-wrap {
		display: flex;
		align-items: center;
		justify-content: center;
		width: 72rpx;
		height: 72rpx;
		border-radius: 24rpx;
		background: transparent;
		transition: all 0.2s ease;
		flex-shrink: 0;
	}

	.bottom-nav__icon-wrap--active {
		background: linear-gradient(135deg, rgba(246, 193, 216, 0.35), rgba(217, 251, 255, 0.54));
	}

	.bottom-nav__icon {
		width: 40rpx;
		height: 40rpx;
	}

	.bottom-nav__label {
		display: block;
		max-width: 100%;
		font-size: 18rpx;
		color: #a8949f;
		line-height: 1.15;
		text-align: center;
		white-space: normal;
	}

	.bottom-nav__label--active {
		color: #cf7896;
		font-weight: 700;
	}
</style>
