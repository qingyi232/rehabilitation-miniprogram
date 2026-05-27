<template>
	<view class="page-shell">
		<view class="hero-card hero-card--warm">
			<view class="hero-card__title">陪伴支持</view>
			<view class="hero-card__desc">把回纳倒计时、术前提醒、同伴经验和志愿答疑集中放在这里。</view>
			<view class="safe-note">{{ support.countdown.desc }}</view>
			<view class="hero-stats">
				<view v-for="item in support.progressCards" :key="item.label" class="hero-stat">
					<view class="hero-stat__label">{{ item.label }}</view>
					<view class="hero-stat__value">{{ item.value }}</view>
				</view>
			</view>
		</view>

		<view class="section-block surface-card">
			<view class="section-head">
				<text class="section-head__title">手术准备清单</text>
			</view>
			<view class="list-rows">
				<view
					v-for="item in support.checklist"
					:key="item.title"
					class="list-row is-clickable"
					data-group="checklist"
					:data-title="item.title"
					@click="toggleStatus"
				>
					<view class="list-row__main">
						<view class="list-row__title">{{ item.title }}</view>
					</view>
					<text :class="['badge', item.status === '待开始' ? 'badge--warm' : '']">{{ item.status }}</text>
				</view>
			</view>
		</view>

		<view class="section-block soft-board">
			<view class="section-head">
				<text class="section-head__title">家属协助清单</text>
			</view>
			<view class="list-rows">
				<view
					v-for="item in support.familyChecklist"
					:key="item.title"
					class="list-row is-clickable"
					data-group="familyChecklist"
					:data-title="item.title"
					@click="toggleStatus"
				>
					<view class="icon-badge">
						<image class="icon-badge__image" src="/static/icons/account.svg" mode="aspectFit"></image>
					</view>
					<view class="list-row__main">
						<view class="list-row__title">{{ item.title }}</view>
					</view>
					<text :class="['badge', item.status === '待开始' ? 'badge--warm' : '']">{{ item.status }}</text>
				</view>
			</view>
		</view>

		<view class="section-block surface-card media-card">
			<view class="section-head">
				<text class="section-head__title">{{ support.media.title }}</text>
			</view>
			<image class="media-thumb" :src="support.media.image" :mode="support.media.mode || 'aspectFill'"></image>
		</view>

		<view class="section-block">
			<view class="section-head">
				<text class="section-head__title">术前提醒</text>
			</view>
			<view class="grid-two">
				<view
					v-for="item in support.reminders"
					:key="item.title"
					class="surface-card equal-card is-clickable"
					:data-title="item.title"
					@click="selectReminder"
				>
					<view class="equal-card__body">
						<view class="metric-card__value">{{ item.title }}</view>
						<view class="metric-card__desc">{{ item.desc }}</view>
					</view>
					<view class="divider-line"></view>
					<view class="equal-card__footer">
						<view class="badge badge--warm">{{ activeReminder === item.title ? '当前选择' : item.action }}</view>
					</view>
				</view>
			</view>

			<view class="surface-card" style="margin-top: 18rpx;">
				<view class="section-head">
					<text class="section-head__title">{{ activeReminder }}</text>
				</view>
				<view class="chip-switcher">
					<view
						v-for="item in activeReminderOptions"
						:key="item"
						:class="['chip-switcher__item', selectedReminderItems.includes(item) ? 'chip-switcher__item--active' : '']"
						:data-value="item"
						@click="toggleReminderOption"
					>
						{{ item }}
					</view>
				</view>
				<view class="action-panel">
					<view class="action-panel__title">术前提醒记录</view>
					<view class="action-panel__desc">选择本次已完成的准备项，模拟保存提醒处理结果。</view>
					<view class="action-panel__footer">
						<view class="action-panel__status">当前已选择 {{ selectedReminderItems.length }} 项</view>
						<view class="action-button" @click="saveReminderChoice">保存提醒结果</view>
					</view>
				</view>
			</view>
		</view>

		<view class="section-block soft-board">
			<view class="section-head">
				<text class="section-head__title">术后康复规划</text>
			</view>
			<view class="timeline">
				<view v-for="item in support.postOpPlan" :key="item.title" class="timeline-item">
					<view class="timeline-item__dot"></view>
					<view class="timeline-item__body">
						<view class="list-row__title" style="font-size: 30rpx;">{{ item.title }}</view>
						<view class="timeline-item__meta">{{ item.desc }}</view>
					</view>
				</view>
			</view>
		</view>

		<view class="section-block">
			<view class="section-head">
				<text class="section-head__title">匿名同伴圈</text>
			</view>
			<view class="chip-switcher" style="margin-bottom: 18rpx;">
				<view
					v-for="item in support.peerTabs"
					:key="item"
					:class="['chip-switcher__item', peerTab === item ? 'chip-switcher__item--active' : '']"
					:data-value="item"
					@click="changePeerTab"
				>
					{{ item }}
				</view>
			</view>
			<view class="stack-list">
				<view
					v-for="item in filteredPosts"
					:key="item.author"
					class="feed-card is-clickable"
					:data-author="item.author"
					@click="showPost"
				>
					<view class="badge">{{ item.author }}</view>
					<view class="feature-card__desc">{{ item.content }}</view>
				</view>
			</view>
		</view>

		<view class="section-block soft-board">
			<view class="section-head">
				<text class="section-head__title">支持路径</text>
			</view>
			<view class="timeline">
				<view v-for="item in support.supportFlow" :key="item" class="timeline-item">
					<view class="timeline-item__dot"></view>
					<view class="timeline-item__body">
						<view class="timeline-item__meta" style="margin-top: 0;">{{ item }}</view>
					</view>
				</view>
			</view>
		</view>

		<view class="section-block alert-card">
			<view class="alert-card__title">医校志愿答疑</view>
			<view class="alert-card__desc">{{ support.volunteer }}</view>
			<view class="chip-switcher" style="margin-top: 18rpx;">
				<view
					v-for="item in support.volunteerTopics"
					:key="item"
					:class="['chip-switcher__item', volunteerChoice === item ? 'chip-switcher__item--active' : '']"
					:data-value="item"
					@click="selectVolunteerTopic"
				>
					{{ item }}
				</view>
			</view>
			<view class="action-panel" style="margin-top: 18rpx;">
				<view class="action-panel__title">当前提问主题</view>
				<view class="action-panel__desc">{{ volunteerChoice || '请选择一个志愿答疑主题进行模拟记录。' }}</view>
				<view class="action-panel__footer">
					<view class="action-panel__status">只记录护理流程与情绪支持相关问题</view>
					<view class="action-button" @click="saveVolunteerChoice">保存答疑记录</view>
				</view>
			</view>
		</view>

		<bottom-nav current="/pages/support/index"></bottom-nav>
	</view>
