import { NextRequest } from 'next/server'
import { diaryEntriesDb, DiaryEntrySchema } from '@/lib/db/schema/diary-entry'

/**
 * GET: api/diary-entries
 * 
 * @returns Returns all Diary entries stored in the database with status code 200, if succeeded.
 */
export async function GET() {
  const diaryEntriesInDb = await diaryEntriesDb().findAsync({ })
  return Response.json(diaryEntriesInDb)
}


/**
 * POST: api/diary-entries
 * 
 * @returns Returns the created Diary entry with status code 201, if succeeded.
 */
export async function POST(request: NextRequest) {
  const newDiaryEntry = await request.json()
  const { data, success } = DiaryEntrySchema.safeParse(newDiaryEntry)

  if (success) {
    const entryWithId = await diaryEntriesDb().insertAsync(data)
    return Response.json(entryWithId, { status: 201 })
  }
  else {
    return Response.json({ message: 'Invalid DTO format' }, { status: 400 })
  }
}