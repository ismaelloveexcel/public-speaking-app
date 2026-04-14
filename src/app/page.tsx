'use client'

import { useEffect, useState } from 'react'
import { getProgress } from '@/lib/storage'
import { getStreak } from '@/lib/streak'

export default function Home() {
const [streak, setStreak] = useState(0)

useEffect(()=>{
const data = getProgress()
setStreak(getStreak(data))
},[])

return ( <main className='p-10'> <h1 className='text-3xl font-bold'>Public Speaking App</h1> <p>?? Streak: {streak}</p> </main>
)
}
