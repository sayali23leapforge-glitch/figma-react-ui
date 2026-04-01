import { useState } from "react";
import { Link as RouterLink } from "react-router";
import {
  Search,
  Filter,
  LayoutGrid,
  List,
  User,
  Settings,
  Server,
  Shield,
  FileText,
  Activity,
  HelpCircle,
  Headphones,
  CheckCircle,
} from "lucide-react";
import {
  Avatar,
  Badge,
  Box,
  Breadcrumbs,
  Button,
  Card,
  CardContent,
  IconButton,
  Link,
  Stack,
  Switch,
  Typography,
} from "@mui/material";

interface Product {
  id: string;
  name: string;
  domain: string;
  status: "Enabled" | "Disabled";
  description: string;
  assignedUsers: number;
  assignedRoles: number;
  icon: string;
  color: string;
}

export function ProductsAppsDesktop() {
  const [viewMode, setViewMode] = useState<"card" | "table">("card");
  const [searchQuery, setSearchQuery] = useState("");

  const products: Product[] = [
    {
      id: "hrm",
      name: "Human Resource Management",
      domain: "app-hrm.core",
      status: "Enabled",
      description: "Complete HR solution for employee management, payroll, attendance, and performance tracking.",
      assignedUsers: 184,
      assignedRoles: 12,
      icon: "HR",
      color: "#3B82F6",
    },
    {
      id: "helpdesk",
      name: "Helpdesk & Support",
      domain: "app-helpdesk.core",
      status: "Enabled",
      description: "Ticket management system for customer support, internal IT help, and service requests.",
      assignedUsers: 92,
      assignedRoles: 8,
      icon: "HD",
      color: "#F97316",
    },
    {
      id: "crm",
      name: "Customer Relationship",
      domain: "app-crm.core",
      status: "Enabled",
      description: "Manage customer interactions, sales pipeline, leads, and relationship tracking.",
      assignedUsers: 156,
      assignedRoles: 10,
      icon: "CR",
      color: "#22C55E",
    },
    {
      id: "finance",
      name: "Finance & Accounting",
      domain: "app-finance.core",
      status: "Disabled",
      description: "Comprehensive financial management including invoicing, expenses, and reporting.",
      assignedUsers: 0,
      assignedRoles: 0,
      icon: "FA",
      color: "#14B8A6",
    },
    {
      id: "project",
      name: "Project Management",
      domain: "app-project.core",
      status: "Enabled",
      description: "Track projects, tasks, milestones, and team collaboration in one place.",
      assignedUsers: 203,
      assignedRoles: 14,
      icon: "PM",
      color: "#8B5CF6",
    },
    {
      id: "inventory",
      name: "Inventory Management",
      domain: "app-inventory.core",
      status: "Enabled",
      description: "Stock tracking, warehouse management, and supply chain operations.",
      assignedUsers: 67,
      assignedRoles: 6,
      icon: "IM",
      color: "#EF4444",
    },
    {
      id: "analytics",
      name: "Analytics & Reporting",
      domain: "app-analytics.core",
      status: "Enabled",
      description: "Business intelligence, data visualization, and custom reporting dashboards.",
      assignedUsers: 128,
      assignedRoles: 9,
      icon: "AR",
      color: "#6366F1",
    },
    {
      id: "compliance",
      name: "Compliance & Audit",
      domain: "app-compliance.core",
      status: "Disabled",
      description: "Regulatory compliance tracking, audit logs, and policy management system.",
      assignedUsers: 0,
      assignedRoles: 0,
      icon: "CA",
      color: "#06B6D4",
    },
  ];

  const stats = {
    total: products.length,
    enabled: products.filter((p) => p.status === "Enabled").length,
    disabled: products.filter((p) => p.status === "Disabled").length,
  };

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
            <ChevronDownIcon />
          </Stack>
        </Box>

        <Box sx={{ flex: 1, py: 2 }}>
          <NavItem to="/karnovate" icon={<Activity size={18} />} label="Dashboard" badge="12" />
          <Typography variant="caption" color="#64748B" sx={{ px: 2, mt: 2, mb: 1, display: "block" }}>
            CORE MANAGEMENT
          </Typography>
          <NavItem to="/karnovate/tenants" icon={<Server size={18} />} label="Tenants" badge="8" />
          <NavItem to="/karnovate/users" icon={<User size={18} />} label="Users" badge="247" />
          <NavItem to="/karnovate/roles" icon={<Shield size={18} />} label="Roles & Permissions" />
          <NavItem to="/karnovate/products" icon={<Settings size={18} />} label="Products & Apps" active />
          <Typography variant="caption" color="#64748B" sx={{ px: 2, mt: 2, mb: 1, display: "block" }}>
            SECURITY
          </Typography>
          <NavItem to="/karnovate/security" icon={<Shield size={18} />} label="Security Policies" badge="!" badgeColor="#F59E0B" />
          <NavItem to="/karnovate/audit" icon={<FileText size={18} />} label="Audit Logs" badge="" badgeColor="#EF4444" dot />
        </Box>

        <Box sx={{ borderTop: "1px solid #1E293B", py: 2 }}>
          <NavItem to="/help" icon={<HelpCircle size={18} />} label="Help Center" />
          <NavItem to="/support" icon={<Headphones size={18} />} label="Support" />
        </Box>

        <Box sx={{ p: 2, borderTop: "1px solid #1E293B" }}>
          <Stack direction="row" spacing={2} alignItems="center">
            <Avatar src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop" />
            <Box sx={{ flex: 1 }}>
              <Typography variant="body2" fontWeight={600}>
                Michael Chen
              </Typography>
              <Typography variant="caption" color="#94A3B8">
                Super Admin
              </Typography>
            </Box>
            <IconButton size="small" sx={{ color: "#94A3B8" }}>
              <Settings size={16} />
            </IconButton>
          </Stack>
        </Box>
      </Box>

      <Box sx={{ flex: 1 }}>
        <Box sx={{ bgcolor: "#FFFFFF", borderBottom: "1px solid #E5E7EB", px: 4, py: 3 }}>
          <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }} justifyContent="space-between">
            <Box>
              <Typography variant="h5" fontWeight={700} color="#111827">
                Products & Applications
              </Typography>
              <Breadcrumbs sx={{ mt: 1, color: "#6B7280" }}>
                <Link component={RouterLink} to="/" underline="hover" color="inherit">
                  Home
                </Link>
                <Link component={RouterLink} to="/karnovate" underline="hover" color="inherit">
                  IAM
                </Link>
                <Typography color="#111827">Products & Applications</Typography>
              </Breadcrumbs>
            </Box>
            <Stack direction="row" spacing={2} alignItems="center">
              <Box sx={{ position: "relative" }}>
                <SearchIcon />
                <TextField
                  placeholder="Search products..."
                  size="small"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  sx={{ pl: 4, minWidth: 220 }}
                />
              </Box>
              <IconButton>
                <Filter size={18} />
              </IconButton>
            </Stack>
          </Stack>
        </Box>

        <Box sx={{ bgcolor: "#FFFFFF", borderBottom: "1px solid #E5E7EB", px: 4, py: 2 }}>
          <Stack direction="row" spacing={4} alignItems="center">
            <Typography variant="body2" color="#6B7280">
              Total Products: <Box component="span" sx={{ fontWeight: 700, color: "#111827" }}>{stats.total}</Box>
            </Typography>
            <Typography variant="body2" color="#6B7280">
              Enabled: <Box component="span" sx={{ fontWeight: 700, color: "#16A34A" }}>{stats.enabled}</Box>
            </Typography>
            <Typography variant="body2" color="#6B7280">
              Disabled: <Box component="span" sx={{ fontWeight: 700, color: "#DC2626" }}>{stats.disabled}</Box>
            </Typography>
            <Stack direction="row" spacing={1} alignItems="center" sx={{ ml: "auto" }}>
              <IconButton onClick={() => setViewMode("card")} sx={{ bgcolor: viewMode === "card" ? "#DBEAFE" : "transparent" }}>
                <LayoutGrid size={18} />
              </IconButton>
              <IconButton onClick={() => setViewMode("table")} sx={{ bgcolor: viewMode === "table" ? "#DBEAFE" : "transparent" }}>
                <List size={18} />
              </IconButton>
            </Stack>
          </Stack>
        </Box>

        <Box sx={{ p: 4 }}>
          <Stack direction={{ xs: "column", lg: "row" }} spacing={3} flexWrap="wrap">
            {products.map((product) => (
              <Card key={product.id} sx={{ flex: "1 1 calc(50% - 12px)", borderRadius: 3, border: "1px solid #E5E7EB" }}>
                <CardContent>
                  <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
                    <Stack direction="row" spacing={2} alignItems="center">
                      <Box sx={{ width: 56, height: 56, bgcolor: product.color, borderRadius: 3, display: "flex", alignItems: "center", justifyContent: "center", color: "#FFFFFF", fontWeight: 700 }}>
                        {product.icon}
                      </Box>
                      <Box>
                        <Typography fontWeight={700} color="#111827">
                          {product.name}
                        </Typography>
                        <Typography variant="body2" color="#6B7280">
                          {product.domain}
                        </Typography>
                      </Box>
                    </Stack>
                    <Switch checked={product.status === "Enabled"} />
                  </Stack>

                  <Chip
                    label={product.status}
                    size="small"
                    sx={{
                      bgcolor: product.status === "Enabled" ? "#DCFCE7" : "#F3F4F6",
                      color: product.status === "Enabled" ? "#166534" : "#374151",
                      mb: 2,
                    }}
                  />

                  <Typography variant="body2" color="#6B7280" sx={{ mb: 2 }}>
                    {product.description}
                  </Typography>

                  <Stack direction="row" spacing={4} sx={{ mb: 2 }}>
                    <Box>
                      <Typography variant="caption" color="#6B7280">
                        Assigned Users
                      </Typography>
                      <Typography variant="h5" fontWeight={700} color="#2563EB">
                        {product.assignedUsers}
                      </Typography>
                    </Box>
                    <Box>
                      <Typography variant="caption" color="#6B7280">
                        Assigned Roles
                      </Typography>
                      <Typography variant="h5" fontWeight={700} color="#7C3AED">
                        {product.assignedRoles}
                      </Typography>
                    </Box>
                  </Stack>

                  {product.status === "Enabled" && (
                    <Stack direction="row" spacing={1} alignItems="center" sx={{ pt: 2, borderTop: "1px solid #F3F4F6" }}>
                      <CheckCircle size={16} color="#16A34A" />
                      <Typography variant="caption" color="#6B7280">
                        All changes are logged in audit trail
                      </Typography>
                    </Stack>
                  )}
                </CardContent>
              </Card>
            ))}
          </Stack>
        </Box>
      </Box>
    </Box>
  );
}

function NavItem({ to, icon, label, badge, badgeColor, active, dot }: { to: string; icon: React.ReactNode; label: string; badge?: string; badgeColor?: string; active?: boolean; dot?: boolean }) {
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
      {dot && <Box sx={{ width: 8, height: 8, bgcolor: badgeColor ?? "#EF4444", borderRadius: "999px", ml: "auto" }} />}
      {badge && !dot && (
        <Box sx={{ ml: "auto", bgcolor: badgeColor ?? "#1D4ED8", color: "#FFFFFF", px: 1, borderRadius: "999px", fontSize: 10 }}>
          {badge}
        </Box>
      )}
    </Link>
  );
}

function SearchIcon() {
  return (
    <Box sx={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)" }}>
      <Search size={16} color="#9CA3AF" />
    </Box>
  );
}

function ChevronDownIcon() {
  return (
    <Box>
      <User size={16} color="#94A3B8" />
    </Box>
  );
}
