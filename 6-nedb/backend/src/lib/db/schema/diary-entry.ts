import Datastore from '@seald-io/nedb';
import { z } from 'zod';

export function generateId() {
  return `_${Math.round(Math.random() * 100000000)}`
}

export const DiaryEntrySchema = z.object({
  _id: z.string().optional(),
  title: z.coerce.string(),
  text: z.string().default(""),
  date: z.string().nullable(),
})

export type DiaryEntry = z.infer<typeof DiaryEntrySchema>
/*
const diaryEntries: DiaryEntry[] = [
    {
        _id: "_59274223",
        title: "A Quiet Day of Reflection",
        text: "Today was a calm and productive day, filled with small moments that reminded me to appreciate the progress I am making.",
        date: new Date().toISOString(),
    },
]
*/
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