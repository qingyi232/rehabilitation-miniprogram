import { demoData } from '@/common/demo-data.js'
import { CACHE_KEYS, clone, readCache, writeCache } from '@/common/storage.js'

const defaultPlan = clone(demoData.plan)

export function getDefaultPlan() {
	return clone(defaultPlan)
}

export function getCachedPlanStages() {
	return readCache(CACHE_KEYS.planTasks, defaultPlan.stages)
}

export function savePlanStages(stages) {
	writeCache(CACHE_KEYS.planTasks, stages)
}

export function getCachedBowelHistory() {
	return readCache(CACHE_KEYS.bowelHistory, defaultPlan.bowelRecord)
}

export function saveBowelHistory(history) {
	writeCache(CACHE_KEYS.bowelHistory, history)
}

export function getDefaultPlanView() {
	const bowelHistory = getCachedBowelHistory()
	return {
		currentStage: defaultPlan.stages[0].key,
		flowTab: defaultPlan.flowTabs[0],
		selectedBowelDay: bowelHistory[bowelHistory.length - 1]?.day || defaultPlan.bowelRecord[0].day
	}
}

export function getCachedPlanView() {
	return readCache(CACHE_KEYS.planView, getDefaultPlanView())
}

export function savePlanView(view) {
	writeCache(CACHE_KEYS.planView, view)
}

export function getRecoveryScore(draft) {
	const frequencyScoreMap = {
		'0 次': 28,
		'1 次': 54,
		'2 次': 72,
		'3 次': 64,
		'4 次及以上': 42
	}
	const textureScoreMap = {
		'稀水样': -20,
		'偏稀': -8,
		'较成形': 0,
		'成形': 8,
		'偏干': -6
	}
	const discomfortScoreMap = {
		'无明显': 8,
		'轻微腹胀': 2,
		'轻微便急': -2,
		'腹胀明显': -12
	}

	const frequencyScore = frequencyScoreMap[draft.frequency] || 50
	const textureScore = textureScoreMap[draft.texture] || 0
	const discomfortScore = discomfortScoreMap[draft.discomfort] || 0
	const total = frequencyScore + textureScore + discomfortScore

	return Math.max(20, Math.min(86, total))
}
