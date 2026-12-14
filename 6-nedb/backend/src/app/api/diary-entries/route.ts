import { NextRequest } from 'next/server'
import { diaryEntriesDb, DiaryEntrySchema, generateId } from '@/lib/db/schema/diary-entry'

/**
 * GET: api/diary-entries
 * 
 * @returns Returns all Diary entries stored in the database with status code 200, if succeeded.
 */
export async function GET() {
  const diaryEntriesInDb = diaryEntriesDb().findAsync({ })
  return Response.json(diaryEntriesInDb)
}


/**
 * POST: api/diary-entries
 * 
 * @returns Returns the created Diary entry with status code 201, if succeeded.
 */
export async function POST(request: NextRequest) {
  const diaryEntriesInDb = diaryEntriesDb()
  const newDiaryEntry = await request.json()
  const { data, success } = DiaryEntrySchema.safeParse(newDiaryEntry)

  if (success) {
    data._id = generateId()
    diaryEntriesInDb.push(data)
    return Response.json(data, { status: 201 })
  }
  else {
    return Response.json({ message: 'Invalid DTO format' }, { status: 400 })
  }
}