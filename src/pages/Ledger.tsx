import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Download } from "lucide-react";
import { useAccounts } from "@/hooks/useAccounts";
import { useVouchers } from "@/hooks/useVouchers";

export default function Ledger() {
  const [selectedAccount, setSelectedAccount] = useState("");
  const [startDate, setStartDate] = useState("2024-01-01");
  const [endDate, setEndDate] = useState("2024-12-31");
  const { data: accounts = [] } = useAccounts();
  const { data: vouchers = [] } = useVouchers();

  // Transform journal entries into ledger format
  const mockLedgerEntries = vouchers.flatMap((v: any) =>
    (v.journal_entries || []).map((entry: any) => ({
      id: entry.id,
      date: v.voucher_date,
      voucherNumber: v.voucher_number,
      description: entry.narration,
      debit: entry.debit || 0,
      credit: entry.credit || 0,
      balance: (entry.debit || 0) - (entry.credit || 0),
    }))
  ).filter((entry) =>
    entry.date >= startDate && entry.date <= endDate
  );

  const openingBalance = 0;
  const closingBalance = mockLedgerEntries[mockLedgerEntries.length - 1]?.balance || 0;
  const totalDebit = mockLedgerEntries.reduce((sum, e) => sum + e.debit, 0);
  const totalCredit = mockLedgerEntries.reduce((sum, e) => sum + e.credit, 0);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Ledger</h1>
          <p className="text-muted-foreground mt-1">View account-wise transaction history</p>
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
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label>Account</Label>
              <Select value={selectedAccount} onValueChange={setSelectedAccount}>
                <SelectTrigger>
                  <SelectValue placeholder="Select account" />
                </SelectTrigger>
                <SelectContent className="bg-popover">
                  {accounts.map((account) => (
                    <SelectItem key={account.id} value={account.id}>
                      {account.code} - {account.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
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

      {selectedAccount && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card>
              <CardContent className="p-6">
                <div className="text-sm text-muted-foreground">Opening Balance</div>
                <div className="text-2xl font-bold text-foreground mt-1">${openingBalance.toLocaleString()}</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="text-sm text-muted-foreground">Total Transactions</div>
                <div className="text-2xl font-bold text-primary mt-1">{mockLedgerEntries.length}</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <div className="text-sm text-muted-foreground">Closing Balance</div>
                <div className="text-2xl font-bold text-foreground mt-1">${closingBalance.toLocaleString()}</div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Transaction History</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Date</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Voucher #</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Description</th>
                      <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground">Debit</th>
                      <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground">Credit</th>
                      <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground">Balance</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-border bg-muted/30">
                      <td colSpan={5} className="py-3 px-4 text-sm font-medium text-foreground">
                        Opening Balance
                      </td>
                      <td className="py-3 px-4 text-sm font-bold text-right text-foreground">
                        ${openingBalance.toLocaleString()}
                      </td>
                    </tr>
                    {mockLedgerEntries.map((entry) => (
                      <tr key={entry.id} className="border-b border-border hover:bg-muted/50 transition-colors">
                        <td className="py-3 px-4 text-sm text-muted-foreground">
                          {new Date(entry.date).toLocaleDateString()}
                        </td>
                        <td className="py-3 px-4 text-sm font-mono text-foreground">{entry.voucherNumber}</td>
                        <td className="py-3 px-4 text-sm text-muted-foreground">{entry.description}</td>
                        <td className="py-3 px-4 text-sm text-right text-success font-medium">
                          {entry.debit > 0 ? `$${entry.debit.toLocaleString()}` : "-"}
                        </td>
                        <td className="py-3 px-4 text-sm text-right text-destructive font-medium">
                          {entry.credit > 0 ? `$${entry.credit.toLocaleString()}` : "-"}
                        </td>
                        <td className="py-3 px-4 text-sm text-right font-bold text-foreground">
                          ${entry.balance.toLocaleString()}
                        </td>
                      </tr>
                    ))}
                    <tr className="border-t-2 border-border bg-muted/30 font-bold">
                      <td colSpan={3} className="py-3 px-4 text-sm text-foreground">
                        Closing Balance
                      </td>
                      <td className="py-3 px-4 text-sm text-right text-success">${totalDebit.toLocaleString()}</td>
                      <td className="py-3 px-4 text-sm text-right text-destructive">${totalCredit.toLocaleString()}</td>
                      <td className="py-3 px-4 text-sm text-right text-foreground">${closingBalance.toLocaleString()}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </>
      )}

      {!selectedAccount && (
        <Card>
          <CardContent className="p-12 text-center">
            <p className="text-muted-foreground">Please select an account to view the ledger</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
