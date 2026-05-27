<template>
	<view class="page-shell">
		<view class="hero-card">
			<view class="hero-card__title">家属协助</view>
			<view class="hero-card__desc">把家属可配合的事项拆成可勾选的日常任务，方便共同完成回纳前准备。</view>
		</view>

		<view class="section-block surface-card">
			<view class="section-head">
				<text class="section-head__title">家属今日可帮做什么</text>
			</view>
			<view class="list-rows">
				<view
					v-for="item in familyAssist"
					:key="item.title"
					class="list-row is-clickable"
					:data-title="item.title"
					@click="toggleAssist"
				>
					<view class="icon-badge">
						<image
							class="icon-badge__image"
							:src="item.done ? '/static/icons/check.svg' : '/static/icons/account.svg'"
							mode="aspectFit"
						></image>
					</view>
					<view class="list-row__main">
						<view class="list-row__desc" style="margin-top: 0;">{{ item.title }}</view>
					</view>
					<text class="badge">{{ item.done ? '已记录' : '待协助' }}</text>
				</view>
			</view>
		</view>

		<view class="section-block surface-card">
			<view class="section-head">
				<text class="section-head__title">协助提醒</text>
			</view>
			<view class="grid-two">
				<view class="mini-stat">
					<view class="mini-stat__label">已完成</view>
					<view class="mini-stat__value">{{ finishedCount }} 项</view>
				</view>
				<view class="mini-stat">
					<view class="mini-stat__label">待处理</view>
					<view class="mini-stat__value">{{ familyAssist.length - finishedCount }} 项</view>
				</view>
			</view>
			<view class="action-panel">
				<view class="action-panel__title">今日协助记录</view>
				<view class="action-panel__desc">完成勾选后可模拟保存今天的家属协助情况。</view>
				<view class="action-panel__footer">
					<view class="action-panel__status">当前已记录 {{ finishedCount }} 项家属协助内容</view>
					<view class="action-button" @click="saveAssist">保存协助记录</view>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	import { getDefaultPlan } from '@/common/plan-cache.js'
	import { CACHE_KEYS, readCache, writeCache } from '@/common/storage.js'

	export default {
		data() {
			const plan = getDefaultPlan()
			return {
				familyAssist: readCache(CACHE_KEYS.familyAssist, plan.familyAssist)
			}
		},
		computed: {
			finishedCount() {
				return this.familyAssist.filter((item) => item.done).length
			}
		},
		methods: {
			toggleAssist(event) {
				const title = event.currentTarget.dataset.title
				this.familyAssist = this.familyAssist.map((item) => {
					if (item.title === title) {
						return {
							...item,
							done: !item.done
						}
					}
					return item
				})
			},
			saveAssist() {
				writeCache(CACHE_KEYS.familyAssist, this.familyAssist)
				uni.showToast({
					title: '家属协助已保存',
					icon: 'none'
				})
			}
		}
	}
</script>

<style lang="scss">
</style>
