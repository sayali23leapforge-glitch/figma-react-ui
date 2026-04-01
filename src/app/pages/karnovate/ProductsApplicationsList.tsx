import { Shield, Users, BarChart3, DollarSign, Calendar, MessageSquare, FileText, Settings, Search, Filter, ArrowRight } from "lucide-react";
import {
  Badge,
  Box,
  Breadcrumbs,
  Button,
  Card,
  CardContent,
  Link,
  MenuItem,
  Select,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { Link as RouterLink } from "react-router";

export function ProductsApplicationsList() {
  const stats = [
    { label: "Total Products", value: "8", color: "#2563EB", bg: "#EFF6FF" },
    { label: "Active", value: "6", color: "#16A34A", bg: "#ECFDF3" },
    { label: "Total Users", value: "1,247", color: "#7C3AED", bg: "#F5F3FF" },
    { label: "License Cost", value: "$45K", color: "#EA580C", bg: "#FFF7ED" },
  ];

  const products = [
    {
      id: "iam",
      name: "IAM Security Suite",
      description: "Identity and Access Management Platform",
      icon: Shield,
      iconBg: "#DBEAFE",
      iconColor: "#2563EB",
      status: "Active",
      statusColor: "#16A34A",
      statusBg: "#DCFCE7",
      version: "2.1.0",
      users: 247,
      lastUpdated: "2 days ago",
      category: "Security",
    },
    {
      id: "hrm",
      name: "Human Resource Management",
      description: "Comprehensive HRM solution",
      icon: Users,
      iconBg: "#DCFCE7",
      iconColor: "#16A34A",
      status: "Active",
      statusColor: "#16A34A",
      statusBg: "#DCFCE7",
      version: "2.4.1",
      users: 247,
      lastUpdated: "2 days ago",
      category: "HR",
    },
    {
      id: "analytics",
      name: "Analytics Suite",
      description: "Advanced data analytics and reporting",
      icon: BarChart3,
      iconBg: "#EDE9FE",
      iconColor: "#7C3AED",
      status: "Active",
      statusColor: "#16A34A",
      statusBg: "#DCFCE7",
      version: "3.0.2",
      users: 189,
      lastUpdated: "1 week ago",
      category: "Analytics",
    },
    {
      id: "payroll",
      name: "Payroll Management",
      description: "Automated payroll processing",
      icon: DollarSign,
      iconBg: "#FEF9C3",
      iconColor: "#CA8A04",
      status: "Active",
      statusColor: "#16A34A",
      statusBg: "#DCFCE7",
      version: "1.8.5",
      users: 156,
      lastUpdated: "3 days ago",
      category: "Finance",
    },
    {
      id: "scheduling",
      name: "Employee Scheduling",
      description: "Workforce scheduling and management",
      icon: Calendar,
      iconBg: "#FFEDD5",
      iconColor: "#EA580C",
      status: "Active",
      statusColor: "#16A34A",
      statusBg: "#DCFCE7",
      version: "2.2.0",
      users: 198,
      lastUpdated: "5 days ago",
      category: "Operations",
    },
    {
      id: "helpdesk",
      name: "HelpDesk Pro",
      description: "Customer support and ticketing",
      icon: MessageSquare,
      iconBg: "#DBEAFE",
      iconColor: "#2563EB",
      status: "Active",
      statusColor: "#16A34A",
      statusBg: "#DCFCE7",
      version: "4.1.2",
      users: 134,
      lastUpdated: "1 day ago",
      category: "Support",
    },
    {
      id: "compliance",
      name: "Compliance Manager",
      description: "Regulatory compliance tracking",
      icon: FileText,
      iconBg: "#FEE2E2",
      iconColor: "#DC2626",
      status: "Inactive",
      statusColor: "#374151",
      statusBg: "#F3F4F6",
      version: "1.5.0",
      users: 0,
      lastUpdated: "2 months ago",
      category: "Compliance",
    },
    {
      id: "settings",
      name: "System Settings",
      description: "Global system configuration",
      icon: Settings,
      iconBg: "#F3F4F6",
      iconColor: "#6B7280",
      status: "System",
      statusColor: "#1D4ED8",
      statusBg: "#DBEAFE",
      version: "1.0.0",
      users: 8,
      lastUpdated: "Always active",
      category: "System",
    },
  ];

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#F9FAFB" }}>
      <Box sx={{ bgcolor: "#FFFFFF", borderBottom: "1px solid #E5E7EB", px: 4, py: 3 }}>
        <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }} justifyContent="space-between">
          <Box>
            <Typography variant="h4" fontWeight={700} color="#111827">
              Products & Applications
            </Typography>
            <Breadcrumbs sx={{ mt: 1, color: "#6B7280" }}>
              <Link component={RouterLink} to="/karnovate" underline="hover" color="inherit">
                Home
              </Link>
              <Typography color="#111827">Products & Apps</Typography>
            </Breadcrumbs>
          </Box>
          <Button variant="contained" sx={{ bgcolor: "#F97316", "&:hover": { bgcolor: "#EA580C" } }}>
            Add Product
          </Button>
        </Stack>
      </Box>

      <Box sx={{ px: 4, py: 4 }}>
        <Stack direction={{ xs: "column", lg: "row" }} spacing={3} sx={{ mb: 3 }}>
          {stats.map((stat) => (
            <Card key={stat.label} sx={{ flex: 1, borderRadius: 3, border: "1px solid #E5E7EB", bgcolor: stat.bg }}>
              <CardContent>
                <Typography variant="h4" fontWeight={700} color="#111827">
                  {stat.value}
                </Typography>
                <Typography variant="body2" color="#6B7280">
                  {stat.label}
                </Typography>
              </CardContent>
            </Card>
          ))}
        </Stack>

        <Card sx={{ borderRadius: 3, border: "1px solid #E5E7EB", mb: 3 }}>
          <CardContent>
            <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }}>
              <TextField fullWidth placeholder="Search products..." InputProps={{ startAdornment: <Search size={18} color="#9CA3AF" /> }} />
              <Select defaultValue="all-status" sx={{ minWidth: 180 }}>
                <MenuItem value="all-status">All Status</MenuItem>
                <MenuItem value="active">Active</MenuItem>
                <MenuItem value="inactive">Inactive</MenuItem>
              </Select>
              <Select defaultValue="all-categories" sx={{ minWidth: 180 }}>
                <MenuItem value="all-categories">All Categories</MenuItem>
                <MenuItem value="security">Security</MenuItem>
                <MenuItem value="hr">HR</MenuItem>
                <MenuItem value="finance">Finance</MenuItem>
              </Select>
              <Button variant="outlined" startIcon={<Filter size={16} />}>
                Filter
              </Button>
            </Stack>
          </CardContent>
        </Card>

        <Stack direction={{ xs: "column", lg: "row" }} spacing={3} flexWrap="wrap">
          {products.map((product) => {
            const Icon = product.icon;
            return (
              <Card
                key={product.id}
                component={RouterLink}
                to={`/karnovate/products/${product.id}`}
                sx={{
                  flex: "1 1 calc(50% - 12px)",
                  borderRadius: 3,
                  border: "1px solid #E5E7EB",
                  textDecoration: "none",
                  color: "inherit",
                }}
              >
                <CardContent>
                  <Stack direction={{ xs: "column", md: "row" }} spacing={2} justifyContent="space-between" alignItems={{ md: "center" }}>
                    <Stack direction="row" spacing={2} alignItems="center">
                      <Box sx={{ bgcolor: product.iconBg, p: 2, borderRadius: 3 }}>
                        <Icon size={24} color={product.iconColor} />
                      </Box>
                      <Box>
                        <Typography fontWeight={700} color="#111827">
                          {product.name}
                        </Typography>
                        <Typography variant="body2" color="#6B7280">
                          {product.description}
                        </Typography>
                      </Box>
                    </Stack>
                    <Chip label={product.status} sx={{ bgcolor: product.statusBg, color: product.statusColor, fontWeight: 600 }} />
                  </Stack>

                  <Stack direction={{ xs: "column", md: "row" }} spacing={3} sx={{ mt: 3 }}>
                    {[
                      { label: "Version", value: product.version },
                      { label: "Users", value: product.users },
                      { label: "Category", value: product.category },
                    ].map((item) => (
                      <Box key={item.label} sx={{ flex: 1 }}>
                        <Typography variant="caption" color="#6B7280">
                          {item.label}
                        </Typography>
                        <Typography variant="body2" fontWeight={600} color="#111827">
                          {item.value}
                        </Typography>
                      </Box>
                    ))}
                  </Stack>

                  <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mt: 3, pt: 2, borderTop: "1px solid #E5E7EB" }}>
                    <Typography variant="caption" color="#6B7280">
                      Updated {product.lastUpdated}
                    </Typography>
                    <Button variant="text" endIcon={<ArrowRight size={16} />} sx={{ color: "#2563EB" }}>
                      Manage
                    </Button>
                  </Stack>
                </CardContent>
              </Card>
            );
          })}
        </Stack>
      </Box>
    </Box>
  );
}
