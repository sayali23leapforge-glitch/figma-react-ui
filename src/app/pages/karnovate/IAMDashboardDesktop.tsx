import { useState } from "react";
import { Link as RouterLink } from "react-router";
import {
  Avatar,
  Box,
  Breadcrumbs,
  Button,
  Chip,
  Grid,
  IconButton,
  InputAdornment,
  Link as MuiLink,
  OutlinedInput,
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
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import TrendingDownIcon from "@mui/icons-material/TrendingDown";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import SearchIcon from "@mui/icons-material/Search";
import GppBadIcon from "@mui/icons-material/GppBad";
import ReportProblemIcon from "@mui/icons-material/ReportProblem";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, PieChart, Pie, Cell } from "recharts";

export function IAMDashboardDesktop() {
  const [timeRange, setTimeRange] = useState("7D");

  const authTrendData = [
    { date: "Jan 5", successful: 2500, failed: 450 },
    { date: "Jan 10", successful: 2800, failed: 420 },
    { date: "Feb 3", successful: 2600, failed: 410 },
    { date: "Feb 15", successful: 3200, failed: 430 },
    { date: "Mar 1", successful: 3100, failed: 420 },
    { date: "Apr 20", successful: 3800, failed: 410 },
    { date: "Jun 10", successful: 3400, failed: 400 },
  ];

  const loginMethodsData = [
    { name: "SSO", value: 4321, color: "#3b82f6" },
    { name: "Password", value: 3245, color: "#8b5cf6" },
    { name: "MFA", value: 2134, color: "#10b981" },
    { name: "OAuth", value: 1542, color: "#f59e0b" },
  ];

  const metrics = [
    {
      id: "users",
      label: "Total Users",
      value: "1,247",
      change: "+12%",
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
      icon: <SecurityIcon />,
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
      description: "Multiple failed login attempts detected from IP: 192.168.45.120",
      time: "2 minutes ago",
    },
    {
      id: "2",
      type: "warning",
      title: "Suspicious Activity",
      description: "Unusual account activity was detected for user",
      time: "10 minutes ago",
    },
    {
      id: "3",
      type: "info",
      title: "Policy Violation",
      description: "Password policy not met for 8 users",
      time: "1 hour ago",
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
      title: "Configure Policies",
      description: "Configure security and access policies",
      icon: <GppBadIcon />,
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
      user: "sarah.j@techstart.io joined Tenant: Acme Corp",
      time: "2 minutes ago",
      icon: <PeopleIcon />,
      bg: "#dcfce7",
      color: "#15803d",
    },
    {
      id: "2",
      action: "Security policy updated",
      user: "Password policy strengthened for all tenants",
      time: "15 minutes ago",
      icon: <SecurityIcon />,
      bg: "#e3f2fd",
      color: "#1d4ed8",
    },
    {
      id: "3",
      action: "Role assignment changed",
      user: "Michael Chen promoted to Super Admin",
      time: "1 hour ago",
      icon: <PeopleIcon />,
      bg: "#f3e8ff",
      color: "#6b21a8",
    },
    {
      id: "4",
      action: "Failed login attempt detected",
      user: "Multiple failed attempts from IP: 192.168.1.100",
      time: "2 hours ago",
      icon: <ReportProblemIcon />,
      bg: "#fee2e2",
      color: "#b91c1c",
    },
  ];

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#f8fafc" }}>
      <Box sx={{ bgcolor: "#fff", borderBottom: "1px solid", borderColor: "divider", px: 4, py: 3 }}>
        <Stack direction={{ xs: "column", lg: "row" }} spacing={2} alignItems={{ lg: "center" }} justifyContent="space-between">
          <Stack direction="row" spacing={2} alignItems="center">
            <Stack direction="row" spacing={1.5} alignItems="center">
              <Box sx={{ width: 40, height: 40, bgcolor: "#f97316", borderRadius: 2, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Typography fontWeight={700} color="#fff">
                  K
                </Typography>
              </Box>
              <Box>
                <Typography variant="h6" fontWeight={600} color="text.primary">
                  Karnovate
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  Enterprise Suite
                </Typography>
              </Box>
            </Stack>
            <Box sx={{ width: 1, height: 32, bgcolor: "divider" }} />
            <Stack direction="row" spacing={1} alignItems="center" sx={{ px: 1.5, py: 0.5, bgcolor: "#dcfce7", borderRadius: 2 }}>
              <Box sx={{ width: 8, height: 8, bgcolor: "#22c55e", borderRadius: "50%" }} />
              <Typography variant="body2" sx={{ color: "#15803d" }}>
                Production
              </Typography>
            </Stack>
          </Stack>

          <Stack direction="row" spacing={2} alignItems="center">
            <OutlinedInput
              placeholder="Search..."
              size="small"
              startAdornment={
                <InputAdornment position="start">
                  <SearchIcon fontSize="small" />
                </InputAdornment>
              }
              sx={{ width: 240 }}
            />
            <IconButton>
              <NotificationsIcon />
            </IconButton>
            <Button variant="contained" color="warning" startIcon={<AddIcon />}>
              New Tenant
            </Button>
          </Stack>
        </Stack>
      </Box>

      <Paper variant="outlined" sx={{ mx: 4, mt: 2, p: 2, borderRadius: 2, bgcolor: "#fef2f2", borderColor: "#fecaca" }}>
        <Stack direction="row" spacing={2} alignItems="center">
          <Box sx={{ width: 40, height: 40, bgcolor: "#fee2e2", borderRadius: 2, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <WarningAmberIcon sx={{ color: "#b91c1c" }} />
          </Box>
          <Box sx={{ flex: 1 }}>
            <Typography fontWeight={700} sx={{ color: "#7f1d1d" }}>
              Critical Security Alert
            </Typography>
            <Typography variant="body2" sx={{ color: "#991b1b" }}>
              Multiple failed login attempts detected from unusual locations. Immediate review recommended.
            </Typography>
          </Box>
          <Button variant="contained" color="error">
            View Details
          </Button>
        </Stack>
      </Paper>

      <Box sx={{ p: 4 }}>
        <Box sx={{ mb: 3 }}>
          <Typography variant="h5" fontWeight={600} color="text.primary">
            IAM Dashboard
          </Typography>
          <Breadcrumbs sx={{ mt: 0.5 }}>
            <MuiLink component={RouterLink} to="/karnovate" underline="hover" color="text.secondary">
              Home
            </MuiLink>
            <MuiLink component={RouterLink} to="/karnovate/iam" underline="hover" color="text.secondary">
              IAM
            </MuiLink>
            <Typography color="text.primary">Dashboard</Typography>
          </Breadcrumbs>
        </Box>

        <Grid container spacing={3} sx={{ mb: 3 }}>
          {metrics.map((metric) => (
            <Grid item xs={12} sm={6} lg={3} key={metric.id}>
              <Paper variant="outlined" sx={{ p: 3, borderRadius: 2 }}>
                <Stack direction="row" spacing={2} alignItems="center" justifyContent="space-between" sx={{ mb: 2 }}>
                  <Box sx={{ width: 48, height: 48, bgcolor: metric.bg, color: metric.color, borderRadius: 2, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    {metric.icon}
                  </Box>
                  {metric.trend === "up" ? (
                    <TrendingUpIcon sx={{ color: "#16a34a" }} />
                  ) : (
                    <TrendingDownIcon sx={{ color: "#dc2626" }} />
                  )}
                </Stack>
                <Typography variant="h4" fontWeight={700} color="text.primary" sx={{ mb: 0.5 }}>
                  {metric.value}
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                  {metric.label}
                </Typography>
                <Typography variant="body2" sx={{ color: metric.trend === "up" ? "#16a34a" : "#dc2626" }}>
                  {metric.change} <span style={{ color: "#64748b" }}>{metric.period}</span>
                </Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>

        <Grid container spacing={3} sx={{ mb: 3 }}>
          <Grid item xs={12} lg={8}>
            <Paper variant="outlined" sx={{ p: 3, borderRadius: 2 }}>
              <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }} justifyContent="space-between" sx={{ mb: 3 }}>
                <Box>
                  <Typography fontWeight={700} color="text.primary">
                    Authentication Trends
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Login activity over the last 30 days
                  </Typography>
                </Box>
                <Stack direction="row" spacing={1}>
                  {["7D", "30D", "90D"].map((range) => (
                    <Button
                      key={range}
                      size="small"
                      variant={timeRange === range ? "contained" : "text"}
                      onClick={() => setTimeRange(range)}
                    >
                      {range}
                    </Button>
                  ))}
                </Stack>
              </Stack>
              <ResponsiveContainer width="100%" height={280}>
                <LineChart data={authTrendData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="date" stroke="#9ca3af" style={{ fontSize: 12 }} />
                  <YAxis stroke="#9ca3af" style={{ fontSize: 12 }} />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="successful" stroke="#3b82f6" strokeWidth={2} name="Successful" />
                  <Line type="monotone" dataKey="failed" stroke="#ef4444" strokeWidth={2} name="Failed" />
                </LineChart>
              </ResponsiveContainer>
            </Paper>
          </Grid>
          <Grid item xs={12} lg={4}>
            <Paper variant="outlined" sx={{ p: 3, borderRadius: 2 }}>
              <Typography fontWeight={700} color="text.primary" sx={{ mb: 1 }}>
                Login Methods
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                Distribution of authentication methods
              </Typography>
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie data={loginMethodsData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={2} dataKey="value">
                    {loginMethodsData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <Stack spacing={1} sx={{ mt: 2 }}>
                {loginMethodsData.map((method) => (
                  <Stack key={method.name} direction="row" spacing={2} alignItems="center" justifyContent="space-between">
                    <Stack direction="row" spacing={1} alignItems="center">
                      <Box sx={{ width: 10, height: 10, borderRadius: 1, bgcolor: method.color }} />
                      <Typography variant="body2" color="text.secondary">
                        {method.name}
                      </Typography>
                    </Stack>
                    <Typography variant="body2" fontWeight={600} color="text.primary">
                      {method.value.toLocaleString()}
                    </Typography>
                  </Stack>
                ))}
              </Stack>
            </Paper>
          </Grid>
        </Grid>

        <Grid container spacing={3}>
          <Grid item xs={12} lg={8}>
            <Paper variant="outlined" sx={{ p: 3, borderRadius: 2 }}>
              <Stack direction="row" spacing={2} alignItems="center" justifyContent="space-between" sx={{ mb: 2 }}>
                <Typography fontWeight={700} color="text.primary">
                  Security Alerts
                </Typography>
                <Button component={RouterLink} to="/karnovate/alerts" size="small">
                  View All
                </Button>
              </Stack>
              <Stack spacing={2}>
                {alerts.map((alert) => {
                  const bg = alert.type === "critical" ? "#fef2f2" : alert.type === "warning" ? "#fefce8" : "#eff6ff";
                  const border = alert.type === "critical" ? "#fecaca" : alert.type === "warning" ? "#fde68a" : "#bfdbfe";
                  const iconBg = alert.type === "critical" ? "#fee2e2" : alert.type === "warning" ? "#fef3c7" : "#dbeafe";
                  const iconColor = alert.type === "critical" ? "#dc2626" : alert.type === "warning" ? "#ca8a04" : "#2563eb";
                  const buttonColor = alert.type === "critical" ? "error" : alert.type === "warning" ? "warning" : "primary";
                  return (
                    <Paper key={alert.id} variant="outlined" sx={{ p: 2, borderRadius: 2, bgcolor: bg, borderColor: border }}>
                      <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "flex-start" }}>
                        <Box sx={{ width: 40, height: 40, bgcolor: iconBg, borderRadius: 2, display: "flex", alignItems: "center", justifyContent: "center" }}>
                          <WarningAmberIcon sx={{ color: iconColor }} />
                        </Box>
                        <Box sx={{ flex: 1 }}>
                          <Typography fontWeight={700} color="text.primary">
                            {alert.title}
                          </Typography>
                          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                            {alert.description}
                          </Typography>
                          <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: "block" }}>
                            {alert.time}
                          </Typography>
                        </Box>
                        <Button variant="contained" color={buttonColor as "primary" | "error" | "warning"}>
                          Review
                        </Button>
                      </Stack>
                    </Paper>
                  );
                })}
              </Stack>
            </Paper>
          </Grid>

          <Grid item xs={12} lg={4}>
            <Paper variant="outlined" sx={{ p: 3, borderRadius: 2 }}>
              <Typography fontWeight={700} color="text.primary" sx={{ mb: 2 }}>
                Quick Actions
              </Typography>
              <Stack spacing={2}>
                {quickActions.map((action) => (
                  <Button
                    key={action.id}
                    component={RouterLink}
                    to={`/karnovate/${action.id}`}
                    variant="outlined"
                    sx={{ justifyContent: "space-between", textAlign: "left", p: 2 }}
                    endIcon={<ChevronRightIcon />}
                  >
                    <Stack direction="row" spacing={2} alignItems="center" sx={{ flex: 1 }}>
                      <Box sx={{ width: 40, height: 40, bgcolor: action.bg, color: action.color, borderRadius: 2, display: "flex", alignItems: "center", justifyContent: "center" }}>
                        {action.icon}
                      </Box>
                      <Box>
                        <Typography fontWeight={700} color="text.primary">
                          {action.title}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {action.description}
                        </Typography>
                      </Box>
                    </Stack>
                  </Button>
                ))}
              </Stack>
            </Paper>
          </Grid>
        </Grid>

        <Paper variant="outlined" sx={{ p: 3, borderRadius: 2, mt: 3 }}>
          <Stack direction="row" spacing={2} alignItems="center" justifyContent="space-between" sx={{ mb: 2 }}>
            <Typography fontWeight={700} color="text.primary">
              Recent Activity
            </Typography>
            <Button component={RouterLink} to="/karnovate/activity" size="small">
              View All
            </Button>
          </Stack>
          <Stack spacing={2}>
            {recentActivity.map((activity) => (
              <Stack key={activity.id} direction="row" spacing={2} alignItems="flex-start" sx={{ p: 2, borderRadius: 2, bgcolor: "#f8fafc" }}>
                <Box sx={{ width: 40, height: 40, bgcolor: activity.bg, color: activity.color, borderRadius: 2, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  {activity.icon}
                </Box>
                <Box>
                  <Typography fontWeight={700} color="text.primary">
                    {activity.action}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {activity.user}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {activity.time}
                  </Typography>
                </Box>
              </Stack>
            ))}
          </Stack>
        </Paper>
      </Box>
    </Box>
  );
}
