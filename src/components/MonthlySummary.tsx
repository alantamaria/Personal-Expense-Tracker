import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CATEGORIES, CATEGORY_COLORS, formatCurrency, type Expense } from "@/lib/expenses";

export function MonthlySummary({ expenses }: { expenses: Expense[] }) {
  const now = new Date();
  const ym = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
  const monthExpenses = expenses.filter((e) => e.date.startsWith(ym));
  const total = monthExpenses.reduce((s, e) => s + e.amount, 0);

  const byCat = CATEGORIES.map((c) => {
    const sum = monthExpenses.filter((e) => e.category === c).reduce((s, e) => s + e.amount, 0);
    return { category: c, sum, pct: total > 0 ? (sum / total) * 100 : 0 };
  }).filter((r) => r.sum > 0).sort((a, b) => b.sum - a.sum);

  return (
    <div className="grid gap-4 md:grid-cols-3">
      <Card className="md:col-span-1">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">This month</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-bold tracking-tight">{formatCurrency(total)}</div>
          <p className="text-xs text-muted-foreground mt-1">
            {monthExpenses.length} {monthExpenses.length === 1 ? "expense" : "expenses"}
          </p>
        </CardContent>
      </Card>

      <Card className="md:col-span-2">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">By category</CardTitle>
        </CardHeader>
        <CardContent>
          {byCat.length === 0 ? (
            <p className="text-sm text-muted-foreground">No expenses yet this month.</p>
          ) : (
            <div className="space-y-3">
              {byCat.map((r) => (
                <div key={r.category}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="flex items-center gap-2">
                      <span className="inline-block w-2.5 h-2.5 rounded-full" style={{ background: CATEGORY_COLORS[r.category] }} />
                      {r.category}
                    </span>
                    <span className="font-medium">{formatCurrency(r.sum)} · {r.pct.toFixed(1)}%</span>
                  </div>
                  <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                    <div className="h-full rounded-full" style={{ width: `${r.pct}%`, background: CATEGORY_COLORS[r.category] }} />
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}