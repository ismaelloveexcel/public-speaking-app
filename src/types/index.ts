export type ProgramWeek = {
weekNumber: number
title: string
goal: string
focus: string
prompts: string[]
minSessionsToUnlockNext: number
}

export type SessionLog = {
id: string
date: string
weekNumber: number
prompt: string
durationMinutes: number
confidence: number
completed: boolean
}
