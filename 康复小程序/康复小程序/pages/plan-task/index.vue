<template>
	<view class="page-shell">
		<view class="hero-card">
			<view class="hero-card__title">今日任务</view>
			<view class="hero-card__desc">查看当前阶段训练任务，完成勾选打卡并更新今日进度。</view>
		</view>

		<view class="section-block">
			<view class="chip-switcher">
				<view
					v-for="stage in plan.stages"
					:key="stage.key"
					:class="['chip-switcher__item', currentStage === stage.key ? 'chip-switcher__item--active' : '']"
					:data-stage="stage.key"
					@click="changeStage"
				>
					{{ stage.label }}
				</view>
			</view>
		</view>

		<view class="section-block surface-card">
			<view class="section-head">
				<text class="section-head__title">{{ activeStage.label }} · 今日任务</text>
				<view class="action-button action-button--compact" @click="saveTasks">保存</view>
			</view>
			<view class="metric-card__desc">勾选后可持续查看当前阶段任务完成情况。</view>
			<view class="progress-strip" style="margin-top: 16rpx;">
				<view class="progress-strip__bar" :style="{ width: activeStage.progress + '%' }"></view>
			</view>
			<view class="timeline" style="margin-top: 24rpx;">
				<view
					v-for="task in activeStage.tasks"
					:key="task.title"
					class="list-row is-clickable"
					:data-task="task.title"
					@click="toggleTaskByTitle"
				>
					<view :class="['task-check', task.done ? 'task-check--active' : '']"></view>
					<view class="list-row__main">
						<view class="list-row__title">{{ task.title }}</view>
						<view class="list-row__desc">{{ task.desc }}</view>
					</view>
				</view>
			</view>
		</view>

		<view class="section-block">
			<view class="section-head">
				<text class="section-head__title">恢复观察要点</text>
				<view class="tts-btn" @click="speakMilestones">🔊 播报</view>
			</view>
			<view class="list-rows">
				<view v-for="(item, idx) in plan.milestones" :key="item" class="list-row">
					<view class="icon-badge">
						<image class="icon-badge__image" src="/static/icons/inspection.svg" mode="aspectFit"></image>
					</view>
					<view class="list-row__main" style="flex:1">
						<view class="list-row__desc" style="margin-top: 0;">{{ item }}</view>
					</view>
					<view class="obs-check" :class="{ 'obs-check--done': milestoneChecked[idx] }" @click="toggleMilestone(idx)">
						<text v-if="milestoneChecked[idx]">✓</text>
					</view>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	import { getCachedPlanStages, getCachedPlanView, getDefaultPlan, savePlanStages, savePlanView } from '@/common/plan-cache.js'

	export default {
		data() {
			const plan = getDefaultPlan()
			const planView = getCachedPlanView()
			const stages = getCachedPlanStages().map((stage) => ({
				...stage,
				tasks: stage.tasks.map((task) => ({ ...task }))
			}))
			const milestoneChecked = (plan.milestones || []).map(() => false)
			return {
				plan: {
					...plan,
					stages
				},
				currentStage: planView.currentStage,
				milestoneChecked
			}
		},
		computed: {
			activeStage() {
				return this.plan.stages.find((stage) => stage.key === this.currentStage) || this.plan.stages[0]
			}
		},
		methods: {
			changeStage(event) {
				const stage = event.currentTarget.dataset.stage
				if (stage) {
					this.currentStage = stage
					this.persistViewState()
				}
			},
			toggleTaskByTitle(event) {
				const title = event.currentTarget.dataset.task
				const task = this.activeStage.tasks.find((item) => item.title === title)
				if (task) {
					task.done = !task.done
				}
			},
			saveTasks() {
				savePlanStages(this.plan.stages)
				uni.showToast({
					title: '任务已保存',
					icon: 'none'
				})
			},
			persistViewState() {
				const currentView = getCachedPlanView()
				savePlanView({
					...currentView,
					currentStage: this.currentStage
				})
			},
			toggleMilestone(idx) {
				this.$set(this.milestoneChecked, idx, !this.milestoneChecked[idx])
			},
			speakMilestones() {
				const text = this.plan.milestones.join('。')
				// #ifdef H5
				if ('speechSynthesis' in window) {
					const utterance = new SpeechSynthesisUtterance(text)
					utterance.lang = 'zh-CN'
					utterance.rate = 0.9
					window.speechSynthesis.speak(utterance)
					uni.showToast({ title: '正在播报...', icon: 'none' })
				}
				// #endif
				// #ifdef MP-WEIXIN
				uni.showModal({ title: '语音播报', content: text, showCancel: false, confirmText: '知道了' })
				// #endif
			}
		}
	}
</script>

<style lang="scss">
	.task-check {
		flex-shrink: 0;
		width: 36rpx;
		height: 36rpx;
		margin-top: 10rpx;
		border-radius: 12rpx;
		border: 2rpx solid rgba(230, 164, 180, 0.55);
		background: rgba(255, 255, 255, 0.96);
		box-shadow: inset 0 1rpx 0 rgba(255, 255, 255, 0.9);
	}

	.task-check--active {
		background: linear-gradient(135deg, rgba(242, 168, 196, 0.95), rgba(159, 234, 245, 0.92));
		border-color: transparent;
		box-shadow: 0 8rpx 20rpx rgba(230, 164, 180, 0.16);
	}

	.action-button--compact {
		padding: 10rpx 22rpx;
		font-size: 22rpx;
		line-height: 1;
	}
	.obs-check {
		width: 44rpx;
		height: 44rpx;
		border: 3rpx solid #d4b8c4;
		border-radius: 10rpx;
		display: flex;
		align-items: center;
		justify-content: center;
		flex-shrink: 0;
		margin-left: 12rpx;
		font-size: 26rpx;
		color: #fff;
	}
	.obs-check--done {
		background: #4CAF50;
		border-color: #4CAF50;
	}
	.tts-btn {
		font-size: 24rpx;
		color: #e27ea0;
		padding: 8rpx 18rpx;
		border: 1rpx solid #f0d4de;
		border-radius: 24rpx;
		white-space: nowrap;
	}
</style>
