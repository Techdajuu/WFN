import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Download } from "lucide-react";
import { useState } from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";

export default function IncomeExpenditure() {
  const [startDate, setStartDate] = useState("2024-01-01");
  const [endDate, setEndDate] = useState("2024-12-31");

  const incomeData = [
    { account: "Grant Income", amount: 500000 },
    { account: "Donation Income", amount: 150000 },
    { account: "Interest Income", amount: 5000 },
  ];

  const expenditureData = [
    { account: "Salaries Expense", amount: 250000 },
    { account: "Training Expense", amount: 120000 },
    { account: "Travel Expense", amount: 45000 },
    { account: "Rent Expense", amount: 36000 },
    { account: "Utilities Expense", amount: 24000 },
    { account: "Office Supplies", amount: 15000 },
  ];

  const totalIncome = incomeData.reduce((sum, item) => sum + item.amount, 0);
  const totalExpenditure = expenditureData.reduce((sum, item) => sum + item.amount, 0);
  const netSurplus = totalIncome - totalExpenditure;

  const chartData = [
    { name: "Income", amount: totalIncome },
    { name: "Expenditure", amount: totalExpenditure },
    { name: "Net Surplus", amount: netSurplus },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Income & Expenditure</h1>
          <p className="text-muted-foreground mt-1">Statement of financial performance</p>
        </div>
        <Button variant="outline">
          <Download className="h-4 w-4 mr-2" />
          Export PDF
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Period</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Start Date</Label>
              <Input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label>End Date</Label>
              <Input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} />
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="border-border">
          <CardContent className="p-6">
            <div className="text-sm text-muted-foreground">Total Income</div>
            <div className="text-2xl font-bold text-success mt-1">${totalIncome.toLocaleString()}</div>
          </CardContent>
        </Card>
        <Card className="border-border">
          <CardContent className="p-6">
            <div className="text-sm text-muted-foreground">Total Expenditure</div>
            <div className="text-2xl font-bold text-destructive mt-1">${totalExpenditure.toLocaleString()}</div>
          </CardContent>
        </Card>
        <Card className={`border-border ${netSurplus >= 0 ? "bg-success/5" : "bg-destructive/5"}`}>
          <CardContent className="p-6">
            <div className="text-sm text-muted-foreground">Net {netSurplus >= 0 ? "Surplus" : "Deficit"}</div>
            <div className={`text-2xl font-bold mt-1 ${netSurplus >= 0 ? "text-success" : "text-destructive"}`}>
              ${Math.abs(netSurplus).toLocaleString()}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Visual Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData}>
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
              <Legend />
              <Bar dataKey="amount" fill="hsl(var(--primary))" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader className="bg-success/5">
            <CardTitle className="text-success">Income</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Account</th>
                  <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground">Amount</th>
                </tr>
              </thead>
              <tbody>
                {incomeData.map((item, index) => (
                  <tr key={index} className="border-b border-border hover:bg-muted/30 transition-colors">
                    <td className="py-3 px-4 text-sm text-foreground">{item.account}</td>
                    <td className="py-3 px-4 text-sm text-right font-medium text-success">
                      ${item.amount.toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="border-t-2 border-border bg-success/10 font-bold">
                  <td className="py-4 px-4 text-sm text-foreground">Total Income</td>
                  <td className="py-4 px-4 text-sm text-right text-success">${totalIncome.toLocaleString()}</td>
                </tr>
              </tfoot>
            </table>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="bg-destructive/5">
            <CardTitle className="text-destructive">Expenditure</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Account</th>
                  <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground">Amount</th>
                </tr>
              </thead>
              <tbody>
                {expenditureData.map((item, index) => (
                  <tr key={index} className="border-b border-border hover:bg-muted/30 transition-colors">
                    <td className="py-3 px-4 text-sm text-foreground">{item.account}</td>
                    <td className="py-3 px-4 text-sm text-right font-medium text-destructive">
                      ${item.amount.toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="border-t-2 border-border bg-destructive/10 font-bold">
                  <td className="py-4 px-4 text-sm text-foreground">Total Expenditure</td>
                  <td className="py-4 px-4 text-sm text-right text-destructive">${totalExpenditure.toLocaleString()}</td>
                </tr>
              </tfoot>
            </table>
          </CardContent>
        </Card>
      </div>

      <Card className={netSurplus >= 0 ? "border-success bg-success/5" : "border-destructive bg-destructive/5"}>
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-foreground">
                Net {netSurplus >= 0 ? "Surplus" : "Deficit"}
              </h3>
              <p className="text-sm text-muted-foreground mt-1">
                For the period {new Date(startDate).toLocaleDateString()} to {new Date(endDate).toLocaleDateString()}
              </p>
            </div>
            <div className={`text-3xl font-bold ${netSurplus >= 0 ? "text-success" : "text-destructive"}`}>
              ${Math.abs(netSurplus).toLocaleString()}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
