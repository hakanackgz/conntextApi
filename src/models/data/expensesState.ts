import { Category } from './categoriesState';

interface Expense {
  date: string;
  category: Category;
  amount: string;
  title: string;
  message: string;
}

interface ExpensesState {
  expenses: Expense[];
}

export type { Expense, ExpensesState };
