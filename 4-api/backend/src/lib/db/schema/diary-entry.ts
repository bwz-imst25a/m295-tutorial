export function generateId() {
  return `_${Math.round(Math.random() * 100000000)}`
}

export type DiaryEntry = {
  _id?: string;
  title: string;
  text: string;
  date: string | null;
}

const diaryEntries: DiaryEntry[] = [
    {
        _id: "_59274223",
        title: "A Quiet Day of Reflection",
        text: "Today was a calm and productive day, filled with small moments that reminded me to appreciate the progress I am making.",
        date: new Date().toDateString(),
    },
]

export function diaryEntriesDb() {
    return diaryEntries
}