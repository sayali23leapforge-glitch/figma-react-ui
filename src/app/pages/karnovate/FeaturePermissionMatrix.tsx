import { useState } from "react";
import {
  Box,
  Breadcrumbs,
  Button,
  Checkbox,
  IconButton,
  Link as MuiLink,
  Paper,
  Stack,
  Switch,
  Tab,
  Tabs,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import { Link as RouterLink } from "react-router";
import ShieldIcon from "@mui/icons-material/Shield";
import PeopleIcon from "@mui/icons-material/People";
import BarChartIcon from "@mui/icons-material/BarChart";
import SettingsIcon from "@mui/icons-material/Settings";
import FlashOnIcon from "@mui/icons-material/FlashOn";
import NotificationsIcon from "@mui/icons-material/Notifications";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";
import PersonIcon from "@mui/icons-material/Person";
import VisibilityIcon from "@mui/icons-material/Visibility";
import EditIcon from "@mui/icons-material/Edit";
import FilterListIcon from "@mui/icons-material/FilterList";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import LockIcon from "@mui/icons-material/Lock";
import DownloadIcon from "@mui/icons-material/Download";

export function FeaturePermissionMatrix() {
  const [activeTab, setActiveTab] = useState("features");

  const roles = [
    { id: "super-admin", name: "Super Admin", users: "8 users", icon: <EmojiEventsIcon />, color: "#b91c1c" },
    { id: "admin", name: "Admin", users: "24 users", icon: <ShieldIcon />, color: "#1d4ed8" },
    { id: "manager", name: "Manager", users: "42 users", icon: <PeopleIcon />, color: "#15803d" },
    { id: "editor", name: "Editor", users: "82 users", icon: <EditIcon />, color: "#c2410c" },
    { id: "viewer", name: "Viewer", users: "98 users", icon: <VisibilityIcon />, color: "#4b5563" },
  ];

  const [features, setFeatures] = useState([
    {
      id: "user-management",
      icon: <PeopleIcon />,
      iconBg: "#e3f2fd",
      iconColor: "#1d4ed8",
      name: "User Management",
      description: "Create, edit, delete users",
      permissions: {
        "super-admin": true,
        admin: true,
        manager: true,
        editor: false,
        viewer: false,
      },
    },
    {
      id: "role-management",
      icon: <ShieldIcon />,
      iconBg: "#dcfce7",
      iconColor: "#15803d",
      name: "Role Management",
      description: "Define and assign roles",
      permissions: {
        "super-admin": true,
        admin: true,
        manager: false,
        editor: false,
        viewer: false,
      },
    },
    {
      id: "analytics-reports",
      icon: <BarChartIcon />,
      iconBg: "#f3e8ff",
      iconColor: "#6b21a8",
      name: "Analytics & Reports",
      description: "View and generate reports",
      permissions: {
        "super-admin": true,
        admin: true,
        manager: true,
        editor: true,
        viewer: true,
      },
    },
    {
      id: "system-configuration",
      icon: <SettingsIcon />,
      iconBg: "#ffedd5",
      iconColor: "#c2410c",
      name: "System Configuration",
      description: "Configure system settings",
      permissions: {
        "super-admin": true,
        admin: true,
        manager: false,
        editor: false,
        viewer: false,
      },
    },
    {
      id: "api-access",
      icon: <FlashOnIcon />,
      iconBg: "#fee2e2",
      iconColor: "#b91c1c",
      name: "API Access",
      description: "Manage API keys and tokens",
      permissions: {
        "super-admin": true,
        admin: true,
        manager: false,
        editor: false,
        viewer: false,
      },
    },
    {
      id: "notifications",
      icon: <NotificationsIcon />,
      iconBg: "#e3f2fd",
      iconColor: "#1d4ed8",
      name: "Notifications",
      description: "Send and manage notifications",
      permissions: {
        "super-admin": true,
        admin: true,
        manager: true,
        editor: true,
        viewer: true,
      },
    },
  ]);

  const handleToggle = (featureId: string, roleId: string) => {
    setFeatures((prev) =>
      prev.map((feature) =>
        feature.id === featureId
          ? {
              ...feature,
              permissions: {
                ...feature.permissions,
                [roleId]: !feature.permissions[roleId as keyof typeof feature.permissions],
              },
            }
          : feature
      )
    );
  };

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#f8fafc" }}>
      <Box sx={{ bgcolor: "#fff", borderBottom: "1px solid", borderColor: "divider", px: 4, py: 3 }}>
        <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }} justifyContent="space-between">
          <Box>
            <Typography variant="h4" fontWeight={700} color="text.primary">
              Product Access Management
            </Typography>
            <Breadcrumbs sx={{ mt: 1 }}>
              <MuiLink component={RouterLink} to="/karnovate" underline="hover" color="primary">
                Home
              </MuiLink>
              <MuiLink component={RouterLink} to="/karnovate/products" underline="hover" color="primary">
                Products
              </MuiLink>
              <Typography color="text.primary">Access Management</Typography>
            </Breadcrumbs>
          </Box>
          <Stack direction="row" spacing={2} alignItems="center">
            <Box sx={{ position: "relative" }}>
              <IconButton>
                <NotificationsIcon />
              </IconButton>
              <Box
                sx={{
                  position: "absolute",
                  top: -4,
                  right: -4,
                  width: 20,
                  height: 20,
                  bgcolor: "#ef4444",
                  color: "#fff",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 12,
                  fontWeight: 700,
                }}
              >
                3
              </Box>
            </Box>
            <Button variant="contained" color="warning">
              New Product
            </Button>
          </Stack>
        </Stack>
      </Box>

      <Box sx={{ maxWidth: 1200, mx: "auto", p: 4 }}>
        <Paper variant="outlined" sx={{ p: 3, borderRadius: 3, mb: 3 }}>
          <Stack direction={{ xs: "column", md: "row" }} spacing={3} alignItems={{ md: "center" }} justifyContent="space-between">
            <Stack direction="row" spacing={2} alignItems="center">
              <Box sx={{ bgcolor: "#2563eb", p: 2, borderRadius: 2 }}>
                <ShieldIcon sx={{ color: "#fff", fontSize: 32 }} />
              </Box>
              <Box>
                <Typography variant="h5" fontWeight={700} color="text.primary">
                  IAM Security Suite
                </Typography>
                <Typography color="text.secondary">Identity and Access Management Platform</Typography>
                <Stack direction="row" spacing={2} alignItems="center" sx={{ mt: 1 }}>
                  <Stack direction="row" spacing={1} alignItems="center">
                    <Box sx={{ width: 8, height: 8, bgcolor: "#22c55e", borderRadius: "50%" }} />
                    <Typography variant="body2" color="text.secondary">
                      Active
                    </Typography>
                  </Stack>
                  <Typography variant="body2" color="text.secondary">
                    Version 2.1.0
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    247 Users
                  </Typography>
                </Stack>
              </Box>
            </Stack>
            <Stack direction="row" spacing={1.5}>
              <Button variant="outlined" startIcon={<SettingsIcon />}>
                Configure
              </Button>
              <Button variant="contained" startIcon={<FlashOnIcon />}>
                Save Changes
              </Button>
            </Stack>
          </Stack>
        </Paper>

        <Paper variant="outlined" sx={{ borderRadius: 3, overflow: "hidden" }}>
          <Tabs value={activeTab} onChange={(_, value) => setActiveTab(value)} sx={{ px: 2, borderBottom: "1px solid", borderColor: "divider" }}>
            <Tab value="overview" label="Overview" icon={<InfoOutlinedIcon />} iconPosition="start" />
            <Tab value="users" label="Users" icon={<PeopleIcon />} iconPosition="start" />
            <Tab value="roles" label="Roles" icon={<ShieldIcon />} iconPosition="start" />
            <Tab value="features" label="Features" icon={<FlashOnIcon />} iconPosition="start" />
            <Tab value="access" label="Access" icon={<LockIcon />} iconPosition="start" />
          </Tabs>

          <Box sx={{ p: 4 }}>
            <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }} justifyContent="space-between" sx={{ mb: 3 }}>
              <Box>
                <Typography variant="h6" fontWeight={700} color="text.primary">
                  Feature Permission Matrix
                </Typography>
                <Typography color="text.secondary">Configure feature access permissions for each role</Typography>
              </Box>
              <Stack direction="row" spacing={1.5}>
                <Button variant="outlined" startIcon={<DownloadIcon />}>
                  Export
                </Button>
                <Button variant="outlined" startIcon={<FilterListIcon />}>
                  Filter
                </Button>
                <Button variant="contained" startIcon={<FlashOnIcon />}>
                  Save Changes
                </Button>
              </Stack>
            </Stack>

            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>
                      <Checkbox />
                    </TableCell>
                    <TableCell>Feature</TableCell>
                    {roles.map((role) => (
                      <TableCell key={role.id} align="center">
                        <Stack spacing={1} alignItems="center">
                          <Box sx={{ bgcolor: "#fff", border: "2px solid #e5e7eb", borderRadius: 2, p: 1 }}>
                            <Box sx={{ color: role.color }}>{role.icon}</Box>
                          </Box>
                          <Typography variant="body2" fontWeight={600} color="text.primary">
                            {role.name}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            {role.users}
                          </Typography>
                        </Stack>
                      </TableCell>
                    ))}
                  </TableRow>
                </TableHead>
                <TableBody>
                  {features.map((feature) => (
                    <TableRow key={feature.id} hover>
                      <TableCell>
                        <Checkbox />
                      </TableCell>
                      <TableCell>
                        <Stack direction="row" spacing={2} alignItems="center">
                          <Box sx={{ bgcolor: feature.iconBg, color: feature.iconColor, p: 1, borderRadius: 2 }}>
                            {feature.icon}
                          </Box>
                          <Box>
                            <Typography fontWeight={600} color="text.primary">
                              {feature.name}
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                              {feature.description}
                            </Typography>
                          </Box>
                        </Stack>
                      </TableCell>
                      {roles.map((role) => (
                        <TableCell key={role.id} align="center">
                          <Switch
                            checked={feature.permissions[role.id as keyof typeof feature.permissions]}
                            onChange={() => handleToggle(feature.id, role.id)}
                          />
                        </TableCell>
                      ))}
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>

            <Stack direction={{ xs: "column", sm: "row" }} spacing={2} alignItems={{ sm: "center" }} justifyContent="space-between" sx={{ mt: 3, pt: 3, borderTop: "1px solid", borderColor: "divider" }}>
              <Typography variant="body2" color="text.secondary">
                Showing 6 of 8 features
              </Typography>
              <Stack direction="row" spacing={1}>
                <Button variant="outlined">Prev</Button>
                <Button variant="contained">1</Button>
                <Button variant="outlined">Next</Button>
              </Stack>
            </Stack>
          </Box>
        </Paper>
      </Box>
    </Box>
  );
}
