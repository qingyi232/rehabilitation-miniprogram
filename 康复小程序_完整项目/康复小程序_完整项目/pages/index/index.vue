<template>
	<view class="page-shell">
		<view class="hero-card home-hero">
			<image class="home-hero__image" :src="home.heroImage" mode="aspectFill"></image>
			<view class="home-hero__shade"></view>
			<view class="home-hero__brand">
				<image class="home-hero__logo" :src="home.heroLogo" mode="aspectFit"></image>
			</view>
			<view class="home-hero__eyebrow">{{ home.countdown.label }}</view>
			<view class="hero-card__title home-hero__title">{{ home.heroTitle }}</view>
			<view class="home-hero__body">
				<view class="home-hero__number">{{ home.countdown.days }}</view>
				<view class="home-hero__unit">天</view>
			</view>
			<view class="home-hero__progress-text">{{ home.countdown.progressNote }}</view>
			<view class="progress-strip home-hero__progress">
				<view class="progress-strip__bar" :style="{ width: home.countdown.progress + '%' }"></view>
			</view>
		</view>

		<view class="section-block home-status-grid">
			<view v-for="item in home.quickStats" :key="item.label" class="surface-card home-status-card">
				<view class="mini-stat__label">{{ item.label }}</view>
				<view class="home-status-card__value">{{ item.value }}</view>
			</view>
		</view>

		<view class="section-block">
			<view class="home-shortcut-grid">
				<navigator
					v-for="item in home.quickLinks"
					:key="item.title"
					:url="item.path"
					class="home-shortcut-app is-clickable"
					hover-class="none"
				>
					<image class="home-shortcut-app__icon" :src="item.icon" mode="aspectFit"></image>
					<view class="home-shortcut-app__title">{{ item.title }}</view>
				</navigator>
			</view>
		</view>

		<view class="section-block">
			<view class="stack-list">
				<navigator
					:url="home.mainEntrances[0].path"
					class="feature-card feature-card--arrow is-clickable home-primary-entry"
					open-type="navigate"
					hover-class="none"
				>
					<view class="home-entry__eyebrow">{{ home.mainEntrances[0].label }}</view>
					<view class="feature-card__title">{{ home.mainEntrances[0].title }}</view>
					<view class="metric-card__desc">{{ home.mainEntrances[0].desc }}</view>
				</navigator>
			</view>
		</view>

		<view class="section-block">
			<view class="stack-list">
				<navigator
					:url="home.mainEntrances[1].path"
					class="feature-card feature-card--arrow is-clickable"
					open-type="navigate"
					hover-class="none"
				>
					<view class="home-entry__eyebrow">{{ home.mainEntrances[1].label }}</view>
					<view class="feature-card__title">{{ home.mainEntrances[1].title }}</view>
					<view class="metric-card__desc">{{ home.mainEntrances[1].desc }}</view>
				</navigator>
			</view>
		</view>

		<view class="section-block">
			<navigator
				:url="home.mainEntrances[2].path"
				class="feature-card feature-card--arrow is-clickable"
				open-type="navigate"
				hover-class="none"
			>
				<view class="home-entry__eyebrow">{{ home.mainEntrances[2].label }}</view>
				<view class="feature-card__title">{{ home.mainEntrances[2].title }}</view>
				<view class="metric-card__desc">{{ home.mainEntrances[2].desc }}</view>
			</navigator>
		</view>

		<view class="section-block tip-swiper-wrap">
			<view class="tip-swiper-header">
				<text class="section-head__title">今日小提示</text>
				<text class="tip-swiper-indicator">{{ tipCurrent + 1 }}/{{ home.familyTips.length }}</text>
			</view>
			<swiper class="tip-swiper" :autoplay="true" :interval="4000" :circular="true" @change="onTipChange">
				<swiper-item v-for="(item, index) in home.familyTips" :key="index">
					<view class="tip-swiper-card">
						<view class="tip-swiper-dot"></view>
						<text class="tip-swiper-text">{{ item }}</text>
					</view>
				</swiper-item>
			</swiper>
		</view>

		<view class="section-block alert-card">
			<view class="alert-card__title">必须及时就医的情况</view>
			<view class="alert-card__desc">{{ home.urgentBoundary }}</view>
		</view>

		<bottom-nav current="/pages/index/index"></bottom-nav>
	</view>
</template>

<script>
	import { demoData } from '@/common/demo-data.js'
	import BottomNav from '@/components/bottom-nav.vue'

	export default {
		components: {
			BottomNav
		},
		data() {
			return {
				home: demoData.home,
				tipCurrent: 0
			}
		},
		methods: {
			onTipChange(e) {
				this.tipCurrent = e.detail.current
			}
		}
	}
