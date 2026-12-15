import { initializeDiaryEntriesDb, diaryEntriesDb } from '../schema/diary-entry'

export async function initializeData() {
  await initializeDiaryEntriesDb()

  const dbEmpty = (await diaryEntriesDb().countAsync({})) === 0

  if (dbEmpty) {
    // add initial data
    await diaryEntriesDb().insertAsync(
      {
          title: "A Quiet Day of Reflection",
          text: "Today was a calm and productive day, filled with small moments that reminded me to appreciate the progress I am making.",
          date: new Date().toISOString(),
      })
  }
}