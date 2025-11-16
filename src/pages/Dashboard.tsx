import SummaryCard from "@/components/dashboard/SummaryCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Folder, FileText, TrendingDown, TrendingUp, Plus } from "lucide-react";
import StatusBadge from "@/components/shared/StatusBadge";
import { useNavigate } from "react-router-dom";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { useProjects } from "@/hooks/useProjects";
import { useVouchers } from "@/hooks/useVouchers";

const CHART_COLORS = ["hsl(var(--chart-1))", "hsl(var(--chart-2))", "hsl(var(--chart-3))", "hsl(var(--chart-4))"];

export default function Dashboard() {
  const navigate = useNavigate();
  const { data: projects = [], isLoading: projectsLoading } = useProjects();
  const { data: vouchers = [], isLoading: vouchersLoading } = useVouchers();

  const totalProjects = projects.length;
  const totalVouchers = vouchers.length;
  const totalExpenses = vouchers
    .reduce((sum, v) => sum + (v.totalDebit || 0), 0);
  const totalIncome = vouchers
    .reduce((sum, v) => sum + (v.totalCredit || 0), 0);

  const projectBudgetData = projects.map((p) => ({
    name: p.code,
    budget: p.budget,
  }));

  const voucherTypeData = [
    { name: "Payments", value: vouchers.length },
    { name: "Receipts", value: Math.floor(vouchers.length * 0.4) },
    { name: "Journal", value: Math.floor(vouchers.length * 0.3) },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
          <p className="text-muted-foreground mt-1">Welcome to your financial overview</p>
        </div>
        <Button onClick={() => navigate("/vouchers/new")} className="bg-primary hover:bg-primary/90">
          <Plus className="h-4 w-4 mr-2" />
          New Voucher
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <SummaryCard
          title="Total Projects"
          value={totalProjects}
          icon={Folder}
          color="primary"
          trend={{ value: "+2 this month", positive: true }}
        />
        <SummaryCard
          title="Total Vouchers"
          value={totalVouchers}
          icon={FileText}
          color="secondary"
          trend={{ value: "+4 this week", positive: true }}
        />
        <SummaryCard
          title="Total Expenses"
          value={`$${totalExpenses.toLocaleString()}`}
          icon={TrendingDown}
          color="warning"
          trend={{ value: "+12% from last month", positive: false }}
        />
        <SummaryCard
          title="Total Income"
          value={`$${totalIncome.toLocaleString()}`}
          icon={TrendingUp}
          color="success"
          trend={{ value: "+8% from last month", positive: true }}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Project Budgets</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={projectBudgetData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" />
                <YAxis stroke="hsl(var(--muted-foreground))" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--popover))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "0.5rem",
                  }}
                />
                <Bar dataKey="budget" fill="hsl(var(--primary))" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Voucher Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={voucherTypeData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={(entry) => entry.name}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {voucherTypeData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={CHART_COLORS[index % CHART_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--popover))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "0.5rem",
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Recent Vouchers</CardTitle>
          <Button variant="outline" size="sm" onClick={() => navigate("/vouchers")}>
            View All
          </Button>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Voucher #</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Date</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Description</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Amount</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Status</th>
                </tr>
              </thead>
              <tbody>
                {vouchers.slice(0, 5).map((voucher) => (
                  <tr key={voucher.id} className="border-b border-border hover:bg-muted/50 transition-colors">
                    <td className="py-3 px-4 text-sm font-medium text-foreground">{voucher.voucher_number}</td>
                    <td className="py-3 px-4 text-sm text-muted-foreground">
                      {new Date(voucher.voucher_date).toLocaleDateString()}
                    </td>
                    <td className="py-3 px-4 text-sm text-foreground">{voucher.description || "N/A"}</td>
                    <td className="py-3 px-4 text-sm font-medium text-foreground">
                      ${(voucher.totalDebit || 0).toLocaleString()}
                    </td>
                    <td className="py-3 px-4">
                      <StatusBadge status={voucher.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
