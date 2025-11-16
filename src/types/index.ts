export interface Project {
  id: string;
  name: string;
  description: string;
  sub_project_id?: number;
  status?: "Planned" | "In Progress" | "Completed" | "On Hold";
}

export type CreateProjectInput = Omit<Project, "id">;

export interface SubProject {
  id: string;
  name: string;
  code: string;
  projectId: string;
  budget: number;
  description: string;
  spent: number;
}

export interface Account {
  id: string;
  name: string;
  code: string;
  type: "Asset" | "Liability" | "Equity" | "Income" | "Expense";
  category: string;
  status: "active" | "inactive";
}

export interface VoucherEntry {
  id: string;
  accountId: string;
  accountName: string;
  debit: number;
  credit: number;
  narration: string;
}

export interface Voucher {
  id: string;
  voucher_number: string;
  voucher_date: string;
  type?: string;
  project_id?: string;
  sub_project_id?: string;
  description?: string;
  status: "draft" | "posted";
  journal_entries?: VoucherEntry[];
  prepared_by?: string;
  approved_by?: string;
  totalDebit?: number;
  totalCredit?: number;
  // Legacy fields for backward compatibility
  number?: string;
  date?: string;
  projectId?: string;
  projectName?: string;
  subProjectId?: string;
  subProjectName?: string;
  donor?: string;
  preparedBy?: string;
  approvedBy?: string;
  entries?: VoucherEntry[];
  attachments?: string[];
}

export interface LedgerEntry {
  id: string;
  date: string;
  voucherNumber: string;
  description: string;
  debit: number;
  credit: number;
  balance: number;
}

export interface TrialBalanceEntry {
  accountName: string;
  debit: number;
  credit: number;
}
