import { Shield, Users, MessageSquare, Briefcase, BarChart3, Grid3x3, List, Search, Bell } from "lucide-react";
import {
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
import { Link as RouterLink } from "react-router";

export function ProductsAppsGridView() {
  const stats = [
    { label: "Total Products", value: "6", icon: Grid3x3, color: "#2563EB", bg: "#EFF6FF" },
    { label: "Active", value: "3", icon: Shield, color: "#16A34A", bg: "#ECFDF3" },
    { label: "Pending", value: "2", icon: MessageSquare, color: "#CA8A04", bg: "#FEF9C3" },
    { label: "Inactive", value: "1", icon: MessageSquare, color: "#6B7280", bg: "#F3F4F6" },
  ];

  const products = [
    {
      id: "iam",
      name: "Identity & Access Management",
      description: "Core authentication and authorization",
      icon: Shield,
      iconBg: "#DBEAFE",
      iconColor: "#2563EB",
      status: "Active",
      statusColor: "#16A34A",
      statusBg: "#DCFCE7",
      users: 1247,
      tenants: 24,
      badge: "Active",
    },
    {
      id: "hrm",
      name: "Human Resource Management",
      description: "Employee management and HR workflows",
      icon: Users,
      iconBg: "#EDE9FE",
      iconColor: "#7C3AED",
      status: "Pending",
      statusColor: "#CA8A04",
      statusBg: "#FEF9C3",
      employees: 0,
      departments: 0,
      badge: "Pending",
    },
    {
      id: "ticketing",
      name: "Ticketing System",
      description: "Support ticket management",
      icon: MessageSquare,
      iconBg: "#DCFCE7",
      iconColor: "#16A34A",
      status: "Inactive",
      statusColor: "#6B7280",
      statusBg: "#F3F4F6",
      tickets: 0,
      agents: 0,
      badge: "Inactive",
    },
    {
      id: "crm",
      name: "Customer Relationship Manager",
      description: "Customer data and sales pipeline",
      icon: Briefcase,
      iconBg: "#FFEDD5",
      iconColor: "#EA580C",
      status: "Active",
      statusColor: "#16A34A",
      statusBg: "#DCFCE7",
      customers: 892,
      deals: 156,
      badge: "Active",
    },
    {
      id: "analytics",
      name: "Business Analytics",
      description: "Data insights and reporting",
      icon: BarChart3,
      iconBg: "#DBEAFE",
      iconColor: "#2563EB",
      status: "Pending",
      statusColor: "#CA8A04",
      statusBg: "#FEF9C3",
      reports: 0,
      badge: "Pending",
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
              <Link component={RouterLink} to="/karnovate/iam" underline="hover" color="inherit">
                IAM
              </Link>
              <Typography color="#111827">Products & Apps</Typography>
            </Breadcrumbs>
          </Box>
          <Stack direction="row" spacing={2} alignItems="center">
            <Badge badgeContent={3} color="error">
              <IconButton sx={{ border: "1px solid #E5E7EB" }}>
                <Bell size={18} />
              </IconButton>
            </Badge>
            <Button variant="contained" sx={{ bgcolor: "#F97316", "&:hover": { bgcolor: "#EA580C" } }}>
              Add Product
            </Button>
          </Stack>
        </Stack>
      </Box>

      <Box sx={{ px: 4, py: 4 }}>
        <Stack direction={{ xs: "column", lg: "row" }} spacing={3} sx={{ mb: 3 }}>
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <Card key={stat.label} sx={{ flex: 1, borderRadius: 3, border: "1px solid #E5E7EB", bgcolor: stat.bg }}>
                <CardContent>
                  <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
                    <Box sx={{ bgcolor: "#FFFFFF", p: 1, borderRadius: 2 }}>
                      <Icon size={18} color={stat.color} />
                    </Box>
                    <Typography variant="body2" color="#6B7280">
                      {stat.label}
                    </Typography>
                  </Stack>
                  <Typography variant="h4" fontWeight={700} color="#111827">
                    {stat.value}
                  </Typography>
                </CardContent>
              </Card>
            );
          })}
        </Stack>

        <Card sx={{ borderRadius: 3, border: "1px solid #E5E7EB", mb: 3 }}>
          <CardContent>
            <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }} justifyContent="space-between">
              <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }} sx={{ flex: 1 }}>
                <TextField fullWidth placeholder="Search products..." InputProps={{ startAdornment: <Search size={18} color="#9CA3AF" /> }} />
                <Button variant="outlined">All Status</Button>
                <Button variant="outlined">All Categories</Button>
              </Stack>
              <Stack direction="row" spacing={1}>
                <Button variant="outlined" size="small" startIcon={<Grid3x3 size={16} />} sx={{ bgcolor: "#F3F4F6" }}>
                  Grid
                </Button>
                <Button variant="outlined" size="small" startIcon={<List size={16} />}>
                  List
                </Button>
              </Stack>
            </Stack>
          </CardContent>
        </Card>

        <Stack direction={{ xs: "column", lg: "row" }} spacing={3} flexWrap="wrap">
          {products.map((product) => {
            const Icon = product.icon;
            return (
              <Card key={product.id} sx={{ flex: "1 1 calc(33.33% - 16px)", borderRadius: 3, border: "1px solid #E5E7EB" }}>
                <CardContent>
                  <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
                    <Box sx={{ bgcolor: product.iconBg, p: 2, borderRadius: 2 }}>
                      <Icon size={24} color={product.iconColor} />
                    </Box>
                    <Chip label={product.badge} sx={{ bgcolor: product.statusBg, color: product.statusColor, fontWeight: 600 }} />
                  </Stack>

                  <Typography fontWeight={700} color="#111827" sx={{ mb: 1 }}>
                    {product.name}
                  </Typography>
                  <Typography variant="body2" color="#6B7280" sx={{ mb: 3 }}>
                    {product.description}
                  </Typography>

                  <Stack direction={{ xs: "column", sm: "row" }} spacing={2} sx={{ mb: 3 }}>
                    {product.users !== undefined && (
                      <Box>
                        <Typography variant="h5" fontWeight={700} color="#111827">
                          {product.users.toLocaleString()}
                        </Typography>
                        <Typography variant="caption" color="#6B7280">
                          Users
                        </Typography>
                      </Box>
                    )}
                    {product.tenants !== undefined && (
                      <Box>
                        <Typography variant="h5" fontWeight={700} color="#111827">
                          {product.tenants}
                        </Typography>
                        <Typography variant="caption" color="#6B7280">
                          Tenants
                        </Typography>
                      </Box>
                    )}
                    {product.employees !== undefined && (
                      <Box>
                        <Typography variant="h5" fontWeight={700} color="#111827">
                          {product.employees}
                        </Typography>
                        <Typography variant="caption" color="#6B7280">
                          Employees
                        </Typography>
                      </Box>
                    )}
                    {product.departments !== undefined && (
                      <Box>
                        <Typography variant="h5" fontWeight={700} color="#111827">
                          {product.departments}
                        </Typography>
                        <Typography variant="caption" color="#6B7280">
                          Departments
                        </Typography>
                      </Box>
                    )}
                    {product.tickets !== undefined && (
                      <Box>
                        <Typography variant="h5" fontWeight={700} color="#111827">
                          {product.tickets}
                        </Typography>
                        <Typography variant="caption" color="#6B7280">
                          Tickets
                        </Typography>
                      </Box>
                    )}
                    {product.agents !== undefined && (
                      <Box>
                        <Typography variant="h5" fontWeight={700} color="#111827">
                          {product.agents}
                        </Typography>
                        <Typography variant="caption" color="#6B7280">
                          Agents
                        </Typography>
                      </Box>
                    )}
                    {product.customers !== undefined && (
                      <Box>
                        <Typography variant="h5" fontWeight={700} color="#111827">
                          {product.customers}
                        </Typography>
                        <Typography variant="caption" color="#6B7280">
                          Customers
                        </Typography>
                      </Box>
                    )}
                    {product.deals !== undefined && (
                      <Box>
                        <Typography variant="h5" fontWeight={700} color="#111827">
                          {product.deals}
                        </Typography>
                        <Typography variant="caption" color="#6B7280">
                          Deals
                        </Typography>
                      </Box>
                    )}
                    {product.reports !== undefined && (
                      <Box>
                        <Typography variant="h5" fontWeight={700} color="#111827">
                          {product.reports}
                        </Typography>
                        <Typography variant="caption" color="#6B7280">
                          Reports
                        </Typography>
                      </Box>
                    )}
                  </Stack>

                  <Button fullWidth variant="contained" sx={{ bgcolor: product.status === "Active" ? "#2563EB" : "#F97316", "&:hover": { bgcolor: product.status === "Active" ? "#1D4ED8" : "#EA580C" } }}>
                    {product.status === "Active" ? "Manage Product" : "Enable Product"}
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
