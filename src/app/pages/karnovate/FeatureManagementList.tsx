import { useState } from "react";
import {
  Box,
  Breadcrumbs,
  Button,
  Chip,
  Grid,
  IconButton,
  Link as MuiLink,
  Paper,
  Stack,
  Switch,
  Tab,
  Tabs,
  Typography,
} from "@mui/material";
import { Link as RouterLink } from "react-router";
import ShieldIcon from "@mui/icons-material/Shield";
import PeopleIcon from "@mui/icons-material/People";
import BarChartIcon from "@mui/icons-material/BarChart";
import SettingsIcon from "@mui/icons-material/Settings";
import FlashOnIcon from "@mui/icons-material/FlashOn";
import NotificationsIcon from "@mui/icons-material/Notifications";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";
import AddIcon from "@mui/icons-material/Add";
import FilterListIcon from "@mui/icons-material/FilterList";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import LockIcon from "@mui/icons-material/Lock";

export function FeatureManagementList() {
  const [activeTab, setActiveTab] = useState("features");

  const stats = [
    { icon: <AddIcon />, value: "24", label: "Total Features", bg: "#e3f2fd", color: "#1d4ed8" },
    { icon: <ShieldIcon />, value: "18", label: "Active", bg: "#dcfce7", color: "#15803d" },
    { icon: <WarningAmberIcon />, value: "4", label: "Beta", bg: "#fef3c7", color: "#b45309" },
    { icon: <WarningAmberIcon />, value: "2", label: "Disabled", bg: "#fee2e2", color: "#b91c1c" },
  ];

  const [features, setFeatures] = useState([
    {
      id: "user-management",
      icon: <PeopleIcon />,
      iconBg: "#e3f2fd",
      iconColor: "#1d4ed8",
      name: "User Management",
      description: "Complete user lifecycle management including creation, modification, and deletion",
      status: "Active",
      statusBg: "#dcfce7",
      statusText: "#15803d",
      usersAffected: "247 users affected",
      lastUpdated: "Last updated 2 hours ago",
      enabled: true,
    },
    {
      id: "role-management",
      icon: <ShieldIcon />,
      iconBg: "#dcfce7",
      iconColor: "#15803d",
      name: "Role Management",
      description: "Define and manage user roles with granular permission controls",
      status: "Active",
      statusBg: "#dcfce7",
      statusText: "#15803d",
      usersAffected: "15 roles configured",
      lastUpdated: "Last updated 1 day ago",
      enabled: true,
    },
    {
      id: "analytics-reports",
      icon: <BarChartIcon />,
      iconBg: "#f3e8ff",
      iconColor: "#6b21a8",
      name: "Analytics & Reports",
      description: "Comprehensive analytics dashboard with custom reporting capabilities",
      status: "Active",
      statusBg: "#dcfce7",
      statusText: "#15803d",
      usersAffected: "12 reports generated today",
      lastUpdated: "Last updated 30 minutes ago",
      enabled: true,
    },
    {
      id: "system-configuration",
      icon: <SettingsIcon />,
      iconBg: "#ffedd5",
      iconColor: "#c2410c",
      name: "System Configuration",
      description: "Advanced system settings and configuration management tools",
      status: "Beta",
      statusBg: "#fef3c7",
      statusText: "#b45309",
      usersAffected: "5 configurations pending",
      lastUpdated: "Last updated 3 hours ago",
      enabled: true,
    },
    {
      id: "audit-logs",
      icon: <ShieldIcon />,
      iconBg: "#e3f2fd",
      iconColor: "#1d4ed8",
      name: "Audit Logs",
      description: "Comprehensive audit trail and compliance logging system",
      status: "Active",
      statusBg: "#dcfce7",
      statusText: "#15803d",
      usersAffected: "1,247 events logged today",
      lastUpdated: "Last updated 5 minutes ago",
      enabled: true,
    },
    {
      id: "security-alerts",
      icon: <WarningAmberIcon />,
      iconBg: "#fee2e2",
      iconColor: "#b91c1c",
      name: "Security Alerts",
      description: "Real-time security monitoring and threat detection system",
      status: "Disabled",
      statusBg: "#fee2e2",
      statusText: "#b91c1c",
      usersAffected: "Feature temporarily disabled",
      lastUpdated: "Last updated 2 days ago",
      enabled: false,
    },
  ]);

  const handleToggle = (featureId: string) => {
    setFeatures((prev) =>
      prev.map((feature) =>
        feature.id === featureId ? { ...feature, enabled: !feature.enabled } : feature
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
          <Tabs
            value={activeTab}
            onChange={(_, value) => setActiveTab(value)}
            sx={{ px: 2, borderBottom: "1px solid", borderColor: "divider" }}
          >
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
                  Feature Management
                </Typography>
                <Typography color="text.secondary">
                  Configure and manage product features and their availability
                </Typography>
              </Box>
              <Stack direction="row" spacing={1.5}>
                <Button variant="outlined" startIcon={<FilterListIcon />}>
                  Filter
                </Button>
                <Button variant="contained" startIcon={<AddIcon />}>
                  Add Feature
                </Button>
              </Stack>
            </Stack>

            <Grid container spacing={2} sx={{ mb: 3 }}>
              {stats.map((stat) => (
                <Grid item xs={12} sm={6} md={3} key={stat.label}>
                  <Paper variant="outlined" sx={{ p: 2, borderRadius: 2, bgcolor: "#f8fafc" }}>
                    <Box sx={{ bgcolor: stat.bg, width: 40, height: 40, borderRadius: 2, display: "flex", alignItems: "center", justifyContent: "center", color: stat.color, mb: 1.5 }}>
                      {stat.icon}
                    </Box>
                    <Typography variant="h4" fontWeight={700} color="text.primary">
                      {stat.value}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {stat.label}
                    </Typography>
                  </Paper>
                </Grid>
              ))}
            </Grid>

            <Stack spacing={2}>
              {features.map((feature) => (
                <Paper key={feature.id} variant="outlined" sx={{ p: 3, borderRadius: 3 }}>
                  <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }} justifyContent="space-between">
                    <Stack direction="row" spacing={2} alignItems="flex-start" sx={{ flex: 1 }}>
                      <Box sx={{ bgcolor: feature.iconBg, color: feature.iconColor, p: 1.5, borderRadius: 2 }}>
                        {feature.icon}
                      </Box>
                      <Box sx={{ flex: 1 }}>
                        <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 1 }}>
                          <Typography fontWeight={700} color="text.primary">
                            {feature.name}
                          </Typography>
                          <Chip
                            label={feature.status}
                            sx={{ bgcolor: feature.statusBg, color: feature.statusText, fontWeight: 600 }}
                          />
                        </Stack>
                        <Typography color="text.secondary" sx={{ mb: 1 }}>
                          {feature.description}
                        </Typography>
                        <Stack direction={{ xs: "column", sm: "row" }} spacing={2} color="text.secondary">
                          <Typography variant="body2">{feature.usersAffected}</Typography>
                          <Typography variant="body2">{feature.lastUpdated}</Typography>
                        </Stack>
                      </Box>
                    </Stack>
                    <Stack direction="row" spacing={2} alignItems="center">
                      <IconButton>
                        <SettingsIcon fontSize="small" />
                      </IconButton>
                      <Switch checked={feature.enabled} onChange={() => handleToggle(feature.id)} />
                    </Stack>
                  </Stack>
                </Paper>
              ))}
            </Stack>
          </Box>
        </Paper>
      </Box>

      <Box sx={{ maxWidth: 1200, mx: "auto", px: 4, pb: 4 }}>
        <Paper variant="outlined" sx={{ p: 3, borderRadius: 3, textAlign: "center", color: "text.secondary" }}>
          © 2024 Karnovate Enterprise Suite. All rights reserved.
        </Paper>
      </Box>
    </Box>
  );
}
