<template>
	<view class="page-shell">
		<view class="hero-card">
			<view class="hero-card__title">{{ detail.title }}</view>
			<view class="hero-card__desc">{{ detail.intro }}</view>
		</view>

		<view class="section-block surface-card media-card">
			<view class="section-head">
				<text class="section-head__title">操作前实景图</text>
			</view>
			<image class="media-thumb media-thumb--portrait media-thumb--irrigation" :src="detail.image" mode="widthFix"></image>
		</view>

		<view class="section-block" style="display: flex; justify-content: flex-end;">
			<view class="action-button action-button--soft" @click="speakAll">
				<text>🔊 语音播报</text>
			</view>
		</view>

		<view class="section-block stack-list">
			<view v-for="section in detail.sections" :key="section.title" class="surface-card">
				<view class="section-head">
					<text class="section-head__title">{{ section.title }}</text>
				</view>
				<view class="list-rows">
					<view v-for="(item, index) in section.items" :key="item" class="list-row" @click="toggleCheck(section.title, index)">
						<view class="icon-badge" :class="section.title === '执行顺序' ? 'icon-badge--step' : ''">
							<text v-if="section.title === '执行顺序'" class="icon-badge__step">{{ index + 1 }}</text>
							<image v-else class="icon-badge__image" src="/static/icons/inspection.svg" mode="aspectFit"></image>
						</view>
						<view class="list-row__main" style="flex: 1;">
							<view class="list-row__desc" style="margin-top: 0;">{{ item }}</view>
						</view>
						<view class="check-box" :class="isChecked(section.title, index) ? 'check-box--checked' : ''">
							<text v-if="isChecked(section.title, index)">✓</text>
						</view>
					</view>
				</view>
			</view>
		</view>

		<view class="section-block surface-card">
			<view class="section-head">
				<text class="section-head__title">看图学习重点</text>
			</view>
			<view class="teaching-images-container" v-if="detail.teachingImages">
				<view v-for="(img, index) in detail.teachingImages" :key="index" class="teaching-image-wrapper">
					<image
						:src="img"
						mode="widthFix"
						class="teaching-image"
						@click="previewTeachingImage(img)"
					></image>
				</view>
			</view>
			<view class="list-rows">
				<view v-for="item in detail.teachingPoints" :key="item" class="list-row">
					<view class="icon-badge">
						<image class="icon-badge__image" src="/static/icons/notice.svg" mode="aspectFit"></image>
					</view>
					<view class="list-row__main">
						<view class="list-row__desc" style="margin-top: 0;">{{ item }}</view>
					</view>
				</view>
			</view>
		</view>

		<view class="section-block surface-card">
			<view class="section-head">
				<text class="section-head__title">宣教确认</text>
			</view>
			<view class="chip-switcher">
				<view
					v-for="item in detail.checkOptions"
					:key="item"
					:class="['chip-switcher__item', selectedItems.includes(item) ? 'chip-switcher__item--active' : '']"
					:data-value="item"
					@click="toggleItem"
				>
					{{ item }}
				</view>
			</view>
			<view class="action-panel">
				<view class="action-panel__title">本次灌洗指导记录</view>
				<view class="action-panel__desc">勾选已完成的宣教内容后，可模拟保存本次灌洗指导结果。</view>
				<view class="action-panel__footer">
					<view class="action-panel__status">已勾选 {{ selectedItems.length }} / {{ detail.checkOptions.length }} 项</view>
					<view class="action-button" @click="saveState">保存指导结果</view>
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
			const detail = demoData.plan.irrigationDetail
			return {
				detail,
				selectedItems: readCache(CACHE_KEYS.irrigationState, []),
				checkedMap: readCache('changguiyouqi_irrigation_checks', {}),
				isSpeaking: false
			}
		},
		methods: {
			toggleItem(event) {
				const value = event.currentTarget.dataset.value
				if (!value) {
					return
				}
				if (this.selectedItems.includes(value)) {
					this.selectedItems = this.selectedItems.filter((item) => item !== value)
					return
				}
				this.selectedItems = [...this.selectedItems, value]
			},
			toggleCheck(sectionTitle, index) {
				const key = sectionTitle + '_' + index
				const newMap = { ...this.checkedMap }
				newMap[key] = !newMap[key]
				this.checkedMap = newMap
				writeCache('changguiyouqi_irrigation_checks', this.checkedMap)
			},
			isChecked(sectionTitle, index) {
				return !!this.checkedMap[sectionTitle + '_' + index]
			},
			speakAll() {
				if (this.isSpeaking) {
					uni.showToast({ title: '正在播报中...', icon: 'none' })
					return
				}
				this.isSpeaking = true
				const allText = this.detail.sections.map(s =>
					s.title + '。' + s.items.join('。')
				).join('。')

				try {
					if (typeof wx !== 'undefined' && wx.createInnerAudioContext) {
						wx.showModal({
							title: '语音播报',
							content: '语音合成需要接入微信同声传译插件，请在小程序后台配置 plugin-tts 插件后使用。',
							showCancel: false
						})
					} else {
						uni.showToast({ title: '语音播报需在微信小程序真机中使用', icon: 'none', duration: 3000 })
					}
				} catch (e) {
					uni.showToast({ title: '语音播报暂不可用', icon: 'none' })
				}
				this.isSpeaking = false
			},
			saveState() {
				writeCache(CACHE_KEYS.irrigationState, this.selectedItems)
				uni.showToast({
					title: '灌洗指导已保存',
					icon: 'none'
				})
			},
			previewTeachingImage(src) {
				const allImages = this.detail.teachingImages || []
				uni.previewImage({
					urls: allImages,
					current: src
				})
			}
		}
	}
</script>

<style lang="scss">
	.media-thumb--irrigation {
		max-width: 560rpx;
		margin: 0 auto;
	}

	.teaching-images-container {
		display: flex;
		flex-direction: column;
		gap: 12rpx;
		margin-bottom: 18rpx;
	}

	.teaching-image-wrapper {
		width: 100%;
		display: flex;
		justify-content: center;
	}

	.teaching-image {
		max-width: 100%;
		height: auto;
		border-radius: 12rpx;
		display: block;
	}

	.check-box {
		width: 48rpx;
		height: 48rpx;
		border: 3rpx solid #d4bfc7;
		border-radius: 10rpx;
		display: flex;
		align-items: center;
		justify-content: center;
		flex-shrink: 0;
		margin-left: 16rpx;
		background: rgba(255, 255, 255, 0.6);
		font-size: 28rpx;
		color: transparent;
		transition: all 0.2s;
	}

	.check-box--checked {
		background: #e27ea0;
		border-color: #e27ea0;
		color: #fff;
	}

	.action-button--soft {
		background: rgba(230, 164, 180, 0.15);
		color: #c96589;
		border: 1rpx solid rgba(230, 164, 180, 0.3);
		padding: 14rpx 28rpx;
		border-radius: 999rpx;
		font-size: 26rpx;
		font-weight: 600;
	}
</style>