</template>

<script>
	import { demoData } from '@/common/demo-data.js'
	import { CACHE_KEYS, clone, readCache, writeCache } from '@/common/storage.js'
	import BottomNav from '@/components/bottom-nav.vue'

	const defaultSupport = clone(demoData.support)
	const cachedChecklist = readCache(CACHE_KEYS.supportChecklist, defaultSupport.checklist)
	const cachedFamilyChecklist = readCache(CACHE_KEYS.supportFamilyChecklist, defaultSupport.familyChecklist)
	const reminderChoice = readCache(CACHE_KEYS.supportReminderChoice, {
		activeReminder: defaultSupport.reminders[0].title,
		selectedItems: []
	})

	export default {
		components: {
			BottomNav
		},
		data() {
			return {
				support: {
					...defaultSupport,
					checklist: cachedChecklist,
					familyChecklist: cachedFamilyChecklist
				},
				activeReminder: reminderChoice.activeReminder,
				selectedReminderItems: reminderChoice.selectedItems,
				peerTab: readCache(CACHE_KEYS.supportPeerTab, defaultSupport.peerTabs[0]),
				volunteerChoice: readCache(CACHE_KEYS.supportVolunteerChoice, '')
			}
		},
		computed: {
			activeReminderOptions() {
				const current = this.support.reminders.find((item) => item.title === this.activeReminder)
				return current ? current.options : []
			},
			filteredPosts() {
				return this.support.posts.filter((item) => item.type === this.peerTab)
			}
		},
		methods: {
			showPost(event) {
				const author = event.currentTarget.dataset.author
				uni.showToast({
					title: `${author} 已查看`,
					icon: 'none'
				})
			},
			toggleStatus(event) {
				const { group, title } = event.currentTarget.dataset
				const list = this.support[group] || []
				const item = list.find((entry) => entry.title === title)
				if (!item) {
					return
				}
				const nextMap = {
					'待开始': '进行中',
					'进行中': '已完成',
					'已完成': '待开始'
				}
				item.status = nextMap[item.status] || '待开始'
				if (group === 'checklist') {
					writeCache(CACHE_KEYS.supportChecklist, this.support.checklist)
				}
				if (group === 'familyChecklist') {
					writeCache(CACHE_KEYS.supportFamilyChecklist, this.support.familyChecklist)
				}
				uni.showToast({
					title: '清单状态已保存',
					icon: 'none'
				})
			},
			selectReminder(event) {
				const title = event.currentTarget.dataset.title
				if (!title) {
					return
				}
				this.activeReminder = title
				const cached = readCache(CACHE_KEYS.supportReminderChoice, {})
				if (cached.activeReminder === title && Array.isArray(cached.selectedItems)) {
					this.selectedReminderItems = cached.selectedItems
					return
				}
				this.selectedReminderItems = []
			},
			toggleReminderOption(event) {
				const value = event.currentTarget.dataset.value
				if (!value) {
					return
				}
				if (this.selectedReminderItems.includes(value)) {
					this.selectedReminderItems = this.selectedReminderItems.filter((item) => item !== value)
					return
				}
				this.selectedReminderItems = [...this.selectedReminderItems, value]
			},
			saveReminderChoice() {
				writeCache(CACHE_KEYS.supportReminderChoice, {
					activeReminder: this.activeReminder,
					selectedItems: this.selectedReminderItems
				})
				uni.showToast({
					title: '提醒结果已保存',
					icon: 'none'
				})
			},
			changePeerTab(event) {
				const value = event.currentTarget.dataset.value
				if (!value) {
					return
				}
				this.peerTab = value
				writeCache(CACHE_KEYS.supportPeerTab, value)
			},
			selectVolunteerTopic(event) {
				const value = event.currentTarget.dataset.value
				if (value) {
					this.volunteerChoice = value
				}
			},
			saveVolunteerChoice() {
				writeCache(CACHE_KEYS.supportVolunteerChoice, this.volunteerChoice)
				uni.showToast({
					title: '答疑记录已保存',
					icon: 'none'
				})
			}
		}
	}
</script>

<style lang="scss">
</style>
