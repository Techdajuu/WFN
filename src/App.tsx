import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import MainLayout from "./components/layout/MainLayout";
import Dashboard from "./pages/Dashboard";
import ChartOfAccounts from "./pages/ChartOfAccounts";
import Projects from "./pages/Projects";
import SubProjects from "./pages/SubProjects";
import JournalVouchers from "./pages/JournalVouchers";
import VoucherCreate from "./pages/VoucherCreate";
import Ledger from "./pages/Ledger";
import TrialBalance from "./pages/TrialBalance";
import IncomeExpenditure from "./pages/IncomeExpenditure";
import BalanceSheet from "./pages/BalanceSheet";
import ProjectReports from "./pages/ProjectReports";
import DonorReports from "./pages/DonorReports";
import Settings from "./pages/Settings";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<MainLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="chart-of-accounts" element={<ChartOfAccounts />} />
            <Route path="projects" element={<Projects />} />
            <Route path="sub-projects" element={<SubProjects />} />
            <Route path="vouchers" element={<JournalVouchers />} />
            <Route path="vouchers/new" element={<VoucherCreate />} />
            <Route path="ledger" element={<Ledger />} />
            <Route path="trial-balance" element={<TrialBalance />} />
            <Route path="income-expenditure" element={<IncomeExpenditure />} />
            <Route path="balance-sheet" element={<BalanceSheet />} />
            <Route path="project-reports" element={<ProjectReports />} />
            <Route path="donor-reports" element={<DonorReports />} />
            <Route path="settings" element={<Settings />} />
          </Route>
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
