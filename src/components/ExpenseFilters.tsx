import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CATEGORIES } from "@/lib/expenses";

export interface Filters {
  search: string;
  category: string; // "all" or category
  from: string;
  to: string;
}

export const emptyFilters: Filters = { search: "", category: "all", from: "", to: "" };

export function ExpenseFilters({ value, onChange }: { value: Filters; onChange: (f: Filters) => void }) {
  const set = (patch: Partial<Filters>) => onChange({ ...value, ...patch });
  return (
    <div className="grid gap-3 md:grid-cols-5">
      <div className="md:col-span-2 grid gap-1.5">
        <Label htmlFor="search">Search title</Label>
        <Input id="search" value={value.search} onChange={(e) => set({ search: e.target.value })} placeholder="Search…" />
      </div>
      <div className="grid gap-1.5">
        <Label>Category</Label>
        <Select value={value.category} onValueChange={(v) => set({ category: v })}>
          <SelectTrigger><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All</SelectItem>
            {CATEGORIES.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}
          </SelectContent>
        </Select>
      </div>
      <div className="grid gap-1.5">
        <Label htmlFor="from">From</Label>
        <Input id="from" type="date" value={value.from} onChange={(e) => set({ from: e.target.value })} />
      </div>
      <div className="grid gap-1.5">
        <Label htmlFor="to">To</Label>
        <Input id="to" type="date" value={value.to} onChange={(e) => set({ to: e.target.value })} />
      </div>
      <div className="md:col-span-5 flex justify-end">
        <Button variant="ghost" size="sm" onClick={() => onChange(emptyFilters)}>Clear filters</Button>
      </div>
    </div>
  );
}