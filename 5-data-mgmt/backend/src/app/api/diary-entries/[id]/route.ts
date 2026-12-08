import { NextRequest } from 'next/server'
import { diaryEntriesDb } from '@/lib/db/schema/diary-entry'

/**
 * GET: api/diary-entries/_59274223
 * @returns Returns the Diary entry associated to the given id with status code 200, if succeeded.
 */
export async function GET(request: NextRequest, context: RouteContext<`/api/diary-entries/[id]`>) {
  const diaryEntriesInDb = diaryEntriesDb()
  const { id } = await context.params
  const diaryEntry = diaryEntriesInDb.find(d => d._id === id)
  return Response.json(diaryEntry)
}


/**
 * PUT: api/diary-entries/_59274223
 * 
 * @returns Nothing (null) with status code 204, if succeeded.
 */
export async function PUT(request: NextRequest, context: RouteContext<`/api/diary-entries/[id]`>) {
  const diaryEntriesInDb = diaryEntriesDb()
  const { id } = await context.params
  const diaryEntry = diaryEntriesInDb.find(d => d._id === id)
  const body = await request.json()

  if (diaryEntry) {
    Object.assign(diaryEntry, body, { _id: id })
    return new Response(null, { status: 204 })
  }

  return Response.json(
    { message: 'The given Diary entry id cannot be found.' },
    { status: 404 }
  )
}


/**
 * DELETE: api/diary-entries/_59274223
 * 
 * @returns Nothing (null) with status code 204, if succeeded.
 */
export async function DELETE(request: NextRequest, context: RouteContext<`/api/diary-entries/[id]`>) {
  const diaryEntriesInDb = diaryEntriesDb()
  const { id } = await context.params
  const entryIdx = diaryEntriesInDb.findIndex(d => d._id === id)

  if (entryIdx !== -1) {
    diaryEntriesInDb.splice(entryIdx, 1)
    return new Response(null, { status: 204 })
  }
  return Response.json(
    { message: 'The given Diary entry id cannot be found.' },
    { status: 404 }
  )
}
