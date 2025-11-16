import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Search, Edit, Trash2 } from "lucide-react";
import StatusBadge from "@/components/shared/StatusBadge";
import { motion } from "framer-motion";
import { useAccounts } from "@/hooks/useAccounts";

const accountTypeColors: Record<string, string> = {
  Asset: "text-primary",
  Liability: "text-destructive",
  Equity: "text-secondary",
  Income: "text-success",
  Expense: "text-warning",
};

export default function ChartOfAccounts() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedType, setSelectedType] = useState<string>("All");
  const { data: accounts = [], isLoading } = useAccounts();

  const filteredAccounts = accounts.filter((account) => {
    const matchesSearch =
      account.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      account.code.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = selectedType === "All" || account.type === selectedType;
    return matchesSearch && matchesType;
  });

  if (isLoading) {
    return <div className="flex items-center justify-center h-full">Loading accounts...</div>;
  }

  const accountTypes = ["All", "Asset", "Liability", "Equity", "Income", "Expense"];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Chart of Accounts</h1>
          <p className="text-muted-foreground mt-1">Manage your account structure</p>
        </div>
        <Button className="bg-primary hover:bg-primary/90">
          <Plus className="h-4 w-4 mr-2" />
          New Account
        </Button>
      </div>

      <Card>
        <CardHeader>
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by account name or code..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex gap-2 flex-wrap">
              {accountTypes.map((type) => (
                <Button
                  key={type}
                  variant={selectedType === type ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedType(type)}
                  className={selectedType === type ? "bg-primary" : ""}
                >
                  {type}
                </Button>
              ))}
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Code</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Account Name</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Type</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Category</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Status</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredAccounts.map((account, index) => (
                  <motion.tr
                    key={account.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="border-b border-border hover:bg-muted/50 transition-colors"
                  >
                    <td className="py-3 px-4 text-sm font-mono font-medium text-foreground">{account.code}</td>
                    <td className="py-3 px-4 text-sm text-foreground">{account.name}</td>
                    <td className="py-3 px-4">
                      <span className={`text-sm font-medium ${accountTypeColors[account.type]}`}>
                        {account.type}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-sm text-muted-foreground">{account.category}</td>
                    <td className="py-3 px-4">
                      <StatusBadge status={account.status} />
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex gap-2">
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive hover:text-destructive">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredAccounts.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No accounts found matching your criteria</p>
            </div>
          )}
        </CardContent>
      </Card>

            <div className="grid grid-cols-1 md:grid-cols-6 gap-2 mb-6">
        {["All", "Asset", "Liability", "Equity", "Income", "Expense"].map((type) => {
          const count = accounts.filter((a) => a.type === type).length;
          return (
            <Card key={type} className="border-border">
              <CardContent className="p-3">
                <div className="text-lg font-bold text-primary">{count}</div>
                <div className="text-xs text-muted-foreground">{type}</div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
