export function getPrompt(prompts:string) {
const index = new Date().getDate() % prompts.length
return prompts[index]
}
