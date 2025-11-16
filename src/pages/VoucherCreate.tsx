import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Plus, Trash2, Save, Send, ArrowLeft, Upload } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { useProjects } from "@/hooks/useProjects";
import { useAccounts } from "@/hooks/useAccounts";

interface JournalEntry {
  id: string;
  accountId: string;
  debit: string;
  credit: string;
  narration: string;
}

export default function VoucherCreate() {
  const navigate = useNavigate();
  const { data: projects = [] } = useProjects();
  const { data: accounts = [] } = useAccounts();
  const [voucherType, setVoucherType] = useState("Payment");
  const [projectId, setProjectId] = useState("");
  const [subProjectId, setSubProjectId] = useState("");
  const [entries, setEntries] = useState<JournalEntry[]>([
    { id: "1", accountId: "", debit: "", credit: "", narration: "" },
    { id: "2", accountId: "", debit: "", credit: "", narration: "" },
  ]);

  const addEntry = () => {
    setEntries([
      ...entries,
      { id: Date.now().toString(), accountId: "", debit: "", credit: "", narration: "" },
    ]);
  };

  const removeEntry = (id: string) => {
    if (entries.length > 2) {
      setEntries(entries.filter((e) => e.id !== id));
    }
  };

  const updateEntry = (id: string, field: keyof JournalEntry, value: string) => {
    setEntries(entries.map((e) => (e.id === id ? { ...e, [field]: value } : e)));
  };

  const totalDebit = entries.reduce((sum, e) => sum + (parseFloat(e.debit) || 0), 0);
  const totalCredit = entries.reduce((sum, e) => sum + (parseFloat(e.credit) || 0), 0);
  const isBalanced = totalDebit === totalCredit && totalDebit > 0;

  const handleSaveDraft = () => {
    toast.success("Voucher saved as draft");
    navigate("/vouchers");
  };

  const handleSubmit = () => {
    if (!isBalanced) {
      toast.error("Debit and Credit must be equal and greater than zero");
      return;
    }
    toast.success("Voucher submitted successfully");
    navigate("/vouchers");
  };

  const availableSubProjects: any[] = [];

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => navigate("/vouchers")}>
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div>
          <h1 className="text-3xl font-bold text-foreground">Create New Voucher</h1>
          <p className="text-muted-foreground mt-1">Fill in the details below</p>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="grid grid-cols-1 lg:grid-cols-3 gap-6"
      >
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Voucher Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="voucherDate">Voucher Date</Label>
                  <Input id="voucherDate" type="date" defaultValue={new Date().toISOString().split("T")[0]} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="voucherNumber">Voucher Number</Label>
                  <Input id="voucherNumber" defaultValue="JV-2024-AUTO" disabled className="bg-muted" />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="voucherType">Voucher Type</Label>
                <Select value={voucherType} onValueChange={setVoucherType}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-popover">
                    <SelectItem value="Payment">Payment</SelectItem>
                    <SelectItem value="Receipt">Receipt</SelectItem>
                    <SelectItem value="Journal">Journal</SelectItem>
                    <SelectItem value="Contra">Contra</SelectItem>
                    <SelectItem value="Purchase">Purchase</SelectItem>
                    <SelectItem value="Sales">Sales</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="project">Project</Label>
                  <Select value={projectId} onValueChange={(value) => { setProjectId(value); setSubProjectId(""); }}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select project" />
                    </SelectTrigger>
                    <SelectContent className="bg-popover">
                      {projects.map((project) => (
                        <SelectItem key={project.id} value={project.id}>
                          {project.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="subProject">Sub-Project (Optional)</Label>
                  <Select value={subProjectId} onValueChange={setSubProjectId} disabled={!projectId}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select sub-project" />
                    </SelectTrigger>
                    <SelectContent className="bg-popover">
                      {availableSubProjects.map((subProject) => (
                        <SelectItem key={subProject.id} value={subProject.id}>
                          {subProject.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="preparedBy">Prepared By</Label>
                  <Input id="preparedBy" placeholder="Enter name" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="approvedBy">Approved By (Optional)</Label>
                  <Input id="approvedBy" placeholder="Enter name" />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea id="description" placeholder="Enter voucher description" rows={3} />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Journal Entries</CardTitle>
              <Button onClick={addEntry} size="sm" variant="outline">
                <Plus className="h-4 w-4 mr-2" />
                Add Line
              </Button>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left py-2 px-2 text-sm font-medium text-muted-foreground">Account</th>
                      <th className="text-left py-2 px-2 text-sm font-medium text-muted-foreground w-32">Debit</th>
                      <th className="text-left py-2 px-2 text-sm font-medium text-muted-foreground w-32">Credit</th>
                      <th className="text-left py-2 px-2 text-sm font-medium text-muted-foreground">Narration</th>
                      <th className="w-16"></th>
                    </tr>
                  </thead>
                  <tbody>
                    {entries.map((entry, index) => (
                      <motion.tr
                        key={entry.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.05 }}
                        className="border-b border-border"
                      >
                        <td className="py-2 px-2">
                          <Select
                            value={entry.accountId}
                            onValueChange={(value) => updateEntry(entry.id, "accountId", value)}
                          >
                            <SelectTrigger className="h-9">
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
                        </td>
                        <td className="py-2 px-2">
                          <Input
                            type="number"
                            value={entry.debit}
                            onChange={(e) => updateEntry(entry.id, "debit", e.target.value)}
                            placeholder="0.00"
                            className="h-9 bg-success/5"
                          />
                        </td>
                        <td className="py-2 px-2">
                          <Input
                            type="number"
                            value={entry.credit}
                            onChange={(e) => updateEntry(entry.id, "credit", e.target.value)}
                            placeholder="0.00"
                            className="h-9 bg-destructive/5"
                          />
                        </td>
                        <td className="py-2 px-2">
                          <Input
                            value={entry.narration}
                            onChange={(e) => updateEntry(entry.id, "narration", e.target.value)}
                            placeholder="Enter narration"
                            className="h-9"
                          />
                        </td>
                        <td className="py-2 px-2">
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => removeEntry(entry.id)}
                            disabled={entries.length <= 2}
                            className="h-8 w-8 text-destructive hover:text-destructive"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr className="border-t-2 border-border font-bold">
                      <td className="py-3 px-2 text-sm text-foreground">Total</td>
                      <td className="py-3 px-2 text-sm text-success">${totalDebit.toFixed(2)}</td>
                      <td className="py-3 px-2 text-sm text-destructive">${totalCredit.toFixed(2)}</td>
                      <td className="py-3 px-2 text-sm">
                        {isBalanced ? (
                          <span className="text-success">✓ Balanced</span>
                        ) : (
                          <span className="text-destructive">✗ Not balanced</span>
                        )}
                      </td>
                      <td></td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Attachments</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary transition-colors cursor-pointer">
                <Upload className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                <p className="text-sm text-muted-foreground mb-2">Drag & drop files here</p>
                <p className="text-xs text-muted-foreground mb-4">or click to browse</p>
                <Button variant="outline" size="sm">
                  Select Files
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Total Debit:</span>
                <span className="font-medium text-success">${totalDebit.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Total Credit:</span>
                <span className="font-medium text-destructive">${totalCredit.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm pt-2 border-t border-border">
                <span className="text-muted-foreground">Difference:</span>
                <span className={`font-medium ${isBalanced ? "text-success" : "text-destructive"}`}>
                  ${Math.abs(totalDebit - totalCredit).toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Status:</span>
                <span className={`font-medium ${isBalanced ? "text-success" : "text-warning"}`}>
                  {isBalanced ? "Ready to submit" : "Draft"}
                </span>
              </div>
            </CardContent>
          </Card>

          <div className="space-y-3">
            <Button onClick={handleSubmit} disabled={!isBalanced} className="w-full bg-primary hover:bg-primary/90">
              <Send className="h-4 w-4 mr-2" />
              Submit Voucher
            </Button>
            <Button onClick={handleSaveDraft} variant="outline" className="w-full">
              <Save className="h-4 w-4 mr-2" />
              Save as Draft
            </Button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
