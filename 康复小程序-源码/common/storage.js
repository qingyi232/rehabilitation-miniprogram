const CACHE_KEYS = {
  planTasks: 'changguiyouqi_plan_tasks',
  bowelHistory: 'changguiyouqi_bowel_history',
  planView: 'changguiyouqi_plan_view',
  familyAssist: 'changguiyouqi_family_assist',
  irrigationState: 'changguiyouqi_irrigation_state',
  feedingState: 'changguiyouqi_feeding_state',
  riskView: 'changguiyouqi_risk_view',
  supportChecklist: 'changguiyouqi_support_checklist',
  supportFamilyChecklist: 'changguiyouqi_support_family_checklist',
  supportReminderChoice: 'changguiyouqi_support_reminder_choice',
  supportPeerTab: 'changguiyouqi_support_peer_tab',
  supportVolunteerChoice: 'changguiyouqi_support_volunteer_choice',
  videoHubTab: 'changguiyouqi_video_hub_tab'
}

function clone(value) {
  return JSON.parse(JSON.stringify(value))
}

export function readCache(key, fallback) {
  try {
    const value = uni.getStorageSync(key)
    if (value === '' || value === undefined || value === null) {
      return clone(fallback)
    }
    return clone(value)
  } catch (error) {
    return clone(fallback)
  }
}

export function writeCache(key, value) {
  try {
    uni.setStorageSync(key, clone(value))
  } catch (error) {
    console.warn('cache write failed', key, error)
  }
}

export { CACHE_KEYS, clone }
