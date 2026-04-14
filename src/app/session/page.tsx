'use client'

import { useState } from 'react'
import { weeks } from '@/data/programWeeks'
import { getPrompt } from '@/lib/prompts'

export default function Session() {
const week = weeks[0]
const [prompt, setPrompt] = useState(getPrompt(week.prompts))

return ( <main className='p-10'> <h1 className='text-2xl'>{week.title}</h1> <p className='mt-5 text-xl'>{prompt}</p>

`
  <button
    className='mt-5 bg-blue-500 text-white p-3'
    onClick={()=>setPrompt(getPrompt(week.prompts))}
  >
    New Topic
  </button>
</main>
`

)
}
