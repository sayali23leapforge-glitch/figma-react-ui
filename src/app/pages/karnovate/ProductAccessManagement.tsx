import { Shield, Settings, Users, Search, BarChart3, UserCog, FileText, Edit3, ClipboardList } from "lucide-react";
import {
  Avatar,
  Box,
  Breadcrumbs,
  Button,
  Card,
  CardContent,
  Chip,
  Link,
  MenuItem,
  Select,
  Stack,
  Tab,
  Tabs,
  TextField,
  Typography,
} from "@mui/material";
import { Link as RouterLink } from "react-router";

export function ProductAccessManagement() {
  const tabs = [
    { name: "Overview", icon: BarChart3, path: "/karnovate/product-access-management" },
    { name: "Users", icon: Users, path: "/karnovate/product-access-management" },
    { name: "Roles", icon: UserCog, path: "/karnovate/product-access-management" },
    { name: "Features", icon: FileText, path: "/karnovate/product-access-management" },
    { name: "Access", icon: Shield, path: "/karnovate/product-access-detail" },
  ];

  const assignedRoles = [
    { icon: UserCog, name: "Administrator", desc: "Full system management access", perms: 42, color: "#7C3AED" },
    { icon: Users, name: "Team Lead", desc: "Project management features", perms: 22, color: "#EA580C" },
    { icon: Shield, name: "Finance Viewer", desc: "Read-only financial data", perms: 8, color: "#2563EB" },
  ];

  const quickActions = [
    {
      title: "View Detailed Breakdown",
      description: "See all permissions by category",
      icon: ClipboardList,
      path: "/karnovate/product-access-detail",
      color: "#DBEAFE",
      iconColor: "#2563EB",
    },
    {
      title: "Modify User Access",
      description: "Edit roles and permissions",
      icon: Edit3,
      path: "/karnovate/edit-user-profile",
      color: "#DCFCE7",
      iconColor: "#16A34A",
    },
    {
      title: "View Activity Log",
      description: "Recent access changes",
      icon: FileText,
      path: "/karnovate/audit-logs-filtered",
      color: "#EDE9FE",
      iconColor: "#7C3AED",
    },
  ];

  return (
    <Box sx={{ p: 3 }}>
      <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }} justifyContent="space-between" sx={{ mb: 3 }}>
        <Box>
          <Typography variant="h5" fontWeight={700} color="#111827">
            Product Access Management
          </Typography>
          <Breadcrumbs sx={{ color: "#6B7280", mt: 0.5 }}>
            <Link component={RouterLink} to="/karnovate" underline="hover" color="#2563EB">
              Home
            </Link>
            <Link component={RouterLink} to="/karnovate/apps" underline="hover" color="#2563EB">
              Products
            </Link>
            <Typography color="#111827">Access Management</Typography>
          </Breadcrumbs>
        </Box>
        <Button
          component={RouterLink}
          to="/karnovate/enable-product"
          variant="contained"
          sx={{ bgcolor: "#F97316", "&:hover": { bgcolor: "#EA580C" } }}
        >
          New Product
        </Button>
      </Stack>

      <Card sx={{ borderRadius: 3, border: "1px solid #E5E7EB", mb: 3 }}>
        <CardContent>
          <Stack direction={{ xs: "column", md: "row" }} spacing={3} alignItems={{ md: "center" }} justifyContent="space-between">
            <Stack direction="row" spacing={3} alignItems="center">
              <Box sx={{ width: 64, height: 64, bgcolor: "#2563EB", borderRadius: 3, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Shield size={28} color="#FFFFFF" />
              </Box>
              <Box>
                <Typography variant="h6" fontWeight={700} color="#111827">
                  IAM Security Suite
                </Typography>
                <Typography variant="body2" color="#6B7280">
                  Identity and Access Management Platform
                </Typography>
                <Stack direction="row" spacing={2} sx={{ mt: 1 }}>
                  <Chip label="Active" size="small" sx={{ bgcolor: "#DCFCE7", color: "#166534", fontWeight: 600 }} />
                  <Typography variant="body2" color="#6B7280">
                    Version 2.1.0
                  </Typography>
                  <Typography variant="body2" color="#6B7280">
                    247 Users
                  </Typography>
                </Stack>
              </Box>
            </Stack>
            <Stack direction="row" spacing={2}>
              <Button variant="outlined" startIcon={<Settings size={16} />}>
                Configure
              </Button>
              <Button variant="contained" sx={{ bgcolor: "#2563EB", "&:hover": { bgcolor: "#1D4ED8" } }}>
                Save
              </Button>
            </Stack>
          </Stack>

          <Tabs value={0} sx={{ mt: 3, borderBottom: "1px solid #E5E7EB" }}>
            {tabs.map((tab, index) => {
              const Icon = tab.icon;
              return <Tab key={tab.name} label={tab.name} value={index} icon={<Icon size={16} />} iconPosition="start" />;
            })}
          </Tabs>
        </CardContent>
      </Card>

      <Card sx={{ borderRadius: 3, border: "1px solid #E5E7EB", mb: 3 }}>
        <CardContent>
          <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }} justifyContent="space-between" sx={{ mb: 2 }}>
            <Typography fontWeight={700} color="#111827">
              Effective Access Analysis
            </Typography>
            <Button variant="text" startIcon={<BarChart3 size={16} />} sx={{ color: "#2563EB" }}>
              Export Report
            </Button>
          </Stack>
          <Typography variant="body2" color="#6B7280" sx={{ mb: 3 }}>
            View comprehensive permissions for a specific user across all roles
          </Typography>
          <Stack direction={{ xs: "column", md: "row" }} spacing={3} sx={{ mb: 3 }}>
            <Box sx={{ flex: 1 }}>
              <Typography variant="body2" fontWeight={600} color="#374151" sx={{ mb: 1 }}>
                Select User
              </Typography>
              <TextField fullWidth defaultValue="Sarah Johnson - sarah.johnson@company.com" placeholder="Search users..." />
            </Box>
            <Box sx={{ flex: 1 }}>
              <Typography variant="body2" fontWeight={600} color="#374151" sx={{ mb: 1 }}>
                Filter by Permission Type
              </Typography>
              <Select fullWidth defaultValue="All Permissions">
                <MenuItem value="All Permissions">All Permissions</MenuItem>
                <MenuItem value="Read Only">Read Only</MenuItem>
                <MenuItem value="Write Access">Write Access</MenuItem>
                <MenuItem value="Admin Access">Admin Access</MenuItem>
              </Select>
            </Box>
          </Stack>

          <Card sx={{ bgcolor: "#EFF6FF", border: "1px solid #BFDBFE", mb: 3 }}>
            <CardContent>
              <Stack direction={{ xs: "column", md: "row" }} spacing={3} alignItems={{ md: "center" }}>
                <Avatar src="https://i.pravatar.cc/150?img=5" sx={{ width: 64, height: 64 }} />
                <Box sx={{ flex: 1 }}>
                  <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 0.5 }}>
                    <Typography fontWeight={700} color="#111827">
                      Sarah Johnson
                    </Typography>
                    <Chip label="Active User" size="small" sx={{ bgcolor: "#DCFCE7", color: "#166534", fontWeight: 600 }} />
                    <Chip label="Verified" size="small" sx={{ bgcolor: "#DBEAFE", color: "#1D4ED8", fontWeight: 600 }} />
                  </Stack>
                  <Typography variant="body2" color="#6B7280">
                    sarah.johnson@company.com
                  </Typography>
                </Box>
              </Stack>
              <Stack direction={{ xs: "column", md: "row" }} spacing={3} sx={{ mt: 3 }}>
                <Box>
                  <Typography variant="body2" color="#6B7280">
                    Assigned Roles
                  </Typography>
                  <Typography variant="h5" fontWeight={700} color="#111827">
                    3
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="body2" color="#6B7280">
                    Total Permissions
                  </Typography>
                  <Typography variant="h5" fontWeight={700} color="#2563EB">
                    47
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="body2" color="#6B7280">
                    Access Level
                  </Typography>
                  <Typography variant="h5" fontWeight={700} color="#7C3AED">
                    12
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="body2" color="#6B7280">
                    Last Login
                  </Typography>
                  <Typography variant="body2" fontWeight={700} color="#111827">
                    2 hours ago
                  </Typography>
                </Box>
              </Stack>
            </CardContent>
          </Card>

          <Typography fontWeight={700} color="#111827" sx={{ mb: 2 }}>
            Assigned Roles Summary
          </Typography>
          <Stack direction={{ xs: "column", md: "row" }} spacing={2}>
            {assignedRoles.map((role) => {
              const Icon = role.icon;
              return (
                <Card key={role.name} variant="outlined" sx={{ flex: 1, borderRadius: 2, borderColor: role.color }}>
                  <CardContent>
                    <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
                      <Box sx={{ width: 40, height: 40, bgcolor: role.color, borderRadius: 2, display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <Icon size={18} color="#FFFFFF" />
                      </Box>
                      <Box sx={{ flex: 1 }}>
                        <Typography fontWeight={700} color="#111827">
                          {role.name}
                        </Typography>
                        <Typography variant="caption" color="#6B7280">
                          {role.desc}
                        </Typography>
                      </Box>
                    </Stack>
                    <Stack direction="row" justifyContent="space-between" alignItems="center">
                      <Typography variant="body2" color="#6B7280">
                        Permissions:
                      </Typography>
                      <Typography fontWeight={700} color="#111827">
                        {role.perms}
                      </Typography>
                    </Stack>
                  </CardContent>
                </Card>
              );
            })}
          </Stack>
        </CardContent>
      </Card>

      <Stack direction={{ xs: "column", md: "row" }} spacing={2}>
        {quickActions.map((action) => {
          const Icon = action.icon;
          return (
            <Card
              key={action.title}
              component={RouterLink}
              to={action.path}
              sx={{ flex: 1, borderRadius: 2, border: "1px solid #E5E7EB", textDecoration: "none" }}
            >
              <CardContent>
                <Stack direction="row" spacing={2} alignItems="center">
                  <Box sx={{ width: 40, height: 40, bgcolor: action.color, borderRadius: 2, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Icon size={18} color={action.iconColor} />
                  </Box>
                  <Box>
                    <Typography fontWeight={700} color="#111827">
                      {action.title}
                    </Typography>
                    <Typography variant="caption" color="#6B7280">
                      {action.description}
                    </Typography>
                  </Box>
                </Stack>
              </CardContent>
            </Card>
          );
        })}
      </Stack>
    </Box>
  );
}
