const KEY = 'psa_progress_v1'

export function getProgress() {
if (typeof window === 'undefined') return []
const data = localStorage.getItem(KEY)
return data ? JSON.parse(data) : []
}

export function saveProgress(data:any) {
localStorage.setItem(KEY, JSON.stringify(data))
}
