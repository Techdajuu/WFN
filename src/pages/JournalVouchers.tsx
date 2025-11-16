import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Search, Edit, Eye, Trash2 } from "lucide-react";
import StatusBadge from "@/components/shared/StatusBadge";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useVouchers } from "@/hooks/useVouchers";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function JournalVouchers() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState<string>("All");
  const { data: vouchers = [], isLoading } = useVouchers();

  const filteredVouchers = vouchers.filter((voucher) => {
    const matchesSearch =
      voucher.voucher_number.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (voucher.description || "").toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = selectedStatus === "All" || voucher.status === selectedStatus;
    return matchesSearch && matchesStatus;
  });

  if (isLoading) {
    return <div className="flex items-center justify-center h-full">Loading vouchers...</div>;
  }

  const statuses = ["All", "draft", "posted"];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Journal Vouchers</h1>
          <p className="text-muted-foreground mt-1">Manage all financial transactions</p>
        </div>
        <Button onClick={() => navigate("/vouchers/new")} className="bg-primary hover:bg-primary/90">
          <Plus className="h-4 w-4 mr-2" />
          New Voucher
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <Card className="border-border">
          <CardContent className="p-4">
            <div className="text-3xl font-bold text-foreground">{vouchers.length}</div>
            <div className="text-sm text-muted-foreground mt-1">Total Vouchers</div>
          </CardContent>
        </Card>
        <Card className="border-border">
          <CardContent className="p-4">
            <div className="text-3xl font-bold text-success">
              {vouchers.filter((v) => v.status === "posted").length}
            </div>
            <div className="text-sm text-muted-foreground mt-1">Posted</div>
          </CardContent>
        </Card>
        <Card className="border-border">
          <CardContent className="p-4">
            <div className="text-3xl font-bold text-warning">
              {vouchers.filter((v) => v.status === "draft").length}
            </div>
            <div className="text-sm text-muted-foreground mt-1">Draft</div>
          </CardContent>
        </Card>
        <Card className="border-border">
          <CardContent className="p-4">
            <div className="text-3xl font-bold text-foreground">
              ${vouchers.reduce((sum, v) => sum + (v.totalDebit || 0), 0).toLocaleString()}
            </div>
            <div className="text-sm text-muted-foreground mt-1">Total Amount</div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by voucher number or description..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex gap-2">
              <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                <SelectTrigger className="w-[150px]">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent className="bg-popover">
                  {statuses.map((status) => (
                    <SelectItem key={status} value={status}>
                      {status}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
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
                  <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredVouchers.map((voucher, index) => (
                  <motion.tr
                    key={voucher.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="border-b border-border hover:bg-muted/50 transition-colors"
                  >
                    <td className="py-3 px-4 text-sm font-mono font-medium text-foreground">{voucher.voucher_number}</td>
                    <td className="py-3 px-4 text-sm text-muted-foreground">
                      {new Date(voucher.voucher_date).toLocaleDateString()}
                    </td>
                    <td className="py-3 px-4 text-sm text-muted-foreground max-w-xs truncate">
                      {voucher.description || "N/A"}
                    </td>
                    <td className="py-3 px-4 text-sm font-medium text-foreground">
                      ${(voucher.totalDebit || 0).toLocaleString()}
                    </td>
                    <td className="py-3 px-4">
                      <StatusBadge status={voucher.status} />
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex gap-2">
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <Eye className="h-4 w-4" />
                        </Button>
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

          {filteredVouchers.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No vouchers found matching your criteria</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
