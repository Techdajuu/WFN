import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Download } from "lucide-react";
import { useState } from "react";

export default function TrialBalance() {
  const [startDate, setStartDate] = useState("2024-01-01");
  const [endDate, setEndDate] = useState("2024-12-31");

  const trialBalanceData = [
    { accountName: "Cash at Bank", accountCode: "1001", debit: 245000, credit: 0 },
    { accountName: "Petty Cash", accountCode: "1002", debit: 5000, credit: 0 },
    { accountName: "Office Equipment", accountCode: "1501", debit: 50000, credit: 0 },
    { accountName: "Vehicles", accountCode: "1502", debit: 100000, credit: 0 },
    { accountName: "Accounts Payable", accountCode: "2001", debit: 0, credit: 25000 },
    { accountName: "Salaries Payable", accountCode: "2101", debit: 0, credit: 15000 },
    { accountName: "Donor Funds", accountCode: "3001", debit: 0, credit: 250000 },
    { accountName: "Grant Income", accountCode: "4001", debit: 0, credit: 100000 },
    { accountName: "Salaries Expense", accountCode: "5001", debit: 50000, credit: 0 },
    { accountName: "Training Expense", accountCode: "5201", debit: 35000, credit: 0 },
    { accountName: "Travel Expense", accountCode: "5202", debit: 15000, credit: 0 },
  ];

  const totalDebit = trialBalanceData.reduce((sum, item) => sum + item.debit, 0);
  const totalCredit = trialBalanceData.reduce((sum, item) => sum + item.credit, 0);
  const isBalanced = totalDebit === totalCredit;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Trial Balance</h1>
          <p className="text-muted-foreground mt-1">Summary of all ledger balances</p>
        </div>
        <Button variant="outline">
          <Download className="h-4 w-4 mr-2" />
          Export PDF
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Filters</CardTitle>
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

      <Card>
        <CardHeader className="bg-muted/30">
          <div className="text-center">
            <h2 className="text-xl font-bold text-foreground">NGO Accounting System</h2>
            <p className="text-sm text-muted-foreground mt-1">
              Trial Balance as of {new Date(endDate).toLocaleDateString()}
            </p>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-muted/50">
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Account Code</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Account Name</th>
                  <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground">Debit</th>
                  <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground">Credit</th>
                </tr>
              </thead>
              <tbody>
                {trialBalanceData.map((item, index) => (
                  <tr
                    key={index}
                    className={`border-b border-border hover:bg-muted/30 transition-colors ${
                      item.debit !== 0 && item.credit !== 0 ? "bg-warning/10" : ""
                    }`}
                  >
                    <td className="py-3 px-4 text-sm font-mono text-muted-foreground">{item.accountCode}</td>
                    <td className="py-3 px-4 text-sm font-medium text-foreground">{item.accountName}</td>
                    <td className="py-3 px-4 text-sm text-right text-success font-medium">
                      {item.debit > 0 ? `$${item.debit.toLocaleString()}` : "-"}
                    </td>
                    <td className="py-3 px-4 text-sm text-right text-destructive font-medium">
                      {item.credit > 0 ? `$${item.credit.toLocaleString()}` : "-"}
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="border-t-2 border-border bg-muted/50 font-bold">
                  <td colSpan={2} className="py-4 px-4 text-sm text-foreground">
                    Total
                  </td>
                  <td className="py-4 px-4 text-sm text-right text-success">${totalDebit.toLocaleString()}</td>
                  <td className="py-4 px-4 text-sm text-right text-destructive">${totalCredit.toLocaleString()}</td>
                </tr>
                <tr className="border-t border-border bg-muted/30">
                  <td colSpan={2} className="py-4 px-4 text-sm font-medium text-foreground">
                    Difference
                  </td>
                  <td colSpan={2} className="py-4 px-4 text-sm text-right">
                    <span className={`font-bold ${isBalanced ? "text-success" : "text-destructive"}`}>
                      ${Math.abs(totalDebit - totalCredit).toLocaleString()}
                      {isBalanced && " ✓"}
                    </span>
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </CardContent>
      </Card>

      {isBalanced ? (
        <Card className="border-success bg-success/5">
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 rounded-full bg-success/20 flex items-center justify-center">
                <span className="text-2xl">✓</span>
              </div>
              <div>
                <h3 className="font-semibold text-success">Trial Balance is Balanced</h3>
                <p className="text-sm text-muted-foreground">All debit and credit entries are equal</p>
              </div>
            </div>
          </CardContent>
        </Card>
      ) : (
        <Card className="border-destructive bg-destructive/5">
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 rounded-full bg-destructive/20 flex items-center justify-center">
                <span className="text-2xl">✗</span>
              </div>
              <div>
                <h3 className="font-semibold text-destructive">Trial Balance is Not Balanced</h3>
                <p className="text-sm text-muted-foreground">
                  Difference of ${Math.abs(totalDebit - totalCredit).toLocaleString()} detected
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
