import { Link as RouterLink } from "react-router";
import {
  Avatar,
  Box,
  Breadcrumbs,
  Button,
  Chip,
  Grid,
  IconButton,
  Link as MuiLink,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import NotificationsIcon from "@mui/icons-material/Notifications";
import AddIcon from "@mui/icons-material/Add";
import PeopleIcon from "@mui/icons-material/People";
import TimelineIcon from "@mui/icons-material/Timeline";
import SecurityIcon from "@mui/icons-material/Security";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import StorageIcon from "@mui/icons-material/Storage";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import SettingsIcon from "@mui/icons-material/Settings";
import HelpOutlineIcon from "@mui/icons-material/HelpOutline";
import DescriptionIcon from "@mui/icons-material/Description";
import HeadsetMicIcon from "@mui/icons-material/HeadsetMic";

export function IAMDashboardSidebar() {
  const recentActivity = [
    {
      id: "1",
      title: "New user registered",
      description: "sarah.johnson@company.com joined Tenant: Acme Corp",
      time: "2 minutes ago",
      icon: <PeopleIcon />,
      bg: "#e3f2fd",
      color: "#1d4ed8",
    },
    {
      id: "2",
      title: "Security policy updated",
      description: "Password policy strengthened for all tenants",
      time: "15 minutes ago",
      icon: <SecurityIcon />,
      bg: "#dcfce7",
      color: "#15803d",
    },
    {
      id: "3",
      title: "Role assignment changed",
      description: "Michael Chen promoted to Super Admin",
      time: "1 hour ago",
      icon: <PeopleIcon />,
      bg: "#f3e8ff",
      color: "#6b21a8",
    },
    {
      id: "4",
      title: "Failed login attempt detected",
      description: "Multiple failed attempts from IP: 192.168.1.100",
      time: "2 hours ago",
      icon: <WarningAmberIcon />,
      bg: "#fee2e2",
      color: "#b91c1c",
    },
  ];

  return (
    <Box sx={{ display: "flex", minHeight: "100vh", bgcolor: "#f8fafc" }}>
      <Box sx={{ width: 260, bgcolor: "#1e293b", color: "#fff", display: "flex", flexDirection: "column" }}>
        <Box sx={{ p: 2, borderBottom: "1px solid #334155" }}>
          <Stack direction="row" spacing={1.5} alignItems="center" sx={{ mb: 2 }}>
            <Box sx={{ width: 40, height: 40, bgcolor: "#f97316", borderRadius: 2, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Typography fontWeight={700}>K</Typography>
            </Box>
            <Box>
              <Typography fontWeight={600}>Karnovate</Typography>
              <Typography variant="caption" sx={{ color: "#94a3b8" }}>
                Enterprise Suite
              </Typography>
            </Box>
          </Stack>
          <Stack direction="row" spacing={1} alignItems="center" sx={{ px: 1.5, py: 1, bgcolor: "rgba(34,197,94,0.2)", borderRadius: 1 }}>
            <Box sx={{ width: 8, height: 8, bgcolor: "#22c55e", borderRadius: "50%" }} />
            <Typography variant="body2" sx={{ color: "#86efac" }}>
              Production
            </Typography>
          </Stack>
        </Box>

        <Box sx={{ p: 2, borderBottom: "1px solid #334155" }}>
          <Stack direction="row" spacing={1.5} alignItems="center" justifyContent="space-between">
            <Stack direction="row" spacing={1.5} alignItems="center">
              <Avatar sx={{ bgcolor: "#f97316", width: 32, height: 32 }}>IA</Avatar>
              <Box>
                <Typography variant="body2" fontWeight={600}>
                  IAM Admin
                </Typography>
                <Typography variant="caption" sx={{ color: "#94a3b8" }}>
                  Identity & Access
                </Typography>
              </Box>
            </Stack>
            <ExpandMoreIcon sx={{ color: "#94a3b8", fontSize: 18 }} />
          </Stack>
        </Box>

        <Box sx={{ flex: 1, py: 2 }}>
          <Stack spacing={0.5}>
            <Button component={RouterLink} to="/karnovate" startIcon={<TimelineIcon />} sx={{ justifyContent: "space-between", color: "#fff", px: 2, bgcolor: "#334155", borderLeft: "4px solid #f97316" }}>
              <span>Dashboard</span>
              <Chip label="12" size="small" sx={{ bgcolor: "#2563eb", color: "#fff" }} />
            </Button>

            <Typography variant="caption" sx={{ color: "#94a3b8", px: 2, pt: 2 }}>
              CORE MANAGEMENT
            </Typography>

            <Button component={RouterLink} to="/karnovate/tenants" startIcon={<StorageIcon />} sx={{ justifyContent: "space-between", color: "#cbd5f5", px: 2 }}>
              <span>Tenants</span>
              <Chip label="8" size="small" sx={{ bgcolor: "#334155", color: "#e2e8f0" }} />
            </Button>

            <Button component={RouterLink} to="/karnovate/users" startIcon={<PeopleIcon />} sx={{ justifyContent: "space-between", color: "#cbd5f5", px: 2 }}>
              <span>Users</span>
              <Chip label="247" size="small" sx={{ bgcolor: "#334155", color: "#e2e8f0" }} />
            </Button>

            <Typography variant="caption" sx={{ color: "#94a3b8", px: 2, pt: 2 }}>
              SECURITY
            </Typography>

            <Button component={RouterLink} to="/karnovate/security" startIcon={<SecurityIcon />} sx={{ justifyContent: "flex-start", color: "#cbd5f5", px: 2 }}>
              Security Policies
            </Button>

            <Button component={RouterLink} to="/karnovate/audit" startIcon={<DescriptionIcon />} sx={{ justifyContent: "space-between", color: "#cbd5f5", px: 2 }}>
              <span>Audit Logs</span>
              <Box sx={{ width: 8, height: 8, bgcolor: "#ef4444", borderRadius: "50%" }} />
            </Button>
          </Stack>
        </Box>

        <Box sx={{ py: 1, borderTop: "1px solid #334155" }}>
          <Button component={RouterLink} to="/help" startIcon={<HelpOutlineIcon />} sx={{ justifyContent: "flex-start", color: "#cbd5f5", px: 2 }}>
            Help Center
          </Button>
          <Button component={RouterLink} to="/docs" startIcon={<DescriptionIcon />} sx={{ justifyContent: "flex-start", color: "#cbd5f5", px: 2 }}>
            Documentation
          </Button>
          <Button component={RouterLink} to="/support" startIcon={<HeadsetMicIcon />} sx={{ justifyContent: "flex-start", color: "#cbd5f5", px: 2 }}>
            Support
          </Button>
        </Box>

        <Box sx={{ p: 2, borderTop: "1px solid #334155" }}>
          <Stack direction="row" spacing={1.5} alignItems="center">
            <Avatar src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop" />
            <Box>
              <Typography variant="body2" fontWeight={600}>
                Michael Chen
              </Typography>
              <Typography variant="caption" sx={{ color: "#94a3b8" }}>
                Super Admin
              </Typography>
            </Box>
          </Stack>
        </Box>
      </Box>

      <Box sx={{ flex: 1 }}>
        <Box sx={{ bgcolor: "#fff", borderBottom: "1px solid", borderColor: "divider", px: 4, py: 3 }}>
          <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }} justifyContent="space-between">
            <Box>
              <Typography variant="h5" fontWeight={600} color="text.primary">
                IAM Dashboard
              </Typography>
              <Breadcrumbs sx={{ mt: 0.5 }}>
                <MuiLink component={RouterLink} to="/" underline="hover" color="text.secondary">
                  Home
                </MuiLink>
                <MuiLink component={RouterLink} to="/karnovate" underline="hover" color="text.secondary">
                  IAM
                </MuiLink>
                <Typography color="text.primary">Dashboard</Typography>
              </Breadcrumbs>
            </Box>
            <Stack direction="row" spacing={2} alignItems="center">
              <IconButton>
                <NotificationsIcon />
              </IconButton>
              <Button variant="contained" color="warning" startIcon={<AddIcon />}>
                New Tenant
              </Button>
            </Stack>
          </Stack>
        </Box>

        <Box sx={{ p: 4 }}>
          <Grid container spacing={3} sx={{ mb: 3 }}>
            {[
              { label: "Active Tenants", value: "24", icon: <StorageIcon />, bg: "#e3f2fd", color: "#1d4ed8", chip: "+12%" },
              { label: "Total Users", value: "1,247", icon: <PeopleIcon />, bg: "#f3e8ff", color: "#6b21a8", chip: "+8%" },
              { label: "Active Roles", value: "156", icon: <SecurityIcon />, bg: "#dcfce7", color: "#15803d", chip: "42" },
              { label: "Security Alerts", value: "8", icon: <WarningAmberIcon />, bg: "#fee2e2", color: "#b91c1c", chip: "3" },
            ].map((item) => (
              <Grid item xs={12} sm={6} lg={3} key={item.label}>
                <Paper variant="outlined" sx={{ p: 3, borderRadius: 2 }}>
                  <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
                    <Box sx={{ width: 40, height: 40, bgcolor: item.bg, color: item.color, borderRadius: 2, display: "flex", alignItems: "center", justifyContent: "center" }}>
                      {item.icon}
                    </Box>
                    <Chip label={item.chip} size="small" sx={{ bgcolor: "#dcfce7", color: "#15803d" }} />
                  </Stack>
                  <Typography variant="h4" fontWeight={700} color="text.primary">
                    {item.value}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {item.label}
                  </Typography>
                </Paper>
              </Grid>
            ))}
          </Grid>

          <Paper variant="outlined" sx={{ borderRadius: 2 }}>
            <Box sx={{ px: 3, py: 2, borderBottom: "1px solid", borderColor: "divider" }}>
              <Typography fontWeight={700} color="text.primary">
                Recent Activity
              </Typography>
            </Box>
            <Stack divider={<Box sx={{ height: 1, bgcolor: "divider" }} />}>
              {recentActivity.map((activity) => (
                <Box key={activity.id} sx={{ p: 3 }}>
                  <Stack direction="row" spacing={2} alignItems="flex-start">
                    <Box sx={{ width: 40, height: 40, bgcolor: activity.bg, color: activity.color, borderRadius: 2, display: "flex", alignItems: "center", justifyContent: "center" }}>
                      {activity.icon}
                    </Box>
                    <Box>
                      <Typography fontWeight={700} color="text.primary">
                        {activity.title}
                      </Typography>
                      <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
                        {activity.description}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {activity.time}
                      </Typography>
                    </Box>
                  </Stack>
                </Box>
              ))}
            </Stack>
          </Paper>

          <Paper variant="outlined" sx={{ mt: 3, p: 3, borderRadius: 3, bgcolor: "#2563eb", color: "#fff" }}>
            <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
              Sidebar Component Showcase
            </Typography>
            <Stack spacing={1} sx={{ mb: 2 }}>
              {[
                "Expanded sidebar (left) with full navigation",
                "Collapsed sidebar (middle) with icon-only view and tooltips",
                "Role-aware with permission indicators",
                "Product switcher for IAM, HRM, Ticketing",
                "Notification badges and alert indicators",
                "Karnovate brand colors applied",
              ].map((item) => (
                <Stack direction="row" spacing={1} alignItems="center" key={item}>
                  <CheckCircleIcon sx={{ fontSize: 18 }} />
                  <Typography variant="body2">{item}</Typography>
                </Stack>
              ))}
            </Stack>
            <Typography variant="body2" sx={{ opacity: 0.9 }}>
              This dashboard demonstrates the comprehensive sidebar navigation system with all enterprise features including
              user profile, environment indicator, collapsible sections, and integrated help resources.
            </Typography>
          </Paper>
        </Box>
      </Box>
    </Box>
  );
}
