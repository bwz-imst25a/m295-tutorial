import { NextRequest } from 'next/server'
import { diaryEntriesDb, DiaryEntrySchema } from '@/lib/db/schema/diary-entry'

/**
 * GET: api/diary-entries/_59274223
 * @returns Returns the Diary entry associated to the given id with status code 200, if succeeded.
 */
export async function GET(request: NextRequest, context: RouteContext<`/api/diary-entries/[id]`>) {
  const { id } = await context.params
  const diaryEntry = await diaryEntriesDb().findOneAsync({ _id: id })
  
  if (diaryEntry) {
    return Response.json(diaryEntry)
  }
  return Response.json(
    { message: 'The given note id cannot be found.' },
    { status: 404 }
  );
}


/**
 * PUT: api/diary-entries/_59274223
 * 
 * @returns Nothing (null) with status code 204, if succeeded.
 */
export async function PUT(request: NextRequest, context: RouteContext<`/api/diary-entries/[id]`>) {
  const diaryEntriesInDb = diaryEntriesDb()
  const { id } = await context.params
  const body = await request.json()
  const { data, success } = DiaryEntrySchema.safeParse(body)
  
  if (success) {
    const diaryEntry = diaryEntriesInDb.find(d => d._id === id)

    if (diaryEntry) {
      Object.assign(diaryEntry, data, { _id: id })
      return new Response(null, { status: 204 })
    }

    return Response.json(
      { message: 'The given Diary entry id cannot be found.' },
      { status: 404 }
    )
  }
  else {
    return Response.json({ message: 'Invalid DTO format' }, { status: 400 })
  }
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
