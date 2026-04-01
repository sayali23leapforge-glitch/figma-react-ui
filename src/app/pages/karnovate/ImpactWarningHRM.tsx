import {
  Box,
  Breadcrumbs,
  Button,
  Chip,
  Grid,
  Link as MuiLink,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import { Link as RouterLink } from "react-router";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import StorageIcon from "@mui/icons-material/Storage";
import ReportProblemIcon from "@mui/icons-material/ReportProblem";
import NotificationsIcon from "@mui/icons-material/Notifications";
import BoltIcon from "@mui/icons-material/Bolt";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import DnsIcon from "@mui/icons-material/Dns";

export function ImpactWarningHRM() {
  const databaseChanges = [
    {
      icon: <StorageIcon />,
      title: "New Tables",
      description: "15 tables will be created:",
      items: ["employees", "departments", "positions", "payroll", "attendance", "leaves", "benefits", "performance_reviews", "documents"],
    },
    {
      icon: <DnsIcon />,
      title: "Storage Impact",
      description: "Initial setup size:",
      items: ["50MB initial size", "Growth estimated at 10MB/month"],
    },
  ];

  const userNotifications = [
    {
      icon: <NotificationsIcon />,
      title: "Email Notifications",
      items: ["247 users"],
    },
    {
      icon: <BoltIcon />,
      title: "New Permissions",
      items: ["180 new roles created"],
    },
    {
      icon: <ReportProblemIcon />,
      title: "System Alerts",
      items: ["Admin notifications"],
    },
  ];

  const performanceMetrics = [
    {
      icon: <AccessTimeIcon />,
      label: "Setup Time",
      value: "2-3 min",
      color: "#1d4ed8",
      bg: "#eff6ff",
    },
    {
      icon: <StorageIcon />,
      label: "Memory Usage",
      value: "+15MB",
      color: "#6b21a8",
      bg: "#f3e8ff",
    },
    {
      icon: <DnsIcon />,
      label: "CPU Impact",
      value: "Minimal",
      color: "#15803d",
      bg: "#dcfce7",
    },
  ];

  const integrationDependencies = [
    {
      name: "IAM Integration",
      description: "User sync and authentication",
      status: "Ready",
      statusColor: "#dcfce7",
      statusText: "#15803d",
    },
    {
      name: "Email Service",
      description: "SMTP configuration required for notifications",
      status: "Setup Required",
      statusColor: "#fef3c7",
      statusText: "#b45309",
    },
    {
      name: "Tenant Management",
      description: "Multi-tenant user isolation",
      status: "Ready",
      statusColor: "#dcfce7",
      statusText: "#15803d",
    },
  ];

  const summaryStats = [
    { label: "New Tables", value: "15", color: "#c2410c" },
    { label: "Records Notified", value: "247", color: "#1d4ed8" },
    { label: "New Roles", value: "3", color: "#6b21a8" },
    { label: "Storage Used", value: "50MB", color: "#15803d" },
  ];

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#f8fafc" }}>
      <Box sx={{ bgcolor: "#fff", borderBottom: "1px solid", borderColor: "divider", px: 4, py: 3 }}>
        <Typography variant="h4" fontWeight={700} color="text.primary">
          Impact Warning
        </Typography>
        <Breadcrumbs sx={{ mt: 1 }}>
          <MuiLink component={RouterLink} to="/karnovate" underline="hover" color="text.secondary">
            Home
          </MuiLink>
          <MuiLink component={RouterLink} to="/karnovate/products-apps" underline="hover" color="text.secondary">
            Products & Apps
          </MuiLink>
          <MuiLink component={RouterLink} to="/karnovate/products-apps/enable-product" underline="hover" color="text.secondary">
            Enable Product
          </MuiLink>
          <Typography color="text.primary">Impact Warning</Typography>
        </Breadcrumbs>
      </Box>

      <Box sx={{ maxWidth: 1200, mx: "auto", p: 4 }}>
        <Paper variant="outlined" sx={{ p: 3, borderRadius: 3, bgcolor: "#fff7ed", borderColor: "#fed7aa", mb: 3 }}>
          <Stack direction="row" spacing={2} alignItems="flex-start">
            <Box sx={{ bgcolor: "#fed7aa", p: 1.5, borderRadius: 2 }}>
              <WarningAmberIcon sx={{ color: "#ea580c" }} />
            </Box>
            <Box sx={{ flex: 1 }}>
              <Typography fontWeight={700} color="text.primary" sx={{ mb: 1 }}>
                Impact Assessment Required
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                Please review the following system impacts before enabling the Human Resource Management module:
              </Typography>
              <Chip label="Human Resource Management" sx={{ bgcolor: "#f3e8ff", color: "#6b21a8", fontWeight: 600 }} />
            </Box>
          </Stack>
        </Paper>

        <Paper variant="outlined" sx={{ p: 3, borderRadius: 3, bgcolor: "#fef2f2", borderColor: "#fecaca", mb: 3 }}>
          <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
            <Box sx={{ bgcolor: "#fee2e2", p: 1, borderRadius: 2 }}>
              <StorageIcon sx={{ color: "#dc2626" }} />
            </Box>
            <Typography fontWeight={700} color="text.primary">
              Database Schema Changes
            </Typography>
          </Stack>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            The following database modifications will be applied to your system:
          </Typography>
          <Grid container spacing={2}>
            {databaseChanges.map((change) => (
              <Grid item xs={12} md={6} key={change.title}>
                <Paper variant="outlined" sx={{ p: 2, borderRadius: 2, bgcolor: "#fff" }}>
                  <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1 }}>
                    <Box sx={{ color: "#dc2626" }}>{change.icon}</Box>
                    <Typography fontWeight={600} color="text.primary">
                      {change.title}
                    </Typography>
                  </Stack>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                    {change.description}
                  </Typography>
                  <Stack spacing={0.5}>
                    {change.items.map((item) => (
                      <Stack key={item} direction="row" spacing={1} alignItems="center">
                        <Box sx={{ width: 6, height: 6, bgcolor: "#f87171", borderRadius: "50%" }} />
                        <Typography variant="body2" color="text.primary">
                          {item}
                        </Typography>
                      </Stack>
                    ))}
                  </Stack>
                </Paper>
              </Grid>
            ))}
          </Grid>

          <Paper variant="outlined" sx={{ mt: 2, p: 2, borderRadius: 2, bgcolor: "#fee2e2", borderColor: "#fecaca" }}>
            <Stack direction="row" spacing={2} alignItems="flex-start">
              <ReportProblemIcon sx={{ color: "#dc2626" }} />
              <Box>
                <Typography fontWeight={700} color="text.primary">
                  Critical Warning
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Database changes cannot be easily reverted. Ensure you have a backup before proceeding.
                </Typography>
              </Box>
            </Stack>
          </Paper>
        </Paper>

        <Paper variant="outlined" sx={{ p: 3, borderRadius: 3, bgcolor: "#fefce8", borderColor: "#fde68a", mb: 3 }}>
          <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
            <Box sx={{ bgcolor: "#fef3c7", p: 1, borderRadius: 2 }}>
              <NotificationsIcon sx={{ color: "#ca8a04" }} />
            </Box>
            <Typography fontWeight={700} color="text.primary">
              User Notifications & Access
            </Typography>
          </Stack>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            All system users will be affected by this activation:
          </Typography>
          <Grid container spacing={2}>
            {userNotifications.map((notification) => (
              <Grid item xs={12} md={4} key={notification.title}>
                <Paper variant="outlined" sx={{ p: 2, borderRadius: 2, bgcolor: "#fff" }}>
                  <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1 }}>
                    <Box sx={{ color: "#ca8a04" }}>{notification.icon}</Box>
                    <Typography fontWeight={600} color="text.primary">
                      {notification.title}
                    </Typography>
                  </Stack>
                  <Stack spacing={0.5}>
                    {notification.items.map((item) => (
                      <Typography key={item} variant="body2" color="text.primary">
                        {item}
                      </Typography>
                    ))}
                  </Stack>
                </Paper>
              </Grid>
            ))}
          </Grid>

          <Paper variant="outlined" sx={{ mt: 2, p: 2, borderRadius: 2, bgcolor: "#fef3c7", borderColor: "#fde68a" }}>
            <Stack direction="row" spacing={2} alignItems="flex-start">
              <ReportProblemIcon sx={{ color: "#ca8a04" }} />
              <Box>
                <Typography fontWeight={700} color="text.primary">
                  Notice
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Users will receive immediate notifications emails about the new HRM features and access changes.
                </Typography>
              </Box>
            </Stack>
          </Paper>
        </Paper>

        <Paper variant="outlined" sx={{ p: 3, borderRadius: 3, bgcolor: "#eff6ff", borderColor: "#bfdbfe", mb: 3 }}>
          <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
            <Box sx={{ bgcolor: "#dbeafe", p: 1, borderRadius: 2 }}>
              <DnsIcon sx={{ color: "#2563eb" }} />
            </Box>
            <Typography fontWeight={700} color="text.primary">
              System Performance & Resources
            </Typography>
          </Stack>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            Expected system resource utilization changes:
          </Typography>
          <Grid container spacing={2}>
            {performanceMetrics.map((metric) => (
              <Grid item xs={12} md={4} key={metric.label}>
                <Paper variant="outlined" sx={{ p: 2, borderRadius: 2, bgcolor: "#fff" }}>
                  <Stack direction="row" spacing={2} alignItems="center">
                    <Box sx={{ bgcolor: metric.bg, color: metric.color, p: 1.5, borderRadius: 2 }}>
                      {metric.icon}
                    </Box>
                    <Box>
                      <Typography variant="h5" fontWeight={700} color="text.primary">
                        {metric.value}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {metric.label}
                      </Typography>
                    </Box>
                  </Stack>
                </Paper>
              </Grid>
            ))}
          </Grid>

          <Paper variant="outlined" sx={{ mt: 2, p: 2, borderRadius: 2, bgcolor: "#dbeafe", borderColor: "#bfdbfe" }}>
            <Stack direction="row" spacing={2} alignItems="flex-start">
              <CheckCircleIcon sx={{ color: "#2563eb" }} />
              <Box>
                <Typography fontWeight={700} color="text.primary">
                  Performance Note
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  System performance impact is expected to be minimal. No downtime required during activation.
                </Typography>
              </Box>
            </Stack>
          </Paper>
        </Paper>

        <Paper variant="outlined" sx={{ p: 3, borderRadius: 3, bgcolor: "#f3e8ff", borderColor: "#e9d5ff", mb: 3 }}>
          <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
            <Box sx={{ bgcolor: "#ede9fe", p: 1, borderRadius: 2 }}>
              <BoltIcon sx={{ color: "#7c3aed" }} />
            </Box>
            <Typography fontWeight={700} color="text.primary">
              Integration Dependencies
            </Typography>
          </Stack>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            The following system integrations will be automatically configured:
          </Typography>
          <Stack spacing={2}>
            {integrationDependencies.map((integration) => (
              <Paper key={integration.name} variant="outlined" sx={{ p: 2, borderRadius: 2, bgcolor: "#fff" }}>
                <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }} justifyContent="space-between">
                  <Stack direction="row" spacing={2} alignItems="center">
                    <Box sx={{ bgcolor: "#ede9fe", p: 1, borderRadius: 2 }}>
                      <CheckCircleIcon sx={{ color: "#7c3aed" }} />
                    </Box>
                    <Box>
                      <Typography fontWeight={600} color="text.primary">
                        {integration.name}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {integration.description}
                      </Typography>
                    </Box>
                  </Stack>
                  <Chip label={integration.status} sx={{ bgcolor: integration.statusColor, color: integration.statusText, fontWeight: 600 }} />
                </Stack>
              </Paper>
            ))}
          </Stack>
        </Paper>

        <Paper variant="outlined" sx={{ p: 3, borderRadius: 3, mb: 3 }}>
          <Typography fontWeight={700} color="text.primary" sx={{ mb: 3 }}>
            Summary of Changes
          </Typography>
          <Grid container spacing={2}>
            {summaryStats.map((stat) => (
              <Grid item xs={12} sm={6} md={3} key={stat.label}>
                <Box sx={{ textAlign: "center" }}>
                  <Typography variant="h4" fontWeight={700} sx={{ color: stat.color }}>
                    {stat.value}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {stat.label}
                  </Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Paper>

        <Paper variant="outlined" sx={{ p: 3, borderRadius: 3 }}>
          <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }} justifyContent="space-between">
            <Button component={RouterLink} to="/karnovate/products-apps/enable-product" variant="outlined" color="inherit">
              Back to Product
            </Button>
            <Button component={RouterLink} to="/karnovate/products-apps/product-enabled-success" variant="contained" color="warning">
              Acknowledge & Proceed
            </Button>
          </Stack>
        </Paper>
      </Box>
    </Box>
  );
}
