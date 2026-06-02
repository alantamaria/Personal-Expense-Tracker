import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { Wallet, Plus } from "lucide-react";
import { Toaster } from "@/components/ui/sonner";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { ExpenseForm } from "@/components/ExpenseForm";
import { ExpenseList } from "@/components/ExpenseList";
import { ExpenseFilters, emptyFilters, type Filters } from "@/components/ExpenseFilters";
import { MonthlySummary } from "@/components/MonthlySummary";
import { CategoryChart } from "@/components/CategoryChart";
import { loadExpenses, saveExpenses, type Expense } from "@/lib/expenses";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Expense Tracker — Track your spending" },
      { name: "description", content: "A simple personal expense tracker with monthly summaries and category breakdowns." },
      { property: "og:title", content: "Expense Tracker" },
      { property: "og:description", content: "Track your daily spending and see where your money goes." },
    ],
  }),
  component: Index,
});

function Index() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [filters, setFilters] = useState<Filters>(emptyFilters);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Expense | null>(null);

  useEffect(() => {
    setExpenses(loadExpenses());
  }, []);

  useEffect(() => {
    saveExpenses(expenses);
  }, [expenses]);

  const filtered = useMemo(() => {
    const { search, category, from, to } = filters;
    if (from && to && from > to) {
      // invalid range — handled by UI message below
      return [];
    }
    const s = search.trim().toLowerCase();
    return expenses
      .filter((e) => (category === "all" ? true : e.category === category))
      .filter((e) => (s ? e.title.toLowerCase().includes(s) : true))
      .filter((e) => (from ? e.date >= from : true))
      .filter((e) => (to ? e.date <= to : true))
      .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
  }, [expenses, filters]);

  const invalidRange = filters.from && filters.to && filters.from > filters.to;

  const handleSubmit = (data: Omit<Expense, "id"> & { id?: string }) => {
    if (data.id) {
      setExpenses((prev) => prev.map((e) => (e.id === data.id ? { ...e, ...data, id: data.id! } : e)));
      toast.success("Expense updated");
    } else {
      const id = (crypto?.randomUUID?.() ?? String(Date.now() + Math.random()));
      setExpenses((prev) => [{ ...data, id }, ...prev]);
      toast.success("Expense added");
    }
    setOpen(false);
    setEditing(null);
  };

  const handleDelete = (id: string) => {
    setExpenses((prev) => prev.filter((e) => e.id !== id));
    toast.success("Expense deleted");
  };

  const openEdit = (e: Expense) => {
    setEditing(e);
    setOpen(true);
  };

  return (
    <div className="min-h-screen bg-background">
      <Toaster position="top-right" />
      <header className="border-b bg-card/50 backdrop-blur sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-9 w-9 rounded-lg bg-primary text-primary-foreground grid place-items-center">
              <Wallet className="h-5 w-5" />
            </div>
            <div>
              <h1 className="font-semibold leading-tight">Expense Tracker</h1>
              <p className="text-xs text-muted-foreground">Know where your money goes</p>
            </div>
          </div>
          <Dialog open={open} onOpenChange={(o) => { setOpen(o); if (!o) setEditing(null); }}>
            <DialogTrigger asChild>
              <Button><Plus className="h-4 w-4 mr-1" /> Add expense</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>{editing ? "Edit expense" : "New expense"}</DialogTitle>
              </DialogHeader>
              <ExpenseForm initial={editing} onSubmit={handleSubmit} onCancel={() => { setOpen(false); setEditing(null); }} />
            </DialogContent>
          </Dialog>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-6 space-y-6">
        <MonthlySummary expenses={expenses} />

        <section className="rounded-lg border bg-card p-4">
          <ExpenseFilters value={filters} onChange={setFilters} />
          {invalidRange && (
            <p className="text-sm text-destructive mt-2">“From” date must be before “To” date.</p>
          )}
        </section>

        <section className="rounded-lg border bg-card p-4">
          <CategoryChart expenses={filtered} />
        </section>

        <ExpenseList expenses={filtered} onEdit={openEdit} onDelete={handleDelete} />
      </main>
    </div>
  );
}
