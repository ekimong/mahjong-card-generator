export async function POST() {
  return new Response(
    JSON.stringify({ error: 'AI card generation is not available in this version.' }),
    { status: 501, headers: { 'Content-Type': 'application/json' } }
  )
}
