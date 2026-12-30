import bcrypt from 'bcryptjs'
import { initializeDiaryEntriesDb, diaryEntriesDb } from '../schema/diary-entry'
import { initializeUserDb, userDb } from '../schema/user'

export async function initializeData() {
  await initializeDiaryEntriesDb()
  await initializeUserDb()

  const dbEmpty = (await userDb().countAsync({})) === 0

  if (dbEmpty) {
    // add initial data
    const admin = await userDb().insertAsync(
      {
        email: 'admin@example.com',
        passwordHash: bcrypt.hashSync('$user1234'),
      })

    await diaryEntriesDb().insertAsync(
      {
          _userId: admin._id,
          title: "A Quiet Day of Reflection",
          text: "Today was a calm and productive day, filled with small moments that reminded me to appreciate the progress I am making.",
          date: new Date().toISOString(),
      })
  }
}