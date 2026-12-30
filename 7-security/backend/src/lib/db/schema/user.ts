import Datastore from '@seald-io/nedb'
import { z } from 'zod'

// DB schema / settings
export const UserSchema = z.object({
  _id: z.string().optional(),
  email: z.string(),
  passwordHash: z.string(),
})

// Model type
export type User = z.infer<typeof UserSchema>

let nedb: Datastore<User> | null = null

export function userDb() {
  if (!nedb) {
    nedb = new Datastore({
      filename: './data/user.db',
      autoload: true,
    })
  }
  return nedb
}

export async function initializeUserDb() {
  await userDb().autoloadPromise
  // add indexes
  await userDb().ensureIndexAsync({ fieldName: 'email', unique: true })
}