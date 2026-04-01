import { Shield, Users, Crown, Eye, User, Settings, Edit } from "lucide-react";
import {
  Badge,
  Box,
  Breadcrumbs,
  Button,
  Card,
  CardContent,
  Chip,
  FormControl,
  Link,
  MenuItem,
  Select,
  Stack,
  Switch,
  Tab,
  Tabs,
  TextField,
  Typography,
} from "@mui/material";
import { Link as RouterLink } from "react-router";

export function ProductAccessRoles() {
  const tabs = [
    { id: "overview", label: "Product Overview" },
    { id: "users", label: "Users" },
    { id: "roles", label: "Roles", active: true },
    { id: "features", label: "Features" },
    { id: "access", label: "Effective Access" },
  ];

  const stats = [
    { label: "Total Roles", value: "12", color: "#2563EB" },
    { label: "Active", value: "9", color: "#16A34A" },
    { label: "System", value: "5", color: "#7C3AED" },
    { label: "Custom", value: "7", color: "#EA580C" },
  ];

  const roles = [
    {
      id: "super-admin",
      name: "Super Admin",
      type: "System Role",
      typeBg: "#FEE2E2",
      typeColor: "#B91C1C",
      description: "Complete system access with full administrative privileges",
      icon: Crown,
      iconBg: "#FEE2E2",
      iconColor: "#DC2626",
      users: 8,
      permissions: "All",
      enabled: true,
    },
    {
      id: "administrator",
      name: "Administrator",
      type: "System Role",
      typeBg: "#DBEAFE",
      typeColor: "#1D4ED8",
      description: "Full access to manage users, roles, and system settings",
      icon: Shield,
      iconBg: "#DBEAFE",
      iconColor: "#2563EB",
      users: 15,
      permissions: "45",
      enabled: true,
    },
    {
      id: "manager",
      name: "Manager",
      type: "System Role",
      typeBg: "#DCFCE7",
      typeColor: "#166534",
      description: "Manage team members and oversee project workflows",
      icon: Users,
      iconBg: "#DCFCE7",
      iconColor: "#16A34A",
      users: 42,
      permissions: "28",
      enabled: true,
    },
    {
      id: "power-user",
      name: "Power User",
      type: "Custom Role",
      typeBg: "#EDE9FE",
      typeColor: "#6D28D9",
      description: "Advanced user with extended permissions and features",
      icon: User,
      iconBg: "#EDE9FE",
      iconColor: "#7C3AED",
      users: 67,
      permissions: "22",
      enabled: true,
    },
    {
      id: "standard-user",
      name: "Standard User",
      type: "System Role",
      typeBg: "#FEF9C3",
      typeColor: "#854D0E",
      description: "Basic access to core features and functionalities",
      icon: User,
      iconBg: "#FEF9C3",
      iconColor: "#CA8A04",
      users: 115,
      permissions: "12",
      enabled: true,
    },
    {
      id: "viewer",
      name: "Viewer",
      type: "System Role",
      typeBg: "#F3F4F6",
      typeColor: "#374151",
      description: "Read-only access to view data and reports",
      icon: Eye,
      iconBg: "#F3F4F6",
      iconColor: "#4B5563",
      users: 0,
      permissions: "5",
      enabled: false,
    },
  ];

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#F9FAFB" }}>
      <Box sx={{ bgcolor: "#FFFFFF", borderBottom: "1px solid #E5E7EB", px: 4, py: 3 }}>
        <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }} justifyContent="space-between">
          <Box>
            <Typography variant="h4" fontWeight={700} color="#111827">
              Product Access Management
            </Typography>
            <Breadcrumbs sx={{ mt: 1, color: "#6B7280" }}>
              <Link component={RouterLink} to="/karnovate" underline="hover" color="inherit">
                Home
              </Link>
              <Link component={RouterLink} to="/karnovate/products" underline="hover" color="inherit">
                Products
              </Link>
              <Typography color="#111827">Access Management</Typography>
            </Breadcrumbs>
          </Box>
          <Stack direction="row" spacing={2} alignItems="center">
            <Badge badgeContent={3} color="error" />
            <Button variant="contained" sx={{ bgcolor: "#F97316", "&:hover": { bgcolor: "#EA580C" } }}>
              New Product
            </Button>
          </Stack>
        </Stack>
      </Box>

      <Box sx={{ px: 4, py: 4 }}>
        <Card sx={{ borderRadius: 3, border: "1px solid #E5E7EB", mb: 3 }}>
          <CardContent>
            <Stack direction={{ xs: "column", md: "row" }} spacing={3} alignItems={{ md: "center" }} justifyContent="space-between">
              <Stack direction="row" spacing={3} alignItems="center">
                <Box sx={{ bgcolor: "#2563EB", p: 2, borderRadius: 3 }}>
                  <Shield size={28} color="#FFFFFF" />
                </Box>
                <Box>
                  <Typography variant="h5" fontWeight={700} color="#111827">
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
                  Save Changes
                </Button>
              </Stack>
            </Stack>
          </CardContent>
        </Card>

        <Card sx={{ borderRadius: 3, border: "1px solid #E5E7EB", mb: 3 }}>
          <CardContent>
            <Tabs value="roles" sx={{ mb: 2 }}>
              {tabs.map((tab) => (
                <Tab key={tab.id} label={tab.label} value={tab.id} />
              ))}
            </Tabs>
            <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }} justifyContent="space-between" sx={{ mb: 3 }}>
              <Box>
                <Typography variant="h6" fontWeight={600} color="#111827">
                  Role Management
                </Typography>
                <Typography variant="body2" color="#6B7280">
                  Configure role-based access control for IAM Security Suite
                </Typography>
              </Box>
              <Button variant="contained" sx={{ bgcolor: "#2563EB", "&:hover": { bgcolor: "#1D4ED8" } }}>
                Create New Role
              </Button>
            </Stack>

            <Stack direction={{ xs: "column", md: "row" }} spacing={2} sx={{ mb: 3 }}>
              <TextField fullWidth placeholder="Search roles by name or description..." />
              <FormControl sx={{ minWidth: 180 }}>
                <Select defaultValue="all-types">
                  <MenuItem value="all-types">All Types</MenuItem>
                  <MenuItem value="system">System</MenuItem>
                  <MenuItem value="custom">Custom</MenuItem>
                </Select>
              </FormControl>
              <FormControl sx={{ minWidth: 180 }}>
                <Select defaultValue="all-status">
                  <MenuItem value="all-status">All Status</MenuItem>
                  <MenuItem value="active">Active</MenuItem>
                  <MenuItem value="inactive">Inactive</MenuItem>
                </Select>
              </FormControl>
            </Stack>

            <Stack direction={{ xs: "column", md: "row" }} spacing={2} sx={{ mb: 3 }}>
              {stats.map((stat) => (
                <Box key={stat.label} sx={{ flex: 1, bgcolor: "#F9FAFB", borderRadius: 2, p: 2, textAlign: "center" }}>
                  <Typography variant="h4" fontWeight={700} sx={{ color: stat.color }}>
                    {stat.value}
                  </Typography>
                  <Typography variant="body2" color="#6B7280">
                    {stat.label}
                  </Typography>
                </Box>
              ))}
            </Stack>

            <Stack direction={{ xs: "column", md: "row" }} spacing={2} flexWrap="wrap">
              {roles.map((role) => {
                const Icon = role.icon;
                return (
                  <Card key={role.id} variant="outlined" sx={{ flex: "1 1 calc(50% - 16px)", borderRadius: 2, borderColor: "#E5E7EB" }}>
                    <CardContent>
                      <Stack direction="row" justifyContent="space-between" alignItems="flex-start" sx={{ mb: 2 }}>
                        <Stack direction="row" spacing={2} alignItems="center">
                          <Box sx={{ bgcolor: role.iconBg, p: 1.5, borderRadius: 2 }}>
                            <Icon size={20} color={role.iconColor} />
                          </Box>
                          <Box>
                            <Typography fontWeight={700} color="#111827">
                              {role.name}
                            </Typography>
                            <Chip label={role.type} size="small" sx={{ bgcolor: role.typeBg, color: role.typeColor, fontWeight: 600, mt: 0.5 }} />
                          </Box>
                        </Stack>
                        <Switch checked={role.enabled} />
                      </Stack>
                      <Typography variant="body2" color="#6B7280" sx={{ mb: 2 }}>
                        {role.description}
                      </Typography>
                      <Stack direction="row" justifyContent="space-between" sx={{ mb: 2 }}>
                        <Typography variant="body2" color="#6B7280">
                          Users: <Box component="span" sx={{ color: "#111827", fontWeight: 600 }}>{role.users}</Box>
                        </Typography>
                        <Typography variant="body2" color="#6B7280">
                          Permissions: <Box component="span" sx={{ color: "#111827", fontWeight: 600 }}>{role.permissions}</Box>
                        </Typography>
                      </Stack>
                      <Stack direction="row" spacing={1} sx={{ pt: 2, borderTop: "1px solid #E5E7EB" }}>
                        <Button variant="text" startIcon={<Edit size={16} />} sx={{ color: "#2563EB" }}>
                          Edit
                        </Button>
                        <Button variant="text" startIcon={<Eye size={16} />} sx={{ color: "#6B7280" }}>
                          View
                        </Button>
                      </Stack>
                    </CardContent>
                  </Card>
                );
              })}
            </Stack>
          </CardContent>
        </Card>
      </Box>
    </Box>
  );
}
