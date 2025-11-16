import { Badge } from "@/components/ui/badge";

interface StatusBadgeProps {
  status: string;
  variant?: "default" | "success" | "warning" | "destructive";
}

export default function StatusBadge({ status, variant }: StatusBadgeProps) {
  const getVariant = () => {
    if (variant) return variant;
    
    const statusLower = status.toLowerCase();
    if (statusLower === "active" || statusLower === "approved" || statusLower === "completed") {
      return "default";
    }
    if (statusLower === "draft" || statusLower === "pending" || statusLower === "on-hold") {
      return "secondary";
    }
    if (statusLower === "rejected" || statusLower === "inactive") {
      return "destructive";
    }
    return "default";
  };

  const variantStyles = {
    default: "bg-success/10 text-success hover:bg-success/20",
    success: "bg-success/10 text-success hover:bg-success/20",
    warning: "bg-warning/10 text-warning hover:bg-warning/20",
    destructive: "bg-destructive/10 text-destructive hover:bg-destructive/20",
    secondary: "bg-muted text-muted-foreground hover:bg-muted/80",
  };

  return (
    <Badge className={variantStyles[getVariant()]}>
      {status}
    </Badge>
  );
}
