<template>
	<view class="page-shell">
		<view class="hero-card">
			<view class="hero-card__title">康复计划</view>
			<view class="hero-card__desc">把今天要做的训练、排便记录和家属协助分开查看，减少阅读负担。</view>
		</view>

		<view class="section-block surface-card">
			<view class="section-head">
				<text class="section-head__title">{{ plan.reviewFlow.title }}</text>
				<view class="tts-btn" :class="{ 'tts-btn--active': isSpeaking }" @click="speakReviewFlow">{{ isSpeaking ? '⏹ 停止播报' : '🔊 语音播报' }}</view>
			</view>
			<view class="grid-three" style="margin-bottom: 20rpx;">
				<view v-for="item in plan.reviewFlow.status" :key="item.label" class="mini-stat">
					<view class="mini-stat__label">{{ item.label }}</view>
					<view class="mini-stat__value">{{ item.value }}</view>
				</view>
			</view>
			<view class="list-rows">
				<view v-for="(item, index) in plan.reviewFlow.steps" :key="item" class="list-row">
					<view class="icon-badge icon-badge--step">
						<text class="icon-badge__step">{{ index + 1 }}</text>
					</view>
					<view class="list-row__main" style="flex:1">
						<view class="list-row__desc" style="margin-top: 0;">{{ item }}</view>
					</view>
					<view class="check-box" :class="{ 'check-box--done': stepChecked[index] }" @click="toggleStep(index)">
						<text v-if="stepChecked[index]">✓</text>
					</view>
				</view>
			</view>
		</view>

		<view class="section-block">
			<view class="section-head">
				<text class="section-head__title">教学与实操</text>
			</view>
			<view class="grid-two plan-teaching-grid">
			<view
				v-for="item in plan.careTips"
				:key="item.title"
				class="surface-card equal-card is-clickable"
				:data-action="item.action"
				:data-path="item.path"
				@click="handleAction"
			>
				<view class="equal-card__body">
					<view class="list-row__title">{{ item.title }}</view>
					<view class="list-row__desc">{{ item.desc }}</view>
				</view>
				<view class="divider-line"></view>
				<view class="equal-card__footer">
					<view class="badge">{{ item.action }}</view>
				</view>
			</view>
			</view>
		</view>

		<view class="section-block surface-card media-card">
			<view class="section-head">
				<text class="section-head__title">{{ plan.media.title }}</text>
			</view>
			<image
				class="media-thumb"
				:src="plan.media.image"
				:mode="plan.media.mode || 'aspectFill'"
			></image>
		</view>

		<view class="section-block">
			<view class="section-head">
				<text class="section-head__title">功能入口</text>
			</view>
			<view class="stack-list">
				<navigator
					v-for="item in plan.functionEntries"
					:key="item.title"
					class="feature-card feature-card--arrow is-clickable"
					:url="item.path"
					hover-class="none"
				>
					<view class="feature-card__title">{{ item.title }}</view>
					<view class="metric-card__desc">{{ item.desc }}</view>
				</navigator>
			</view>
		</view>

		<bottom-nav current="/pages/plan/index"></bottom-nav>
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
				plan: demoData.plan,
				stepChecked: [false, false, false],
				isSpeaking: false
			}
		},
		methods: {
			handleAction(event) {
				const path = event.currentTarget.dataset.path
				const text = event.currentTarget.dataset.action
				if (path) {
					uni.navigateTo({ url: path })
					return
				}
				uni.showToast({ title: text || '已打开', icon: 'none' })
			},
			toggleStep(index) {
				this.$set(this.stepChecked, index, !this.stepChecked[index])
			},
			speakReviewFlow() {
				if (this.isSpeaking) {
					this.stopSpeak()
					return
				}
				const steps = this.plan.reviewFlow.steps
				const fullText = steps.join('。')
				this.isSpeaking = true

				// #ifdef H5
				if ('speechSynthesis' in window) {
					window.speechSynthesis.cancel()
					const utterance = new SpeechSynthesisUtterance(fullText)
					utterance.lang = 'zh-CN'
					utterance.rate = 0.9
					utterance.onend = () => { this.isSpeaking = false }
					utterance.onerror = () => { this.isSpeaking = false }
					window.speechSynthesis.speak(utterance)
					uni.showToast({ title: '正在播报...', icon: 'none' })
				}
				// #endif

				// #ifdef MP-WEIXIN
				this.speakByTTS(fullText)
				// #endif

				// #ifdef APP-PLUS
				this.speakByTTS(fullText)
				// #endif
			},
			speakByTTS(text) {
				try {
					const plugin = requirePlugin('WechatSI')
					if (plugin && plugin.textToSpeech) {
						plugin.textToSpeech({
							lang: 'zh_CN',
							content: text,
							success: () => {
								uni.showToast({ title: '正在播报...', icon: 'none' })
							},
							fail: (err) => {
								console.warn('同声传译TTS失败，尝试备用方案:', err)
								this.speakByBackup(text)
							},
							complete: () => {
								this.isSpeaking = false
							}
						})
					} else {
						this.speakByBackup(text)
					}
				} catch (e) {
					this.speakByBackup(text)
				}
			},
			speakByBackup(text) {
				const shortText = text.substring(0, 60)
				const url = `https://tts.baidu.com/text2audio?tex=${encodeURIComponent(shortText)}&cuid=baidu_speech_demo&lan=zh&ctp=1&pdt=301&vol=9&rate=32&per=0`
				if (this._audioCtx) {
					this._audioCtx.stop()
					this._audioCtx.destroy()
				}
				const audio = uni.createInnerAudioContext()
				this._audioCtx = audio
				audio.src = url
				audio.onCanplay(() => {
					uni.showToast({ title: '正在播报...', icon: 'none' })
				})
				audio.onEnded(() => { this.isSpeaking = false })
				audio.onError(() => {
					this.isSpeaking = false
					uni.showToast({ title: '语音播报需在真机上使用', icon: 'none' })
				})
				audio.play()
			},
			stopSpeak() {
				this.isSpeaking = false
				// #ifdef H5
				if ('speechSynthesis' in window) {
					window.speechSynthesis.cancel()
				}
				// #endif
				if (this._audioCtx) {
					this._audioCtx.stop()
					this._audioCtx.destroy()
					this._audioCtx = null
				}
			}
		}
	}
</script>

<style lang="scss">
	.plan-teaching-grid > .surface-card:last-child {
		grid-column: 1 / -1;
	}
	.check-box {
		width: 48rpx;
		height: 48rpx;
		border: 3rpx solid #d4b8c4;
		border-radius: 10rpx;
		display: flex;
		align-items: center;
		justify-content: center;
		flex-shrink: 0;
		margin-left: 12rpx;
		font-size: 28rpx;
		color: #fff;
		transition: all 0.2s;
	}
	.check-box--done {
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
		transition: all 0.2s;
	}
	.tts-btn--active {
		background: #e27ea0;
		color: #fff;
		border-color: #e27ea0;
	}
</style>
