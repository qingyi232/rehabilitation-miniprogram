<template>
	<view class="page-shell">
		<view class="profile-panel">
			<view class="section-head" style="margin-bottom: 10rpx;">
				<text class="section-head__title">{{ profile.name }}</text>
			</view>
			<view class="metric-card__desc">{{ profile.phase }}</view>
			<view class="metric-card__desc" style="margin-top: 8rpx;">{{ profile.hospital }}</view>
			<view style="margin-top: 20rpx;" class="progress-strip">
				<view class="progress-strip__bar" :style="{ width: profile.progress + '%' }"></view>
			</view>
			<view class="metric-card__desc">当前回纳准备进度 {{ profile.progress }}%</view>
		</view>

		<view class="section-block grid-three">
			<view
				v-for="item in profile.cards"
				:key="item.title"
				class="mini-stat is-clickable"
				:data-title="item.title"
				@click="showCard"
			>
				<view class="mini-stat__label">{{ item.title }}</view>
				<view class="mini-stat__value">{{ item.value }}</view>
			</view>
		</view>

		<view class="section-block surface-card">
			<view class="section-head">
				<text class="section-head__title">我的提醒</text>
			</view>
			<view class="list-rows">
				<view v-for="item in profile.reminders" :key="item" class="list-row">
					<view class="icon-badge">
						<image class="icon-badge__image" src="/static/icons/remind.svg" mode="aspectFit"></image>
					</view>
					<view class="list-row__main">
						<view class="list-row__desc" style="margin-top: 0;">{{ item }}</view>
					</view>
				</view>
			</view>
		</view>

		<view class="section-block soft-board">
			<view class="section-head">
				<text class="section-head__title">家属面板</text>
			</view>
			<view class="list-rows">
				<view v-for="item in profile.familyPanel" :key="item" class="list-row">
					<view class="icon-badge">
						<image class="icon-badge__image" src="/static/icons/account.svg" mode="aspectFit"></image>
					</view>
					<view class="list-row__main">
						<view class="list-row__desc" style="margin-top: 0;">{{ item }}</view>
					</view>
				</view>
			</view>
		</view>

		<view class="section-block surface-card media-card">
			<view class="section-head">
				<text class="section-head__title">{{ profile.media.title }}</text>
			</view>
			<image class="media-thumb" :src="profile.media.image" :mode="profile.media.mode || 'aspectFill'"></image>
		</view>

		<view class="section-block">
			<view class="section-head">
				<text class="section-head__title">常用入口</text>
			</view>
			<view class="stack-list">
				<view
					v-for="item in profile.resources"
					:key="item.title"
					class="resource-card resource-card--arrow is-clickable"
					:data-action="item.action"
					@click="showAction"
				>
					<view class="list-row__title">{{ item.title }}</view>
					<view class="list-row__desc">{{ item.desc }}</view>
					<view class="divider-line"></view>
					<view class="badge">{{ item.action }}</view>
				</view>
			</view>
		</view>

		<bottom-nav current="/pages/profile/index"></bottom-nav>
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
				profile: demoData.profile
			}
		},
		methods: {
			showCard(event) {
				const title = event.currentTarget.dataset.title
				uni.showToast({
					title: title,
					icon: 'none'
				})
			},
			showAction(event) {
				const text = event.currentTarget.dataset.action
				uni.showToast({
					title: text || '已打开',
					icon: 'none'
				})
			}
		}
	}
</script>

<style lang="scss">
</style>
