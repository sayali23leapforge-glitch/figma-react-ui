import { Shield, Crown, Users, User, Eye, Edit2, CheckCircle2, Bell, Info, Settings } from "lucide-react";
import {
  Alert,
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
  Tab,
  Tabs,
  TextField,
  Typography,
} from "@mui/material";
import { Link as RouterLink, useNavigate } from "react-router";
import { useState } from "react";

export function ProductAccessRolesGrid() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("roles");
  const [showSuccessBanner, setShowSuccessBanner] = useState(true);

  const [roles, setRoles] = useState([
    {
      id: "super-admin",
      name: "Super Admin",
      type: "System Role",
      icon: Crown,
      iconBg: "#EF4444",
      iconColor: "#FFFFFF",
      description: "Complete system access with full administrative privileges",
      users: 8,
      permissions: "All",
      enabled: true,
    },
    {
      id: "administrator",
      name: "Administrator",
      type: "System Role",
      icon: Shield,
      iconBg: "#3B82F6",
      iconColor: "#FFFFFF",
      description: "Full access to manage users, roles, and system settings",
      users: 15,
      permissions: "45",
      enabled: true,
    },
    {
      id: "manager",
      name: "Manager",
      type: "System Role",
      icon: Users,
      iconBg: "#22C55E",
      iconColor: "#FFFFFF",
      description: "Manage team members and oversee project workflows",
      users: 42,
      permissions: "28",
      enabled: true,
    },
    {
      id: "power-user",
      name: "Power User",
      type: "Custom Role",
      icon: User,
      iconBg: "#8B5CF6",
      iconColor: "#FFFFFF",
      description: "Advanced user with extended permissions for complex tasks",
      users: 31,
      permissions: "35",
      enabled: false,
    },
    {
      id: "team-lead",
      name: "Team Lead",
      type: "Custom Role",
      icon: Users,
      iconBg: "#8B5CF6",
      iconColor: "#FFFFFF",
      description: "Lead teams with access to project management features",
      users: 28,
      permissions: "22",
      enabled: true,
    },
    {
      id: "standard-user",
      name: "Standard User",
      type: "System Role",
      icon: User,
      iconBg: "#6B7280",
      iconColor: "#FFFFFF",
      description: "Basic access for everyday tasks and collaboration",
      users: 123,
      permissions: "12",
      enabled: true,
    },
  ]);

  const handleToggle = (roleId: string) => {
    setRoles((prev) => prev.map((role) => (role.id === roleId ? { ...role, enabled: !role.enabled } : role)));
  };

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#F9FAFB" }}>
      <Box sx={{ bgcolor: "#FFFFFF", borderBottom: "1px solid #E5E7EB", px: 4, py: 3 }}>
        <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }} justifyContent="space-between">
          <Box>
            <Typography variant="h4" fontWeight={700} color="#111827">
              Product Access Management
            </Typography>
            <Breadcrumbs sx={{ mt: 1, color: "#6B7280" }}>
              <Link component={RouterLink} to="/karnovate" underline="hover" color="#2563EB">
                Home
              </Link>
              <Link component={RouterLink} to="/karnovate/products" underline="hover" color="#2563EB">
                Products
              </Link>
              <Typography color="#111827">Access Management</Typography>
            </Breadcrumbs>
          </Box>
          <Stack direction="row" spacing={2} alignItems="center">
            <Badge badgeContent={3} color="error">
              <IconButton sx={{ border: "1px solid #E5E7EB" }}>
                <Bell size={18} />
              </IconButton>
            </Badge>
            <Button variant="contained" sx={{ bgcolor: "#F97316", "&:hover": { bgcolor: "#EA580C" } }}>
              New Product
            </Button>
          </Stack>
        </Stack>
      </Box>

      <Box sx={{ maxWidth: 1200, mx: "auto", px: 4, py: 4 }}>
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
                    <Stack direction="row" spacing={1} alignItems="center">
                      <Box sx={{ width: 8, height: 8, bgcolor: "#22C55E", borderRadius: "999px" }} />
                      <Typography variant="body2" color="#6B7280">
                        Active
                      </Typography>
                    </Stack>
                    <Typography variant="body2" color="#9CA3AF">
                      Version 2.1.0
                    </Typography>
                    <Typography variant="body2" color="#9CA3AF">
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

        <Card sx={{ borderRadius: 3, border: "1px solid #E5E7EB" }}>
          <Tabs value={activeTab} onChange={(_, value) => setActiveTab(value)} sx={{ px: 2, borderBottom: "1px solid #E5E7EB" }}>
            <Tab value="overview" label="Overview" icon={<Info size={16} />} iconPosition="start" />
            <Tab value="users" label="Users" icon={<Users size={16} />} iconPosition="start" />
            <Tab value="roles" label="Roles" icon={<Shield size={16} />} iconPosition="start" />
            <Tab value="features" label="Features" icon={<Settings size={16} />} iconPosition="start" />
            <Tab value="access" label="Access" icon={<Shield size={16} />} iconPosition="start" />
          </Tabs>

          {showSuccessBanner && (
            <Alert
              severity="success"
              icon={<CheckCircle2 size={18} />}
              action={
                <IconButton size="small" onClick={() => setShowSuccessBanner(false)}>
                  <Eye size={16} />
                </IconButton>
              }
              sx={{ borderRadius: 0 }}
            >
              <Typography fontWeight={700}>Changes Saved Successfully</Typography>
              <Typography variant="body2">Role access permissions have been updated and saved to the system.</Typography>
            </Alert>
          )}

          <CardContent>
            <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }} justifyContent="space-between" sx={{ mb: 3 }}>
              <Box>
                <Typography variant="h6" fontWeight={700} color="#111827">
                  Role Management
                </Typography>
                <Typography variant="body2" color="#6B7280">
                  Configure role-based access control for IAM Security Suite
                </Typography>
              </Box>
              <Button variant="contained" sx={{ bgcolor: "#2563EB", "&:hover": { bgcolor: "#1D4ED8" } }} onClick={() => navigate("/karnovate/create-new-role")}> 
                Create New Role
              </Button>
            </Stack>

            <Stack direction={{ xs: "column", md: "row" }} spacing={2} sx={{ mb: 3 }}>
              <TextField fullWidth placeholder="Search roles by name or description..." />
              <Button variant="outlined">All Types</Button>
              <Button variant="outlined">All Status</Button>
            </Stack>

            <Stack direction={{ xs: "column", md: "row" }} spacing={2} sx={{ mb: 4 }}>
              {[
                { label: "Total Roles", value: "12", color: "#2563EB" },
                { label: "Active", value: "8", color: "#16A34A" },
                { label: "System", value: "5", color: "#7C3AED" },
                { label: "Custom", value: "7", color: "#EA580C" },
              ].map((stat) => (
                <Box key={stat.label} sx={{ flex: 1, textAlign: "center" }}>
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
                  <Card key={role.id} variant="outlined" sx={{ flex: "1 1 calc(50% - 16px)", borderRadius: 3, borderColor: "#E5E7EB" }}>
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
                            <Chip label={role.type} size="small" sx={{ bgcolor: role.type === "System Role" ? "#DBEAFE" : "#FFEDD5", color: role.type === "System Role" ? "#1D4ED8" : "#9A3412", fontWeight: 600 }} />
                          </Box>
                        </Stack>
                        <Switch checked={role.enabled} onChange={() => handleToggle(role.id)} />
                      </Stack>

                      <Typography variant="body2" color="#6B7280" sx={{ mb: 2 }}>
                        {role.description}
                      </Typography>

                      <Stack direction="row" spacing={2} sx={{ mb: 2 }}>
                        <Box>
                          <Typography variant="caption" color="#6B7280">
                            Users:
                          </Typography>
                          <Typography fontWeight={700} color="#111827">
                            {role.users}
                          </Typography>
                        </Box>
                        <Box>
                          <Typography variant="caption" color="#6B7280">
                            Permissions:
                          </Typography>
                          <Typography fontWeight={700} color="#111827">
                            {role.permissions}
                          </Typography>
                        </Box>
                      </Stack>

                      <Stack direction="row" spacing={1}>
                        <Button variant="outlined" size="small" fullWidth startIcon={<Edit2 size={16} />} onClick={() => navigate(`/karnovate/roles/${role.id}`)}>
                          Edit
                        </Button>
                        <Button variant="outlined" size="small" fullWidth startIcon={<Eye size={16} />} onClick={() => navigate(`/karnovate/roles/${role.id}`)}>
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
