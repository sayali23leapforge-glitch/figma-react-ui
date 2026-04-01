import { Menu, Shield, Users, Calendar, ShoppingCart, BarChart3, Store, ChevronRight } from "lucide-react";
import {
  AppBar,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  IconButton,
  Stack,
  Typography,
} from "@mui/material";

export function ProductSelectionMobile() {
  const products = [
    { id: "iam", name: "IAM Admin", icon: Shield, color: "#3B82F6", badge: "Recently Used", users: 1247, tenants: 24, access: "Admin Access", control: "Full Control" },
    { id: "hrm", name: "HRM Suite", icon: Users, color: "#8B5CF6", badge: null, users: 892, departments: 12, access: "User Access", control: "Standard" },
    { id: "ticketing", name: "Ticketing System", icon: Calendar, color: "#F97316", badge: "Restricted", users: 1295, teams: 18, access: "No Access", control: "Restricted" },
    { id: "crm", name: "CRM Platform", icon: ShoppingCart, color: "#22C55E", badge: "Beta", users: 5430, contacts: 234, access: "User Access", control: "Read Only" },
    { id: "analytics", name: "Analytics Hub", icon: BarChart3, color: "#6366F1", badge: "Coming Soon", users: 40, datasets: 128, access: "Admin Access", control: "Full Control" },
    { id: "marketplace", name: "App Marketplace", icon: Store, color: "#EC4899", badge: null, users: 100, apps: 75, access: "Coming Soon", control: "Preview" },
  ];

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#F9FAFB", pb: 6 }}>
      <AppBar position="static" color="inherit" elevation={0} sx={{ bgcolor: "#0F172A", color: "#FFFFFF" }}>
        <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ px: 2, py: 1.5 }}>
          <IconButton sx={{ color: "#FFFFFF" }}>
            <Menu size={20} />
          </IconButton>
          <Typography variant="subtitle1" fontWeight={600}>
            Product Selection
          </Typography>
          <Box sx={{ width: 32 }} />
        </Stack>
        <Stack direction="row" spacing={1} alignItems="center" sx={{ px: 2, pb: 2, color: "#CBD5F5" }}>
          <Typography variant="caption">Home</Typography>
          <ChevronRight size={12} />
          <Typography variant="caption">Products</Typography>
        </Stack>
      </AppBar>

      <Box sx={{ mx: 2, my: 2, bgcolor: "linear-gradient(90deg, #2563EB, #7C3AED)", borderRadius: 3, color: "#FFFFFF", p: 3 }}>
        <Typography variant="h6" fontWeight={700} sx={{ mb: 1 }}>
          Welcome to Karnovate
        </Typography>
        <Typography variant="body2" sx={{ color: "#DBEAFE", mb: 2 }}>
          Select a product to launch and start managing your enterprise operations
        </Typography>
        <Stack direction="row" spacing={2}>
          <Typography variant="caption">3 Products Available</Typography>
          <Typography variant="caption">Last accessed: IAM Admin</Typography>
        </Stack>
      </Box>

      <Box sx={{ px: 2 }}>
        <Typography variant="caption" color="#6B7280" sx={{ textTransform: "uppercase", letterSpacing: 1, mb: 2, display: "block" }}>
          Available Products
        </Typography>
        <Stack spacing={2}>
          {products.map((product) => {
            const Icon = product.icon;
            const badgeColor =
              product.badge === "Recently Used"
                ? "#DCFCE7"
                : product.badge === "Restricted"
                ? "#FEE2E2"
                : product.badge === "Beta"
                ? "#DBEAFE"
                : "#FFEDD5";
            const badgeText =
              product.badge === "Recently Used"
                ? "#166534"
                : product.badge === "Restricted"
                ? "#B91C1C"
                : product.badge === "Beta"
                ? "#1D4ED8"
                : "#9A3412";
            const accessColor =
              product.access.includes("Admin")
                ? { bg: "#DBEAFE", color: "#1D4ED8" }
                : product.access.includes("No")
                ? { bg: "#F3F4F6", color: "#374151" }
                : product.access.includes("Coming")
                ? { bg: "#FFEDD5", color: "#9A3412" }
                : { bg: "#DCFCE7", color: "#166534" };

            return (
              <Card key={product.id} sx={{ borderRadius: 3, border: "1px solid #E5E7EB" }}>
                <CardContent>
                  <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
                    <Box sx={{ width: 48, height: 48, bgcolor: product.color, borderRadius: 2, display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <Icon size={20} color="#FFFFFF" />
                    </Box>
                    <Box sx={{ flex: 1 }}>
                      <Typography fontWeight={700} color="#111827">
                        {product.name}
                      </Typography>
                      {product.badge && (
                        <Chip label={product.badge} size="small" sx={{ bgcolor: badgeColor, color: badgeText, fontWeight: 600, mt: 0.5 }} />
                      )}
                    </Box>
                  </Stack>

                  <Stack direction={{ xs: "column", sm: "row" }} spacing={2} sx={{ mb: 2 }}>
                    {Object.entries(product)
                      .filter(([key]) => !["id", "name", "icon", "color", "badge", "access", "control"].includes(key))
                      .map(([key, value]) => (
                        <Typography key={key} variant="body2" color="#6B7280">
                          {key}: <Box component="span" sx={{ color: "#111827", fontWeight: 600 }}>{value}</Box>
                        </Typography>
                      ))}
                  </Stack>

                  <Stack direction="row" spacing={1} sx={{ mb: 2 }}>
                    <Chip label={product.access} size="small" sx={{ bgcolor: accessColor.bg, color: accessColor.color, fontWeight: 600 }} />
                    <Chip label={product.control} size="small" sx={{ bgcolor: "#F3F4F6", color: "#374151", fontWeight: 600 }} />
                  </Stack>

                  <Button
                    fullWidth
                    variant="contained"
                    disabled={product.access === "No Access" || product.access === "Coming Soon"}
                    sx={{
                      bgcolor: product.access === "No Access" || product.access === "Coming Soon" ? "#E5E7EB" : product.color,
                      color: product.access === "No Access" || product.access === "Coming Soon" ? "#9CA3AF" : "#FFFFFF",
                      "&:hover": {
                        bgcolor: product.access === "No Access" || product.access === "Coming Soon" ? "#E5E7EB" : product.color,
                      },
                    }}
                  >
                    {product.access === "No Access"
                      ? "Access Restricted"
                      : product.access === "Coming Soon"
                      ? "Coming Soon"
                      : `Launch ${product.name}`}
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </Stack>
      </Box>
    </Box>
  );
}
