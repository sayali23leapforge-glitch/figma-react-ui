import { Link as RouterLink } from "react-router";
import {
  Avatar,
  BottomNavigation,
  BottomNavigationAction,
  Box,
  Button,
  Fab,
  Grid,
  IconButton,
  Link as MuiLink,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import NotificationsIcon from "@mui/icons-material/Notifications";
import AddIcon from "@mui/icons-material/Add";
import PeopleIcon from "@mui/icons-material/People";
import TimelineIcon from "@mui/icons-material/Timeline";
import SecurityIcon from "@mui/icons-material/Security";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import TrendingDownIcon from "@mui/icons-material/TrendingDown";
import HomeIcon from "@mui/icons-material/Home";
import SettingsIcon from "@mui/icons-material/Settings";

export function IAMDashboardMobile() {
  const metrics = [
    {
      id: "users",
      label: "IAM Users",
      value: "1,247",
      change: "+5.3%",
      trend: "up",
      period: "vs last month",
      icon: <PeopleIcon />,
      bg: "#e3f2fd",
      color: "#1d4ed8",
    },
    {
      id: "sessions",
      label: "Active Sessions",
      value: "342",
      change: "+0.8%",
      trend: "up",
      period: "from yesterday",
      icon: <TimelineIcon />,
      bg: "#dcfce7",
      color: "#15803d",
    },
    {
      id: "adoption",
      label: "IAM Adoption Rate",
      value: "87.3%",
      change: "+2.1%",
      trend: "up",
      period: "vs last quarter",
      icon: <TrendingUpIcon />,
      bg: "#f3e8ff",
      color: "#6b21a8",
    },
    {
      id: "failed-logins",
      label: "Failed Login Attempts",
      value: "23",
      change: "-4.2%",
      trend: "down",
      period: "from yesterday",
      icon: <WarningAmberIcon />,
      bg: "#fee2e2",
      color: "#b91c1c",
    },
  ];

  const alerts = [
    {
      id: "1",
      type: "critical",
      title: "Brute Force Attack",
      description: "Multiple failed login attempts detected from IP address 192.168.45.120",
      time: "2 minutes ago",
    },
    {
      id: "2",
      type: "warning",
      title: "Suspicious Activity",
      description: "Unusual account activity was detected for user sarah.j@acmecorp.com",
      time: "10 minutes ago",
    },
    {
      id: "3",
      type: "info",
      title: "Policy Violation",
      description: "Password policy not met for 8 users. Please review and update.",
      time: "1 hour ago",
    },
    {
      id: "4",
      type: "critical",
      title: "Session Timeout",
      description: "5 sessions timed out due to inactivity. Immediate action required.",
      time: "2 hours ago",
    },
  ];

  const quickActions = [
    {
      id: "audit-logs",
      title: "View Audit Logs",
      description: "Review system activity and access logs",
      icon: <SecurityIcon />,
      bg: "#e3f2fd",
      color: "#1d4ed8",
    },
    {
      id: "manage-policies",
      title: "Manage Policies",
      description: "Configure security and access policies",
      icon: <SecurityIcon />,
      bg: "#f3e8ff",
      color: "#6b21a8",
    },
    {
      id: "user-management",
      title: "User Management",
      description: "Add, edit, or remove user accounts",
      icon: <PeopleIcon />,
      bg: "#dcfce7",
      color: "#15803d",
    },
    {
      id: "generate-reports",
      title: "Generate Reports",
      description: "Create usage reports and analytics",
      icon: <TimelineIcon />,
      bg: "#ffedd5",
      color: "#c2410c",
    },
  ];

  const recentActivity = [
    {
      id: "1",
      action: "New user registered",
      user: "sarah.j@acmecorp.com",
      time: "2 minutes ago",
    },
    {
      id: "2",
      action: "Security policy updated",
      user: "Password policy strengthened for all tenants",
      time: "15 minutes ago",
    },
    {
      id: "3",
      action: "Role assignment changed",
      user: "Michael Chen promoted to Super Admin",
      time: "1 hour ago",
    },
    {
      id: "4",
      action: "Failed login attempt detected",
      user: "Multiple failed attempts from IP: 192.168.1.100",
      time: "2 hours ago",
    },
  ];

  const getAlertColors = (type: string) => {
    switch (type) {
      case "critical":
        return { bg: "#fef2f2", border: "#fecaca", iconBg: "#fee2e2", iconColor: "#dc2626" };
      case "warning":
        return { bg: "#fefce8", border: "#fde68a", iconBg: "#fef3c7", iconColor: "#ca8a04" };
      case "info":
        return { bg: "#eff6ff", border: "#bfdbfe", iconBg: "#dbeafe", iconColor: "#2563eb" };
      default:
        return { bg: "#f8fafc", border: "#e2e8f0", iconBg: "#e2e8f0", iconColor: "#64748b" };
    }
  };

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#f8fafc", display: "flex", flexDirection: "column" }}>
      <Box sx={{ bgcolor: "#1e293b", color: "#fff" }}>
        <Stack direction="row" spacing={2} alignItems="center" justifyContent="space-between" sx={{ px: 2, py: 2 }}>
          <IconButton sx={{ color: "#fff" }}>
            <MenuIcon />
          </IconButton>
          <Stack direction="row" spacing={1.5} alignItems="center">
            <Box sx={{ width: 32, height: 32, bgcolor: "#f97316", borderRadius: 2, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Typography fontWeight={700}>K</Typography>
            </Box>
            <Typography fontWeight={600}>IAM Dashboard</Typography>
          </Stack>
          <Stack direction="row" spacing={1} alignItems="center">
            <IconButton sx={{ color: "#fff" }}>
              <NotificationsIcon />
            </IconButton>
            <IconButton sx={{ color: "#fff" }}>
              <Avatar src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop" sx={{ width: 24, height: 24 }} />
            </IconButton>
          </Stack>
        </Stack>

        <Stack direction="row" spacing={2} alignItems="center" justifyContent="space-between" sx={{ px: 2, py: 2, bgcolor: "#dc2626" }}>
          <Stack direction="row" spacing={2} alignItems="center" sx={{ flex: 1, minWidth: 0 }}>
            <WarningAmberIcon />
            <Box sx={{ minWidth: 0 }}>
              <Typography variant="body2" fontWeight={700} noWrap>
                Critical Security Alert
              </Typography>
              <Typography variant="caption" sx={{ opacity: 0.9 }} noWrap>
                Multiple failed login attempts detected from unusual locations. Immediate review recommended.
              </Typography>
            </Box>
          </Stack>
          <Button variant="contained" color="inherit" sx={{ bgcolor: "#fff", color: "#dc2626" }}>
            View Details
          </Button>
        </Stack>
      </Box>

      <Box sx={{ flex: 1, overflowY: "auto" }}>
        <Box sx={{ p: 2 }}>
          <Stack direction="row" spacing={2} alignItems="center" justifyContent="space-between" sx={{ mb: 2 }}>
            <Typography fontWeight={700} color="text.primary">
              Overview
            </Typography>
            <Button size="small">View All</Button>
          </Stack>

          <Grid container spacing={2}>
            {metrics.map((metric) => (
              <Grid item xs={6} key={metric.id}>
                <Paper variant="outlined" sx={{ p: 2, borderRadius: 2 }}>
                  <Stack direction="row" spacing={1.5} alignItems="center" justifyContent="space-between" sx={{ mb: 1.5 }}>
                    <Box sx={{ width: 40, height: 40, bgcolor: metric.bg, color: metric.color, borderRadius: 2, display: "flex", alignItems: "center", justifyContent: "center" }}>
                      {metric.icon}
                    </Box>
                    {metric.trend === "up" ? (
                      <TrendingUpIcon sx={{ color: "#16a34a" }} fontSize="small" />
                    ) : (
                      <TrendingDownIcon sx={{ color: "#dc2626" }} fontSize="small" />
                    )}
                  </Stack>
                  <Typography variant="h6" fontWeight={700} color="text.primary">
                    {metric.value}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {metric.label}
                  </Typography>
                  <Typography variant="caption" sx={{ display: "block", color: metric.trend === "up" ? "#16a34a" : "#dc2626" }}>
                    {metric.change} <span style={{ color: "#64748b" }}>{metric.period}</span>
                  </Typography>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </Box>

        <Box sx={{ px: 2, pb: 2 }}>
          <Paper variant="outlined" sx={{ p: 2, borderRadius: 2 }}>
            <Typography fontWeight={700} color="text.primary" sx={{ mb: 1 }}>
              Authentication Trend
            </Typography>
            <Typography variant="caption" color="text.secondary" sx={{ mb: 2, display: "block" }}>
              Login activity over the last 30 days
            </Typography>
            <Box sx={{ height: 120, bgcolor: "#eff6ff", borderRadius: 2, display: "flex", alignItems: "flex-end", justifyContent: "space-between", p: 1 }}>
              {[16, 20, 12, 24, 18, 28, 22].map((h, i) => (
                <Box key={i} sx={{ width: 6, height: h * 4, bgcolor: "#2563eb", borderRadius: 1 }} />
              ))}
            </Box>
          </Paper>
        </Box>

        <Box sx={{ px: 2, pb: 2 }}>
          <Stack direction="row" spacing={2} alignItems="center" justifyContent="space-between" sx={{ mb: 2 }}>
            <Typography fontWeight={700} color="text.primary">
              Security Alert
            </Typography>
            <MuiLink component={RouterLink} to="/karnovate/alerts" underline="hover" color="primary" sx={{ fontSize: 12 }}>
              View All Alerts
            </MuiLink>
          </Stack>
          <Stack spacing={2}>
            {alerts.slice(0, 3).map((alert) => {
              const colors = getAlertColors(alert.type);
              return (
                <Paper key={alert.id} variant="outlined" sx={{ p: 2, borderRadius: 2, bgcolor: colors.bg, borderColor: colors.border }}>
                  <Stack direction="row" spacing={2} alignItems="flex-start">
                    <Box sx={{ width: 32, height: 32, bgcolor: colors.iconBg, borderRadius: 2, display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <WarningAmberIcon sx={{ color: colors.iconColor, fontSize: 18 }} />
                    </Box>
                    <Box sx={{ flex: 1 }}>
                      <Typography fontWeight={700} color="text.primary" sx={{ fontSize: 14 }}>
                        {alert.title}
                      </Typography>
                      <Typography variant="caption" color="text.secondary" sx={{ display: "block" }}>
                        {alert.description}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {alert.time}
                      </Typography>
                    </Box>
                  </Stack>
                </Paper>
              );
            })}
          </Stack>
        </Box>

        <Box sx={{ px: 2, pb: 2 }}>
          <Typography fontWeight={700} color="text.primary" sx={{ mb: 2 }}>
            Quick Action
          </Typography>
          <Grid container spacing={2}>
            {quickActions.map((action) => (
              <Grid item xs={6} key={action.id}>
                <Button component={RouterLink} to={`/karnovate/${action.id}`} variant="outlined" sx={{ p: 2, alignItems: "flex-start", textAlign: "left" }}>
                  <Stack spacing={1} alignItems="flex-start">
                    <Box sx={{ width: 40, height: 40, bgcolor: action.bg, color: action.color, borderRadius: 2, display: "flex", alignItems: "center", justifyContent: "center" }}>
                      {action.icon}
                    </Box>
                    <Typography fontWeight={700} color="text.primary" sx={{ fontSize: 13 }}>
                      {action.title}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {action.description}
                    </Typography>
                  </Stack>
                </Button>
              </Grid>
            ))}
          </Grid>
        </Box>

        <Box sx={{ px: 2, pb: 8 }}>
          <Stack direction="row" spacing={2} alignItems="center" justifyContent="space-between" sx={{ mb: 2 }}>
            <Typography fontWeight={700} color="text.primary">
              Recent Activity
            </Typography>
            <MuiLink component={RouterLink} to="/karnovate/activity" underline="hover" color="primary" sx={{ fontSize: 12 }}>
              View All
            </MuiLink>
          </Stack>
          <Paper variant="outlined" sx={{ borderRadius: 2 }}>
            <Stack divider={<Box sx={{ height: 1, bgcolor: "divider" }} />}>
              {recentActivity.map((activity) => (
                <Box key={activity.id} sx={{ p: 2 }}>
                  <Stack direction="row" spacing={2} alignItems="flex-start">
                    <Box sx={{ width: 32, height: 32, bgcolor: "#dcfce7", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <CheckCircleIcon sx={{ color: "#15803d", fontSize: 18 }} />
                    </Box>
                    <Box>
                      <Typography fontWeight={700} color="text.primary" sx={{ fontSize: 13 }}>
                        {activity.action}
                      </Typography>
                      <Typography variant="caption" color="text.secondary" sx={{ display: "block" }}>
                        {activity.user}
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
        </Box>
      </Box>

      <Fab color="warning" sx={{ position: "fixed", bottom: 80, right: 24 }}>
        <AddIcon />
      </Fab>

      <Paper sx={{ position: "fixed", bottom: 0, left: 0, right: 0 }} elevation={3}>
        <BottomNavigation showLabels value={0}>
          <BottomNavigationAction label="Dashboard" icon={<HomeIcon />} component={RouterLink} to="/karnovate" />
          <BottomNavigationAction label="Users" icon={<PeopleIcon />} component={RouterLink} to="/karnovate/users" />
          <BottomNavigationAction label="Reports" icon={<TimelineIcon />} component={RouterLink} to="/karnovate/reports" />
          <BottomNavigationAction label="Settings" icon={<SettingsIcon />} component={RouterLink} to="/karnovate/settings" />
        </BottomNavigation>
      </Paper>
    </Box>
  );
}
