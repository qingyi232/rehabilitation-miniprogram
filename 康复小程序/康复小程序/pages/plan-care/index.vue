<template>
	<view class="page-shell">
		<view class="hero-card">
			<view class="hero-card__title">{{ detail.title }}</view>
			<view class="hero-card__desc">{{ detail.intro }}</view>
		</view>

		<view class="section-block surface-card media-card">
			<view class="section-head">
				<text class="section-head__title">护理实景图</text>
			</view>
			<image class="media-thumb media-thumb--care" :src="detail.image" mode="aspectFill"></image>
		</view>

		<view class="section-block stack-list">
			<view v-for="item in detail.steps" :key="item.title" class="surface-card">
				<view class="section-head">
					<text class="section-head__title">{{ item.title }}</text>
				</view>
				<view class="list-row__desc" style="margin-top: 0;">{{ item.desc }}</view>
			</view>
		</view>

		<view class="section-block surface-card">
			<view class="section-head">
				<text class="section-head__title">操作小贴士</text>
			</view>
			<view class="list-rows">
				<view v-for="item in detail.extraTips" :key="item" class="list-row">
					<view class="icon-badge">
						<image class="icon-badge__image" src="/static/icons/check.svg" mode="aspectFit"></image>
					</view>
					<view class="list-row__main">
						<view class="list-row__desc" style="margin-top: 0;">{{ item }}</view>
					</view>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	import { demoData } from '@/common/demo-data.js'

	export default {
		data() {
			return {
				detail: demoData.plan.carePracticeDetail
			}
		}
	}
</script>

<style lang="scss">
	.media-thumb--care {
		height: 380rpx;
	}
</style>
