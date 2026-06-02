export type Category = "Food" | "Transport" | "Shopping" | "Bills" | "Entertainment" | "Other";

export const CATEGORIES: Category[] = ["Food", "Transport", "Shopping", "Bills", "Entertainment", "Other"];

export const CATEGORY_COLORS: Record<Category, string> = {
  Food: "oklch(0.7 0.18 50)",
  Transport: "oklch(0.65 0.18 240)",
  Shopping: "oklch(0.65 0.2 330)",
  Bills: "oklch(0.6 0.2 25)",
  Entertainment: "oklch(0.7 0.18 290)",
  Other: "oklch(0.6 0.05 200)",
};

export interface Expense {
  id: string;
  title: string;
  amount: number;
  category: Category;
  date: string; // YYYY-MM-DD
  note?: string;
}

const KEY = "expense-tracker:v1";

export function loadExpenses(): Expense[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return [];
    return JSON.parse(raw) as Expense[];
  } catch {
    return [];
  }
}

export function saveExpenses(items: Expense[]) {
  if (typeof window === "undefined") return;
  localStorage.setItem(KEY, JSON.stringify(items));
}

export function formatCurrency(n: number) {
  return new Intl.NumberFormat(undefined, { style: "currency", currency: "USD" }).format(n);
}

export function todayISO() {
  const d = new Date();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${m}-${day}`;
}