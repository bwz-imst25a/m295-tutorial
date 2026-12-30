import { NextRequest } from 'next/server'
import { diaryEntriesDb, DiaryEntrySchema } from '@/lib/db/schema/diary-entry'
import { getJwtHeader } from '@/lib/jwt/jwt-auth'
import { verifyToken } from '@/lib/jwt/jwt-generator'

/**
 * GET: api/diary-entries/_59274223
 * @returns Returns the Diary entry associated to the given id with status code 200, if succeeded.
 */
export async function GET(request: NextRequest, context: RouteContext<`/api/diary-entries/[id]`>) {
  const { _userId } = await verifyToken(getJwtHeader(request))
  if (!_userId) return Response.json({ message: 'Unauthorized' }, { status: 401 })

  const { id } = await context.params
  const diaryEntry = await diaryEntriesDb().findOneAsync({ _id: id, _userId })
  
  if (diaryEntry) {
    return Response.json(diaryEntry)
  }
  return Response.json(
    { message: 'The given Diary entry id cannot be found.' },
    { status: 404 }
  )
}


/**
 * PUT: api/diary-entries/_59274223
 * 
 * @returns Nothing (null) with status code 204, if succeeded.
 */
export async function PUT(request: NextRequest, context: RouteContext<`/api/diary-entries/[id]`>) {
  const { _userId } = await verifyToken(getJwtHeader(request))
  if (!_userId) return Response.json({ message: 'Unauthorized' }, { status: 401 })

  const { id } = await context.params
  const body = await request.json()
  const { data, success } = DiaryEntrySchema.safeParse(body)
  
  if (success) {
    const { numAffected } = await diaryEntriesDb().updateAsync({ _id: id, _userId }, { ...data, _id: id, _userId })

    if (numAffected > 0) {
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
  const { _userId } = await verifyToken(getJwtHeader(request))
  if (!_userId) return Response.json({ message: 'Unauthorized' }, { status: 401 })

  const { id } = await context.params
  const numRemoved = await diaryEntriesDb().removeAsync({ _id: id, _userId }, {})

  if (numRemoved > 0) {
    return new Response(null, { status: 204 })
  }
  return Response.json(
    { message: 'The given Diary entry id cannot be found.' },
    { status: 404 }
  )
}
