<template>
	<view class="page-shell">
		<view class="hero-card">
			<view class="hero-card__title">{{ detail.title }}</view>
			<view class="hero-card__desc">{{ detail.intro }}</view>
		</view>

		<view class="section-block surface-card media-card">
			<view class="section-head">
				<text class="section-head__title">训练前场景说明</text>
			</view>
			<image class="media-thumb media-thumb--portrait" :src="detail.image" mode="widthFix"></image>
		</view>

		<view class="section-block stack-list">
			<view v-for="section in detail.sections" :key="section.title" class="surface-card">
				<view class="section-head">
					<text class="section-head__title">{{ section.title }}</text>
				</view>
				<view class="list-rows">
					<view v-for="item in section.items" :key="item" class="list-row">
						<view class="icon-badge">
							<image class="icon-badge__image" src="/static/icons/task.svg" mode="aspectFit"></image>
						</view>
						<view class="list-row__main">
							<view class="list-row__desc" style="margin-top: 0;">{{ item }}</view>
						</view>
					</view>
				</view>
			</view>
		</view>

		<view class="section-block surface-card">
			<view class="section-head">
				<text class="section-head__title">训练异常预警</text>
			</view>
			<view class="list-rows">
				<view v-for="item in detail.warningExamples" :key="item" class="list-row">
					<view class="icon-badge">
						<image class="icon-badge__image" src="/static/icons/prompt.svg" mode="aspectFit"></image>
					</view>
					<view class="list-row__main">
						<view class="list-row__desc" style="margin-top: 0;">{{ item }}</view>
					</view>
				</view>
			</view>
		</view>

		<view class="section-block surface-card">
			<view class="section-head">
				<text class="section-head__title">适用性确认</text>
			</view>
			<view class="chip-switcher">
				<view
					v-for="item in detail.suitabilityOptions"
					:key="item"
					:class="['chip-switcher__item', suitability.includes(item) ? 'chip-switcher__item--active' : '']"
					:data-group="'suitability'"
					:data-value="item"
					@click="toggleOption"
				>
					{{ item }}
				</view>
			</view>

			<view class="section-head" style="margin-top: 24rpx;">
				<text class="section-head__title">耐受观察</text>
			</view>
			<view class="chip-switcher">
				<view
					v-for="item in detail.toleranceOptions"
					:key="item"
					:class="['chip-switcher__item', tolerance.includes(item) ? 'chip-switcher__item--active' : '']"
					:data-group="'tolerance'"
					:data-value="item"
					@click="toggleOption"
				>
					{{ item }}
				</view>
			</view>

			<view class="action-panel">
				<view class="action-panel__title">本次训练评估</view>
				<view class="action-panel__desc">选择已确认的适用条件和当前耐受表现后，可模拟保存远端喂养训练记录。</view>
				<view class="action-panel__footer">
					<view class="action-panel__status">适用 {{ suitability.length }} 项，耐受 {{ tolerance.length }} 项</view>
					<view class="action-button" @click="saveState">保存训练评估</view>
				</view>
			</view>
		</view>

		<view class="section-block alert-card">
			<view class="alert-card__title">护理提醒</view>
			<view class="alert-card__desc">{{ detail.reminder }}</view>
		</view>
	</view>
</template>

<script>
	import { demoData } from '@/common/demo-data.js'
	import { CACHE_KEYS, readCache, writeCache } from '@/common/storage.js'

	export default {
		data() {
			const detail = demoData.plan.feedingDetail
			const cached = readCache(CACHE_KEYS.feedingState, {
				suitability: [],
				tolerance: []
			})
			return {
				detail,
				suitability: cached.suitability,
				tolerance: cached.tolerance
			}
		},
		methods: {
			toggleOption(event) {
				const { group, value } = event.currentTarget.dataset
				if (!group || !value) {
					return
				}
				const current = this[group]
				if (current.includes(value)) {
					this[group] = current.filter((item) => item !== value)
					return
				}
				this[group] = [...current, value]
			},
			saveState() {
				writeCache(CACHE_KEYS.feedingState, {
					suitability: this.suitability,
					tolerance: this.tolerance
				})
				uni.showToast({
					title: '训练评估已保存',
					icon: 'none'
				})
			}
		}
	}
</script>

<style lang="scss">
</style>
