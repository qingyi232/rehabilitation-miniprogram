<template>
	<view class="page-shell">
		<view class="hero-card">
			<view class="hero-card__title">记录排便</view>
			<view class="hero-card__desc">按天查看和编辑排便记录，保存后同步更新康复图表。</view>
		</view>

		<view class="section-block surface-card">
			<view class="section-head">
				<text class="section-head__title">每日记录</text>
			</view>
			<view class="record-days">
				<view
					v-for="item in bowelHistory"
					:key="item.day"
					:class="['record-day-card', selectedBowelDay === item.day ? 'record-day-card--active' : '']"
					:data-day="item.day"
					@click="selectBowelDay"
				>
					<view class="record-day-card__top">
						<view class="record-day-card__day">{{ item.day }}</view>
						<view class="badge">{{ item.frequency }}</view>
					</view>
					<view class="record-day-card__meta">{{ item.texture }} / {{ item.discomfort }}</view>
				</view>
			</view>
		</view>

		<view class="section-block surface-card">
			<view class="section-head">
				<text class="section-head__title">{{ selectedBowelDay }} · 记录摘要</text>
			</view>
			<view class="grid-two">
				<view v-for="item in currentBowelRecord" :key="item.label" class="mini-stat">
					<view class="mini-stat__label">{{ item.label }}</view>
					<view class="mini-stat__value">{{ item.value }}</view>
				</view>
			</view>
			<view class="record-panel">
				<view class="record-panel__group">
					<view class="record-panel__title">排便次数</view>
					<view class="chip-switcher">
						<view
							v-for="item in plan.bowelForm.frequencyOptions"
							:key="item"
							:class="['chip-switcher__item', bowelDraft.frequency === item ? 'chip-switcher__item--active' : '']"
							data-field="frequency"
							:data-value="item"
							@click="selectBowelOption"
						>
							{{ item }}
						</view>
					</view>
				</view>
				<view class="record-panel__group">
					<view class="record-panel__title">性状记录</view>
					<view class="chip-switcher">
						<view
							v-for="item in plan.bowelForm.textureOptions"
							:key="item"
							:class="['chip-switcher__item', bowelDraft.texture === item ? 'chip-switcher__item--active' : '']"
							data-field="texture"
							:data-value="item"
							@click="selectBowelOption"
						>
							{{ item }}
						</view>
					</view>
				</view>
				<view class="record-panel__group">
					<view class="record-panel__title">不适感受</view>
					<view class="chip-switcher">
						<view
							v-for="item in plan.bowelForm.discomfortOptions"
							:key="item"
							:class="['chip-switcher__item', bowelDraft.discomfort === item ? 'chip-switcher__item--active' : '']"
							data-field="discomfort"
							:data-value="item"
							@click="selectBowelOption"
						>
							{{ item }}
						</view>
					</view>
				</view>
				<view class="record-panel__footer">
					<view class="record-panel__hint">{{ selectedBowelDay }}：{{ bowelDraft.frequency }} / {{ bowelDraft.texture }} / {{ bowelDraft.discomfort }}</view>
					<view class="record-panel__button" @click="saveRecord">保存当日记录</view>
				</view>
			</view>
		</view>

		<view class="section-block surface-card chart-card">
			<view class="section-head">
				<text class="section-head__title">康复曲线</text>
			</view>
			<view class="chart-grid">
				<view v-for="point in chartData" :key="point.label" class="chart-bar">
					<view class="chart-bar__fill" :style="{ height: point.value * 2 + 'rpx' }"></view>
					<text class="chart-bar__label">{{ point.label }}</text>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	import { getCachedBowelHistory, getCachedPlanView, getDefaultPlan, getRecoveryScore, saveBowelHistory, savePlanView } from '@/common/plan-cache.js'

	export default {
		data() {
			const plan = getDefaultPlan()
			const bowelHistory = getCachedBowelHistory()
			const planView = getCachedPlanView()
			const selectedBowelDay = planView.selectedBowelDay || bowelHistory[bowelHistory.length - 1].day
			const selectedRecord = bowelHistory.find((item) => item.day === selectedBowelDay) || bowelHistory[0]

			return {
				plan,
				bowelHistory,
				selectedBowelDay,
				bowelDraft: {
					frequency: selectedRecord.frequency,
					texture: selectedRecord.texture,
					discomfort: selectedRecord.discomfort
				}
			}
		},
		computed: {
			currentBowelRecord() {
				return [
					{ label: '记录日期', value: this.selectedBowelDay },
					{ label: '排便次数', value: this.bowelDraft.frequency },
					{ label: '性状记录', value: this.bowelDraft.texture },
					{ label: '腹胀不适', value: this.bowelDraft.discomfort }
				]
			},
			chartData() {
				return this.bowelHistory.map((item) => ({
					label: item.day,
					value: item.score
				}))
			}
		},
		methods: {
			selectBowelDay(event) {
				const day = event.currentTarget.dataset.day
				const record = this.bowelHistory.find((item) => item.day === day)
				if (!record) {
					return
				}
				this.selectedBowelDay = day
				this.bowelDraft = {
					frequency: record.frequency,
					texture: record.texture,
					discomfort: record.discomfort
				}
				this.persistViewState()
			},
			selectBowelOption(event) {
				const { field, value } = event.currentTarget.dataset
				if (field && value) {
					this.bowelDraft = {
						...this.bowelDraft,
						[field]: value
					}
				}
			},
			saveRecord() {
				const score = getRecoveryScore(this.bowelDraft)
				this.bowelHistory = this.bowelHistory.map((item) => {
					if (item.day === this.selectedBowelDay) {
						return {
							...item,
							frequency: this.bowelDraft.frequency,
							texture: this.bowelDraft.texture,
							discomfort: this.bowelDraft.discomfort,
							score
						}
					}
					return item
				})
				saveBowelHistory(this.bowelHistory)
				this.persistViewState()
				uni.showToast({
					title: '已保存今日记录',
					icon: 'none'
				})
			},
			persistViewState() {
				const currentView = getCachedPlanView()
				savePlanView({
					...currentView,
					selectedBowelDay: this.selectedBowelDay,
					flowTab: '记录排便'
				})
			}
		}
	}
</script>

<style lang="scss">
</style>
