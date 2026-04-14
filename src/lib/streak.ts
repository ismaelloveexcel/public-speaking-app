export function getStreak(sessions:any) {
const dates = [...new Set(sessions.map(s => s.date))].sort().reverse()
let streak = 0
let today = new Date()

for (let d of dates) {
let date = new Date(d)
let diff = Math.floor((today - date) / (1000*60*60*24))
if (diff === streak) streak++
}
return streak
}
