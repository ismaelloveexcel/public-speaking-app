import { SessionLog } from '@/types'

export function isWeekUnlocked(week:number, sessions:SessionLog) {
if (week === 1) return true
return sessions.filter(s => s.weekNumber === week-1 && s.completed).length >= 5
}
