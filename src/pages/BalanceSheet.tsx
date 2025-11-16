import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";

export default function BalanceSheet() {
  const assetsData = {
    currentAssets: [
      { account: "Cash at Bank", amount: 245000 },
      { account: "Petty Cash", amount: 5000 },
      { account: "Accounts Receivable", amount: 35000 },
    ],
    fixedAssets: [
      { account: "Office Equipment", amount: 50000 },
      { account: "Vehicles", amount: 100000 },
      { account: "Furniture", amount: 25000 },
    ],
  };

  const liabilitiesData = {
    currentLiabilities: [
      { account: "Accounts Payable", amount: 25000 },
      { account: "Salaries Payable", amount: 15000 },
    ],
    longTermLiabilities: [
      { account: "Loan Payable", amount: 50000 },
    ],
  };

  const equityData = [
    { account: "Donor Funds", amount: 250000 },
    { account: "Retained Surplus", amount: 75000 },
    { account: "Current Year Surplus", amount: 45000 },
  ];

  const totalCurrentAssets = assetsData.currentAssets.reduce((sum, item) => sum + item.amount, 0);
  const totalFixedAssets = assetsData.fixedAssets.reduce((sum, item) => sum + item.amount, 0);
  const totalAssets = totalCurrentAssets + totalFixedAssets;

  const totalCurrentLiabilities = liabilitiesData.currentLiabilities.reduce((sum, item) => sum + item.amount, 0);
  const totalLongTermLiabilities = liabilitiesData.longTermLiabilities.reduce((sum, item) => sum + item.amount, 0);
  const totalLiabilities = totalCurrentLiabilities + totalLongTermLiabilities;

  const totalEquity = equityData.reduce((sum, item) => sum + item.amount, 0);
  const totalLiabilitiesAndEquity = totalLiabilities + totalEquity;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Balance Sheet</h1>
          <p className="text-muted-foreground mt-1">Statement of financial position</p>
        </div>
        <Button variant="outline">
          <Download className="h-4 w-4 mr-2" />
          Export PDF
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="border-border">
          <CardContent className="p-6">
            <div className="text-sm text-muted-foreground">Total Assets</div>
            <div className="text-2xl font-bold text-primary mt-1">${totalAssets.toLocaleString()}</div>
          </CardContent>
        </Card>
        <Card className="border-border">
          <CardContent className="p-6">
            <div className="text-sm text-muted-foreground">Total Liabilities</div>
            <div className="text-2xl font-bold text-destructive mt-1">${totalLiabilities.toLocaleString()}</div>
          </CardContent>
        </Card>
        <Card className="border-border">
          <CardContent className="p-6">
            <div className="text-sm text-muted-foreground">Total Equity</div>
            <div className="text-2xl font-bold text-success mt-1">${totalEquity.toLocaleString()}</div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader className="bg-primary/5">
            <CardTitle className="text-primary">Assets</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="p-4 border-b border-border bg-muted/30">
              <h4 className="font-semibold text-foreground">Current Assets</h4>
            </div>
            <table className="w-full">
              <tbody>
                {assetsData.currentAssets.map((item, index) => (
                  <tr key={index} className="border-b border-border hover:bg-muted/30 transition-colors">
                    <td className="py-3 px-4 text-sm text-foreground">{item.account}</td>
                    <td className="py-3 px-4 text-sm text-right font-medium text-foreground">
                      ${item.amount.toLocaleString()}
                    </td>
                  </tr>
                ))}
                <tr className="border-b-2 border-border bg-muted/50 font-bold">
                  <td className="py-3 px-4 text-sm text-foreground">Total Current Assets</td>
                  <td className="py-3 px-4 text-sm text-right text-primary">${totalCurrentAssets.toLocaleString()}</td>
                </tr>
              </tbody>
            </table>

            <div className="p-4 border-b border-border bg-muted/30 mt-4">
              <h4 className="font-semibold text-foreground">Fixed Assets</h4>
            </div>
            <table className="w-full">
              <tbody>
                {assetsData.fixedAssets.map((item, index) => (
                  <tr key={index} className="border-b border-border hover:bg-muted/30 transition-colors">
                    <td className="py-3 px-4 text-sm text-foreground">{item.account}</td>
                    <td className="py-3 px-4 text-sm text-right font-medium text-foreground">
                      ${item.amount.toLocaleString()}
                    </td>
                  </tr>
                ))}
                <tr className="border-b-2 border-border bg-muted/50 font-bold">
                  <td className="py-3 px-4 text-sm text-foreground">Total Fixed Assets</td>
                  <td className="py-3 px-4 text-sm text-right text-primary">${totalFixedAssets.toLocaleString()}</td>
                </tr>
              </tbody>
            </table>

            <table className="w-full">
              <tfoot>
                <tr className="border-t-2 border-border bg-primary/10">
                  <td className="py-4 px-4 text-base font-bold text-foreground">TOTAL ASSETS</td>
                  <td className="py-4 px-4 text-base font-bold text-right text-primary">
                    ${totalAssets.toLocaleString()}
                  </td>
                </tr>
              </tfoot>
            </table>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card>
            <CardHeader className="bg-destructive/5">
              <CardTitle className="text-destructive">Liabilities</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="p-4 border-b border-border bg-muted/30">
                <h4 className="font-semibold text-foreground">Current Liabilities</h4>
              </div>
              <table className="w-full">
                <tbody>
                  {liabilitiesData.currentLiabilities.map((item, index) => (
                    <tr key={index} className="border-b border-border hover:bg-muted/30 transition-colors">
                      <td className="py-3 px-4 text-sm text-foreground">{item.account}</td>
                      <td className="py-3 px-4 text-sm text-right font-medium text-foreground">
                        ${item.amount.toLocaleString()}
                      </td>
                    </tr>
                  ))}
                  <tr className="border-b-2 border-border bg-muted/50 font-bold">
                    <td className="py-3 px-4 text-sm text-foreground">Total Current Liabilities</td>
                    <td className="py-3 px-4 text-sm text-right text-destructive">
                      ${totalCurrentLiabilities.toLocaleString()}
                    </td>
                  </tr>
                </tbody>
              </table>

              <div className="p-4 border-b border-border bg-muted/30 mt-4">
                <h4 className="font-semibold text-foreground">Long-term Liabilities</h4>
              </div>
              <table className="w-full">
                <tbody>
                  {liabilitiesData.longTermLiabilities.map((item, index) => (
                    <tr key={index} className="border-b border-border hover:bg-muted/30 transition-colors">
                      <td className="py-3 px-4 text-sm text-foreground">{item.account}</td>
                      <td className="py-3 px-4 text-sm text-right font-medium text-foreground">
                        ${item.amount.toLocaleString()}
                      </td>
                    </tr>
                  ))}
                  <tr className="border-b-2 border-border bg-muted/50 font-bold">
                    <td className="py-3 px-4 text-sm text-foreground">Total Long-term Liabilities</td>
                    <td className="py-3 px-4 text-sm text-right text-destructive">
                      ${totalLongTermLiabilities.toLocaleString()}
                    </td>
                  </tr>
                </tbody>
              </table>

              <table className="w-full">
                <tfoot>
                  <tr className="border-t-2 border-border bg-destructive/10">
                    <td className="py-4 px-4 text-base font-bold text-foreground">TOTAL LIABILITIES</td>
                    <td className="py-4 px-4 text-base font-bold text-right text-destructive">
                      ${totalLiabilities.toLocaleString()}
                    </td>
                  </tr>
                </tfoot>
              </table>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="bg-success/5">
              <CardTitle className="text-success">Equity</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <table className="w-full">
                <tbody>
                  {equityData.map((item, index) => (
                    <tr key={index} className="border-b border-border hover:bg-muted/30 transition-colors">
                      <td className="py-3 px-4 text-sm text-foreground">{item.account}</td>
                      <td className="py-3 px-4 text-sm text-right font-medium text-foreground">
                        ${item.amount.toLocaleString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr className="border-t-2 border-border bg-success/10">
                    <td className="py-4 px-4 text-base font-bold text-foreground">TOTAL EQUITY</td>
                    <td className="py-4 px-4 text-base font-bold text-right text-success">
                      ${totalEquity.toLocaleString()}
                    </td>
                  </tr>
                </tfoot>
              </table>
            </CardContent>
          </Card>
        </div>
      </div>

      <Card className={totalAssets === totalLiabilitiesAndEquity ? "border-success bg-success/5" : "border-destructive bg-destructive/5"}>
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-foreground">Balance Verification</h3>
              <p className="text-sm text-muted-foreground mt-1">
                {totalAssets === totalLiabilitiesAndEquity
                  ? "Assets = Liabilities + Equity ✓"
                  : "Balance sheet does not balance ✗"}
              </p>
            </div>
            <div className="text-right">
              <div className="text-sm text-muted-foreground">Total Liabilities + Equity</div>
              <div className={`text-2xl font-bold ${totalAssets === totalLiabilitiesAndEquity ? "text-success" : "text-destructive"}`}>
                ${totalLiabilitiesAndEquity.toLocaleString()}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
