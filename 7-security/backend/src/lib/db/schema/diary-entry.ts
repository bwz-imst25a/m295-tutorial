import Datastore from '@seald-io/nedb'
import { z } from 'zod'

export const DiaryEntrySchema = z.object({
  _id: z.string().optional(),
  _userId: z.string().optional(),
  title: z.coerce.string(),
  text: z.string().default(""),
  date: z.string().nullable(),
})

export type DiaryEntry = z.infer<typeof DiaryEntrySchema>

let nedb: Datastore<DiaryEntry> | null = null

export function diaryEntriesDb() {
  if (!nedb) {
    nedb = new Datastore({
      filename: './data/diary-entry.db',
      autoload: true,
    })
  }
  return nedb
}

export async function initializeDiaryEntriesDb() {
  await diaryEntriesDb().autoloadPromise
  // add indexes
}