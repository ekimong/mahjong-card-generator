import Anthropic from '@anthropic-ai/sdk'
import { buildCategoryPrompt, CATEGORY_CONFIGS } from '@/lib/categoryPrompts'
import type { Category } from '@/lib/types'

export const maxDuration = 60

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
})

function extractJSON(text: string): string {
  let s = text.replace(/^```(?:json)?\s*/im, '').replace(/\s*```\s*$/m, '').trim()
  if (!s.startsWith('{')) {
    const start = s.indexOf('{')
    const end = s.lastIndexOf('}')
    if (start !== -1 && end > start) s = s.slice(start, end + 1)
  }
  return s
}

async function generateCategory(name: string, retries = 0): Promise<Category> {
  const config = CATEGORY_CONFIGS.find(c => c.name === name)!

  const message = await client.messages.create({
    model: 'claude-sonnet-4-6',
    max_tokens: 3000,
    system: 'You are a JSON generator. Output ONLY a valid JSON object. No prose, no markdown, no explanation.',
    messages: [{ role: 'user', content: buildCategoryPrompt(config) }],
  })

  const content = message.content[0]
  if (content.type !== 'text') throw new Error('Unexpected response type')

  const jsonText = extractJSON(content.text)
  const parsed = JSON.parse(jsonText) as Category

  if (!parsed.name || !Array.isArray(parsed.hands) || parsed.hands.length === 0) {
    throw new Error(`Invalid structure for category "${name}"`)
  }

  return parsed
}

export async function POST() {
  const encoder = new TextEncoder()
  const CATEGORY_NAMES = CATEGORY_CONFIGS.map(c => c.name)

  const stream = new ReadableStream({
    async start(controller) {
      const send = (data: object) => {
        controller.enqueue(encoder.encode(`data: ${JSON.stringify(data)}\n\n`))
      }

      const cardId = Math.random().toString(36).substring(2, 10)
      send({ type: 'start', total: CATEGORY_NAMES.length, categoryNames: CATEGORY_NAMES })

      // Launch all categories in parallel
      const promises = CATEGORY_NAMES.map(async (name) => {
        try {
          const category = await generateCategory(name)
          send({ type: 'category', category })
          return category
        } catch (err) {
          console.error(`[generate] "${name}" failed:`, err)
          // Retry once on failure
          try {
            const category = await generateCategory(name, 1)
            send({ type: 'category', category })
            return category
          } catch (retryErr) {
            console.error(`[generate] "${name}" retry failed:`, retryErr)
            send({ type: 'category_error', name })
            return null
          }
        }
      })

      await Promise.allSettled(promises)

      send({ type: 'complete', cardId })
      controller.close()
    },
  })

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      Connection: 'keep-alive',
    },
  })
}