</script>

<style lang="scss">
	.home-hero {
		position: relative;
		isolation: isolate;
		padding-top: 28rpx;
	}

	.home-hero__image,
	.home-hero__shade {
		position: absolute;
		inset: 0;
		border-radius: inherit;
	}

	.home-hero__image {
		opacity: 0.2;
	}

	.home-hero__shade {
		background: linear-gradient(135deg, rgba(255, 247, 250, 0.4), rgba(255, 255, 255, 0.22));
	}

	.home-hero__brand,
	.home-hero__eyebrow,
	.home-hero__title,
	.home-hero__body,
	.home-hero__progress-text,
	.home-hero__progress {
		position: relative;
		z-index: 1;
	}

	.home-hero__brand {
		position: absolute;
		top: 24rpx;
		right: 24rpx;
		display: flex;
		align-items: center;
		justify-content: center;
		width: 68rpx;
		height: 68rpx;
		border-radius: 22rpx;
		background: rgba(255, 255, 255, 0.56);
		border: 1rpx solid rgba(255, 255, 255, 0.72);
		box-shadow: 0 10rpx 24rpx rgba(230, 164, 180, 0.1);
	}

	.home-hero__logo {
		width: 38rpx;
		height: 38rpx;
		opacity: 0.82;
	}

	.home-hero__eyebrow {
		font-size: 24rpx;
		font-weight: 600;
		color: #886775;
	}

	.home-hero__title {
		max-width: calc(100% - 92rpx);
		font-size: 38rpx;
		line-height: 1.2;
		white-space: nowrap;
	}

	.home-hero__body {
		display: flex;
		align-items: flex-end;
		gap: 10rpx;
		margin-top: 16rpx;
	}

	.home-hero__number {
		font-size: 92rpx;
		line-height: 0.95;
		font-weight: 800;
		color: #c96589;
	}

	.home-hero__unit {
		padding-bottom: 10rpx;
		font-size: 28rpx;
		font-weight: 700;
		color: #5f4551;
	}

	.home-hero__progress-text {
		margin-top: 18rpx;
		font-size: 20rpx;
		color: #735964;
	}

	.home-hero__progress {
		margin-top: 12rpx;
	}

	.home-status-grid {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 16rpx;
	}

	.home-status-card {
		padding: 20rpx;
	}

	.home-status-card__value {
		margin-top: 10rpx;
		font-size: 34rpx;
		font-weight: 700;
		color: #5b3f4c;
	}

	.home-shortcut-grid {
		display: grid;
		grid-template-columns: repeat(4, minmax(0, 1fr));
		gap: 10rpx;
	}

	.home-shortcut-app {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		min-height: 154rpx;
		padding: 12rpx 6rpx;
		text-align: center;
	}

	.home-shortcut-app__icon {
		width: 74rpx;
		height: 74rpx;
	}

	.home-shortcut-app__title {
		margin-top: 12rpx;
		font-size: 24rpx;
		font-weight: 700;
		line-height: 1.35;
		color: #583f4d;
		white-space: nowrap;
	}

	.home-primary-entry {
		background: linear-gradient(180deg, #ffffff 0%, #fffafc 100%);
	}

	.home-entry__eyebrow {
		display: block;
		margin: 0;
		padding: 0;
		font-size: 20rpx;
		line-height: 1.4;
		font-weight: 600;
		color: #e27ea0;
	}

	.tip-swiper-wrap {
		background: rgba(255, 255, 255, 0.92);
		border-radius: 20rpx;
		padding: 24rpx;
		border: 1rpx solid rgba(236, 215, 226, 0.6);
	}

	.tip-swiper-header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-bottom: 16rpx;
	}

	.tip-swiper-indicator {
		font-size: 22rpx;
		color: #b8899c;
		font-weight: 600;
	}

	.tip-swiper {
		height: 120rpx;
	}

	.tip-swiper-card {
		display: flex;
		align-items: flex-start;
		gap: 16rpx;
		padding: 16rpx 8rpx;
	}

	.tip-swiper-dot {
		width: 16rpx;
		height: 16rpx;
		border-radius: 50%;
		background: #e27ea0;
		flex-shrink: 0;
		margin-top: 8rpx;
	}

	.tip-swiper-text {
		font-size: 28rpx;
		color: #5b3f4c;
		line-height: 1.6;
	}

</style>
