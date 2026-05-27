<template>
	<view class="page-shell">
		<view class="hero-card">
			<view class="hero-card__title">不适处理指引</view>
			<view class="hero-card__desc">{{ activeStage.title }}</view>
			<view class="safe-note">遇到腹泻、渗漏、皮肤发红等情况时，先看居家处理步骤，再看什么时候需要去医院。</view>
		</view>

		<view class="section-block grid-two">
			<view
				v-for="item in activeStage.overview"
				:key="item.title"
				class="surface-card"
				:data-title="item.title"
			>
				<view class="metric-card__value">{{ item.title }}</view>
				<view class="metric-card__desc">{{ item.desc }}</view>
				<view v-if="item.title === '当前饮食原则' && activeStage.recommendImages" class="diet-images-vertical" style="margin-top: 16rpx;">
					<view v-for="(img, index) in activeStage.recommendImages" :key="index" class="diet-image-wrapper">
						<image
							:src="img"
							mode="widthFix"
							class="diet-image-vertical"
							@click="previewDietImage(img)"
						></image>
					</view>
				</view>
			</view>
		</view>

		<view class="section-block surface-card">
			<view class="section-head">
				<text class="section-head__title">造口日常护理标准化流程</text>
			</view>
			<view class="stack-list">
				<view v-for="item in risk.workflowCards" :key="item.title" class="surface-card risk-workflow-card">
					<image class="risk-workflow-card__image" :src="item.image" :mode="item.mode || 'aspectFit'"></image>
					<view class="risk-workflow-card__body">
						<view class="list-row__title">{{ item.title }}</view>
						<view class="list-row__desc">{{ item.desc }}</view>
					</view>
				</view>
			</view>
		</view>

		<view class="section-block surface-card media-card">
			<view class="section-head">
				<text class="section-head__title">{{ risk.media.title }}</text>
			</view>
			<image class="media-thumb" :src="risk.media.image" :mode="risk.media.mode || 'aspectFill'"></image>
		</view>

		<view class="section-block surface-card">
			<view class="section-head">
				<text class="section-head__title">{{ risk.skinCareReference.title }}</text>
			</view>
			<image class="media-thumb" :src="risk.skinCareReference.image" :mode="risk.skinCareReference.mode || 'aspectFit'"></image>
		</view>

		<view class="section-block">
			<view class="chip-switcher" style="margin-bottom: 16rpx;">
				<view
					v-for="stage in risk.stages"
					:key="stage.key"
					:class="['chip-switcher__item', currentStage === stage.key ? 'chip-switcher__item--active' : '']"
					:data-stage="stage.key"
					@click="changeStage"
				>
					{{ stage.label }}
				</view>
			</view>
			<view class="chip-switcher">
				<view
					v-for="tab in risk.scenarioTabs"
					:key="tab"
					:class="['chip-switcher__item', riskTab === tab ? 'chip-switcher__item--active' : '']"
					:data-tab="tab"
					@click="changeRiskTab"
				>
					{{ tab }}
				</view>
			</view>
		</view>

		<view v-if="riskTab === '饮食建议'" class="section-block surface-card">
			<view class="section-head">
				<text class="section-head__title">建议饮食</text>
			</view>
			<view class="pill-row">
				<text v-for="item in activeStage.recommends" :key="item" class="pill">{{ item }}</text>
			</view>
			<view class="section-head" style="margin-top: 24rpx;">
				<text class="section-head__title">应避免</text>
			</view>
			<view class="pill-row">
				<text v-for="item in activeStage.avoids" :key="item" class="pill pill--accent">{{ item }}</text>
			</view>
		</view>

		<view v-if="riskTab === '饮食建议'" class="section-block surface-card">
			<view class="section-head">
				<text class="section-head__title">进食原则</text>
			</view>
				<view class="list-rows">
					<view v-for="item in activeStage.principles" :key="item" class="list-row">
						<view class="icon-badge">
							<image class="icon-badge__image" src="/static/icons/notice.svg" mode="aspectFit"></image>
						</view>
					<view class="list-row__main">
						<view class="list-row__desc" style="margin-top: 0;">{{ item }}</view>
					</view>
				</view>
			</view>
		</view>

		<view v-if="riskTab === '常见问题'" class="section-block">
			<view class="section-head">
				<text class="section-head__title">常见问题护理卡</text>
			</view>
			<view class="stack-list">
				<view
					v-for="item in risk.complications"
					:key="item.title"
					class="surface-card is-clickable"
					:data-title="item.title"
					@click="showInfo"
				>
					<view class="risk-card__eyebrow">{{ item.title }}</view>
					<view class="feature-card__desc">{{ item.intro }}</view>
					<view class="risk-split">
						<view class="risk-split__block">
							<view class="risk-split__title">居家护理步骤</view>
							<view class="risk-split__text">{{ item.home }}</view>
						</view>
						<view class="risk-split__block">
							<view class="risk-split__title">观察重点</view>
							<view class="risk-split__text">{{ item.observe }}</view>
						</view>
					</view>
					<view class="risk-split__block risk-split__block--alert" style="margin-top: 16rpx;">
						<view class="risk-split__title">必须就医</view>
						<view class="risk-split__text">{{ item.hospital }}</view>
					</view>
				</view>
			</view>
		</view>

		<view v-if="riskTab === '什么时候去医院'" class="section-block accent-board">
			<view class="section-head">
				<text class="section-head__title">护理边界提醒</text>
			</view>
				<view class="list-rows">
					<view v-for="item in risk.boundaries" :key="item" class="list-row" style="background: rgba(255,255,255,.55);">
						<view class="icon-badge">
							<image class="icon-badge__image" src="/static/icons/prompt.svg" mode="aspectFit"></image>
						</view>
					<view class="list-row__main">
						<view class="list-row__desc" style="margin-top: 0;">{{ item }}</view>
					</view>
				</view>
			</view>
		</view>

		<bottom-nav current="/pages/risk/index"></bottom-nav>
	</view>
