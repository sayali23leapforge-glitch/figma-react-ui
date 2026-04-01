import { Link as RouterLink } from "react-router";
import {
  Bell,
  Settings,
  Server,
  Shield,
  FileText,
  Activity,
  HelpCircle,
  Users,
  Calendar,
  ShoppingCart,
  BarChart3,
  Store,
  Search,
  Filter,
} from "lucide-react";
import {
  Avatar,
  Badge,
  Box,
  Breadcrumbs,
  Button,
  Card,
  CardContent,
  Chip,
  IconButton,
  Link,
  Stack,
  TextField,
  Typography,
} from "@mui/material";

export function ProductSelectionDesktop() {
  const products = [
    {
      id: "iam",
      name: "IAM Admin",
      description:
        "Identity and Access Management platform for user authentication, authorization, and security policies across your organization.",
      icon: Shield,
      color: "#3B82F6",
      badge: "Recently Used",
      users: 1247,
      tenants: 24,
      access: "Admin Access",
      control: "Full Control",
    },
    {
      id: "hrm",
      name: "HRM Suite",
      description:
        "Human Resource Management system for employee data, payroll, attendance, performance reviews, and workforce analytics.",
      icon: Users,
      color: "#8B5CF6",
      badge: null,
      employees: 892,
      departments: 12,
      access: "User Access",
      control: "Standard",
    },
    {
      id: "ticketing",
      name: "Ticketing System",
      description:
        "IT service and support ticket management platform for handling customer inquiries, issues, and service requests.",
      icon: Calendar,
      color: "#F97316",
      badge: "Restricted",
      tickets: 1295,
      teams: 18,
      access: "No Access",
      control: "Restricted",
    },
    {
      id: "crm",
      name: "CRM Platform",
      description:
        "Customer Relationship Management platform for sales pipeline, lead tracking, customer interactions, and revenue analytics.",
      icon: ShoppingCart,
      color: "#22C55E",
      badge: "Beta",
      contacts: 5430,
      deals: 234,
      access: "User Access",
      control: "Read Only",
    },
    {
      id: "analytics",
      name: "Analytics Hub",
      description:
        "Business intelligence and analytics platform with dashboards, reports, data visualization, and predictive insights.",
      icon: BarChart3,
      color: "#6366F1",
      badge: null,
      datasets: 40,
      reports: 128,
      access: "Admin Access",
      control: "Full Control",
    },
    {
      id: "marketplace",
      name: "App Marketplace",
      description:
        "Enterprise app store for discovering, installing, and managing third-party integrations and add-on extensions.",
      icon: Store,
      color: "#EC4899",
      badge: "Coming Soon",
      apps: 100,
      categories: 75,
      access: "Coming Soon",
      control: "Preview",
    },
  ];

  const stats = [
    { label: "Total Products", value: 6, color: "#111827" },
    { label: "Accessible Products", value: 4, color: "#16A34A" },
    { label: "Admin Access", value: 2, color: "#2563EB" },
    { label: "Recently Used", value: 1, color: "#EA580C" },
  ];

  return (
    <Box sx={{ display: "flex", minHeight: "100vh", bgcolor: "#F9FAFB" }}>
      <Box sx={{ width: 260, bgcolor: "#0F172A", color: "#FFFFFF", display: { xs: "none", lg: "flex" }, flexDirection: "column" }}>
        <Box sx={{ p: 2, borderBottom: "1px solid #1E293B" }}>
          <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
            <Box sx={{ width: 40, height: 40, bgcolor: "#F97316", borderRadius: 2, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Typography fontWeight={700}>K</Typography>
            </Box>
            <Box>
              <Typography fontWeight={600}>Karnovate</Typography>
              <Typography variant="caption" color="#94A3B8">
                Enterprise Suite
              </Typography>
            </Box>
          </Stack>
          <Stack direction="row" spacing={1} alignItems="center" sx={{ bgcolor: "rgba(34,197,94,0.2)", borderRadius: 1, p: 1 }}>
            <Box sx={{ width: 8, height: 8, bgcolor: "#22C55E", borderRadius: "999px" }} />
            <Typography variant="body2" color="#4ADE80">
              Production
            </Typography>
          </Stack>
        </Box>

        <Box sx={{ p: 2, borderBottom: "1px solid #1E293B" }}>
          <Stack direction="row" spacing={2} alignItems="center">
            <Avatar sx={{ width: 32, height: 32, bgcolor: "#F97316" }}>IA</Avatar>
            <Box sx={{ flex: 1 }}>
              <Typography variant="body2" fontWeight={600}>
                IAM Admin
              </Typography>
              <Typography variant="caption" color="#94A3B8">
                Identity & Access
              </Typography>
            </Box>
          </Stack>
        </Box>

        <Box sx={{ flex: 1, py: 2 }}>
          <NavItem to="/karnovate" icon={<Activity size={18} />} label="Dashboard" />
          <Typography variant="caption" color="#64748B" sx={{ px: 2, mt: 2, mb: 1, display: "block" }}>
            CORE MANAGEMENT
          </Typography>
          <NavItem to="/karnovate/tenants" icon={<Server size={18} />} label="Tenants" badge="8" />
          <NavItem to="/karnovate/users" icon={<Users size={18} />} label="Users" badge="247" />
          <NavItem to="/karnovate/products" icon={<Settings size={18} />} label="Product Selection" active />
        </Box>

        <Box sx={{ borderTop: "1px solid #1E293B", py: 2 }}>
          <NavItem to="/help" icon={<HelpCircle size={18} />} label="Help Center" />
        </Box>

        <Box sx={{ p: 2, borderTop: "1px solid #1E293B" }}>
          <Stack direction="row" spacing={2} alignItems="center">
            <Avatar src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop" />
            <Box sx={{ flex: 1 }}>
              <Typography variant="body2" fontWeight={600}>
                Michael Chen
              </Typography>
              <Typography variant="caption" color="#94A3B8">
                Super Admin
              </Typography>
            </Box>
          </Stack>
        </Box>
      </Box>

      <Box sx={{ flex: 1 }}>
        <Box sx={{ bgcolor: "#FFFFFF", borderBottom: "1px solid #E5E7EB", px: 4, py: 3 }}>
          <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }} justifyContent="space-between">
            <Box>
              <Typography variant="h5" fontWeight={700} color="#111827">
                Product Selection
              </Typography>
              <Breadcrumbs sx={{ mt: 1, color: "#6B7280" }}>
                <Link component={RouterLink} to="/" underline="hover" color="inherit">
                  Home
                </Link>
                <Typography color="#111827">Products</Typography>
              </Breadcrumbs>
            </Box>
            <Stack direction="row" spacing={2} alignItems="center">
              <IconButton sx={{ position: "relative" }}>
                <Bell size={18} />
                <Box sx={{ position: "absolute", top: 8, right: 8, width: 8, height: 8, bgcolor: "#EF4444", borderRadius: "999px" }} />
              </IconButton>
              <Button variant="contained" sx={{ bgcolor: "#F97316", "&:hover": { bgcolor: "#EA580C" } }}>
                Request Access
              </Button>
            </Stack>
          </Stack>
        </Box>

        <Box sx={{ px: 4, py: 3 }}>
          <Card sx={{ borderRadius: 3, bgcolor: "linear-gradient(90deg, #2563EB, #7C3AED)", color: "#FFFFFF", mb: 3 }}>
            <CardContent>
              <Stack direction={{ xs: "column", md: "row" }} spacing={3} alignItems="center" justifyContent="space-between">
                <Box>
                  <Typography variant="h5" fontWeight={700}>
                    Welcome to Karnovate Enterprise Suite
                  </Typography>
                  <Typography variant="body2" sx={{ color: "#DBEAFE", mt: 1 }}>
                    Select a product to launch and start managing your enterprise operations
                  </Typography>
                  <Stack direction="row" spacing={3} sx={{ mt: 2 }}>
                    <Typography variant="body2">3 Products Available</Typography>
                    <Typography variant="body2">Last accessed: IAM Admin</Typography>
                  </Stack>
                </Box>
                <Box sx={{ width: 72, height: 72, bgcolor: "rgba(255,255,255,0.2)", borderRadius: "999px" }} />
              </Stack>
            </CardContent>
          </Card>

          <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }} justifyContent="space-between" sx={{ mb: 3 }}>
            <Typography variant="h6" fontWeight={700} color="#111827">
              Available Products
            </Typography>
            <Stack direction="row" spacing={2} alignItems="center">
              <Box sx={{ position: "relative" }}>
                <TextField placeholder="Search products..." size="small" />
                <Box sx={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)" }}>
                  <Search size={16} color="#9CA3AF" />
                </Box>
              </Box>
              <Button variant="outlined" startIcon={<Filter size={16} />}>
                All Products
              </Button>
              <Button variant="outlined">Sort by Name</Button>
            </Stack>
          </Stack>

          <Stack direction={{ xs: "column", lg: "row" }} spacing={3} flexWrap="wrap">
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
                <Card key={product.id} sx={{ flex: "1 1 calc(50% - 12px)", borderRadius: 3, border: "1px solid #E5E7EB" }}>
                  <CardContent>
                    <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
                      <Box sx={{ width: 56, height: 56, bgcolor: product.color, borderRadius: 2, display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <Icon size={24} color="#FFFFFF" />
                      </Box>
                      <Box>
                        <Typography fontWeight={700} color="#111827">
                          {product.name}
                        </Typography>
                        {product.badge && (
                          <Chip label={product.badge} size="small" sx={{ bgcolor: badgeColor, color: badgeText, fontWeight: 600, mt: 0.5 }} />
                        )}
                      </Box>
                    </Stack>

                    <Typography variant="body2" color="#6B7280" sx={{ mb: 2 }}>
                      {product.description}
                    </Typography>

                    <Stack direction="row" spacing={2} sx={{ mb: 2 }}>
                      {Object.entries(product)
                        .filter(([key]) => !["id", "name", "description", "icon", "color", "badge", "access", "control"].includes(key))
                        .map(([key, value]) => (
                          <Typography key={key} variant="body2" color="#6B7280">
                            {key}: <Box component="span" sx={{ color: "#111827", fontWeight: 600 }}>{value}</Box>
                          </Typography>
                        ))}
                    </Stack>

                    <Stack direction="row" spacing={2} sx={{ mb: 2 }}>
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

          <Card sx={{ borderRadius: 3, border: "1px solid #E5E7EB", mt: 3 }}>
            <CardContent>
              <Stack direction={{ xs: "column", md: "row" }} spacing={3} justifyContent="space-between">
                {stats.map((stat) => (
                  <Box key={stat.label} sx={{ textAlign: "center" }}>
                    <Typography variant="h4" fontWeight={700} sx={{ color: stat.color }}>
                      {stat.value}
                    </Typography>
                    <Typography variant="body2" color="#6B7280">
                      {stat.label}
                    </Typography>
                  </Box>
                ))}
              </Stack>
            </CardContent>
          </Card>
        </Box>
      </Box>
    </Box>
  );
}

function NavItem({ to, icon, label, badge, active }: { to: string; icon: React.ReactNode; label: string; badge?: string; active?: boolean }) {
  return (
    <Link
      component={RouterLink}
      to={to}
      underline="none"
      sx={{
        display: "flex",
        alignItems: "center",
        gap: 1.5,
        px: 2,
        py: 1.5,
        color: active ? "#FFFFFF" : "#CBD5F5",
        bgcolor: active ? "#1E293B" : "transparent",
        borderLeft: active ? "4px solid #F97316" : "4px solid transparent",
        "&:hover": { bgcolor: "#1E293B", color: "#FFFFFF" },
      }}
    >
      {icon}
      <Typography variant="body2">{label}</Typography>
      {badge && (
        <Box sx={{ ml: "auto", bgcolor: "#334155", color: "#FFFFFF", px: 1, borderRadius: "999px", fontSize: 10 }}>
          {badge}
        </Box>
      )}
    </Link>
  );
}
