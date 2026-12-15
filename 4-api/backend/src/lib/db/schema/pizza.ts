export function generateId() {
  return `_${Math.round(Math.random() * 100000000)}`
}

export type Pizza = {
  _id?: string;
  title: string;
  ingredients: string;
}

const pizzas: Pizza[] = [
  {
    _id: "_59274223",
    title: "Margherita",
    ingredients: "tomatoes, mozzarella, basil, olive oil, salt",
  },
]

export function pizzaDb() { return pizzas }