</template>

<script>
	import { demoData } from '@/common/demo-data.js'
	import { CACHE_KEYS, clone, readCache, writeCache } from '@/common/storage.js'
	import BottomNav from '@/components/bottom-nav.vue'

	const defaultRisk = clone(demoData.risk)
	const defaultRiskView = {
		currentStage: defaultRisk.stages[0].key,
		riskTab: defaultRisk.scenarioTabs[0]
	}
	const cachedRiskView = readCache(CACHE_KEYS.riskView, defaultRiskView)

	export default {
		components: {
			BottomNav
		},
		data() {
			return {
				risk: defaultRisk,
				currentStage: cachedRiskView.currentStage,
				riskTab: cachedRiskView.riskTab
			}
		},
		onLoad(options) {
			if (options && options.tab && this.risk.scenarioTabs.includes(options.tab)) {
				this.riskTab = options.tab
				this.persistViewState()
			}
		},
		computed: {
			activeStage() {
				return this.risk.stages.find((stage) => stage.key === this.currentStage) || this.risk.stages[0]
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
			changeRiskTab(event) {
				const tab = event.currentTarget.dataset.tab
				if (tab) {
					this.riskTab = tab
					this.persistViewState()
				}
			},
			persistViewState() {
				writeCache(CACHE_KEYS.riskView, {
					currentStage: this.currentStage,
					riskTab: this.riskTab
				})
			},
			showInfo(event) {
				const title = event.currentTarget.dataset.title
				uni.showToast({
					title: `${title}护理卡`,
					icon: 'none'
				})
			},
			previewDietImage(src) {
				const allImages = this.activeStage.recommendImages || []
				uni.previewImage({
					urls: allImages,
					current: src
				})
			}
		}
	}
</script>

<style lang="scss">
	.risk-workflow-card {
		padding: 0;
		overflow: hidden;
	}

	.risk-card__eyebrow {
		display: block;
		margin: 0 0 12rpx;
		padding: 0;
		font-size: 20rpx;
		line-height: 1.4;
		font-weight: 600;
		color: #e27ea0;
	}

	.risk-workflow-card__image {
		width: 100%;
		height: 360rpx;
		background: #fff;
	}

	.risk-workflow-card__body {
		padding: 24rpx;
	}

	.diet-images-vertical {
		display: flex;
		flex-direction: column;
		gap: 12rpx;
	}

	.diet-image-wrapper {
		width: 100%;
		display: flex;
		justify-content: center;
	}

	.diet-image-vertical {
		max-width: 100%;
		height: auto;
		border-radius: 12rpx;
		display: block;
	}
</style>
