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
import SettingsIcon from "@mui/icons-material/Settings";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import HomeIcon from "@mui/icons-material/Home";
import DescriptionIcon from "@mui/icons-material/Description";
import HeadsetMicIcon from "@mui/icons-material/HeadsetMic";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

export function IAMDashboardAlternate() {
  const [selectedTab, setSelectedTab] = useState("Day");

  const authTrendData = [
    { day: "Mon", logins: 2000 },
    { day: "Tue", logins: 2200 },
    { day: "Wed", logins: 2100 },
    { day: "Thu", logins: 2400 },
    { day: "Fri", logins: 2300 },
    { day: "Sat", logins: 1800 },
    { day: "Sun", logins: 1900 },
  ];

  const loginMethodsData = [
    { name: "SSO", percent: "34%", color: "#3b82f6" },
    { name: "Password", percent: "26%", color: "#8b5cf6" },
    { name: "MFA", percent: "17%", color: "#10b981" },
    { name: "OAuth", percent: "12%", color: "#f59e0b" },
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

            <Button component={RouterLink} to="/karnovate/tenants" startIcon={<SettingsIcon />} sx={{ justifyContent: "space-between", color: "#cbd5f5", px: 2 }}>
              <span>Tenants</span>
              <Chip label="8" size="small" sx={{ bgcolor: "#334155", color: "#e2e8f0" }} />
            </Button>
            <Button component={RouterLink} to="/karnovate/users" startIcon={<PeopleIcon />} sx={{ justifyContent: "space-between", color: "#cbd5f5", px: 2 }}>
              <span>Users</span>
              <Chip label="247" size="small" sx={{ bgcolor: "#334155", color: "#e2e8f0" }} />
            </Button>
            <Button component={RouterLink} to="/karnovate/roles" startIcon={<SecurityIcon />} sx={{ justifyContent: "space-between", color: "#cbd5f5", px: 2 }}>
              <span>Roles & Permissions</span>
              <ExpandMoreIcon sx={{ color: "#94a3b8", fontSize: 18 }} />
            </Button>
            <Button component={RouterLink} to="/karnovate/products" startIcon={<SettingsIcon />} sx={{ justifyContent: "flex-start", color: "#cbd5f5", px: 2 }}>
              Products & Apps
            </Button>

            <Typography variant="caption" sx={{ color: "#94a3b8", px: 2, pt: 2 }}>
              SECURITY
            </Typography>
            <Button component={RouterLink} to="/karnovate/security" startIcon={<SecurityIcon />} sx={{ justifyContent: "flex-start", color: "#cbd5f5", px: 2 }}>
              Security Policies
            </Button>
            <Button component={RouterLink} to="/karnovate/sessions" startIcon={<TimelineIcon />} sx={{ justifyContent: "flex-start", color: "#cbd5f5", px: 2 }}>
              Sessions & Tokens
            </Button>
            <Button component={RouterLink} to="/karnovate/audit" startIcon={<DescriptionIcon />} sx={{ justifyContent: "space-between", color: "#cbd5f5", px: 2 }}>
              <span>Audit Logs</span>
              <Box sx={{ width: 8, height: 8, bgcolor: "#ef4444", borderRadius: "50%" }} />
            </Button>

            <Typography variant="caption" sx={{ color: "#94a3b8", px: 2, pt: 2 }}>
              ANALYTICS
            </Typography>
            <Button component={RouterLink} to="/karnovate/reports" startIcon={<DescriptionIcon />} sx={{ justifyContent: "flex-start", color: "#cbd5f5", px: 2 }}>
              Reports
            </Button>
            <Button component={RouterLink} to="/karnovate/alerts" startIcon={<NotificationsIcon />} sx={{ justifyContent: "space-between", color: "#cbd5f5", px: 2 }}>
              <span>Alerts</span>
              <Chip label="3" size="small" sx={{ bgcolor: "#dc2626", color: "#fff" }} />
            </Button>
            <Button component={RouterLink} to="/karnovate/settings" startIcon={<SettingsIcon />} sx={{ justifyContent: "space-between", color: "#cbd5f5", px: 2 }}>
              <span>Advanced Settings</span>
              <Chip label="8" size="small" sx={{ bgcolor: "#334155", color: "#e2e8f0" }} />
            </Button>
          </Stack>
        </Box>

        <Box sx={{ py: 1, borderTop: "1px solid #334155" }}>
          <Button component={RouterLink} to="/help" startIcon={<HeadsetMicIcon />} sx={{ justifyContent: "flex-start", color: "#cbd5f5", px: 2 }}>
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
          <Stack direction="row" spacing={1.5} alignItems="center" justifyContent="space-between">
            <Stack direction="row" spacing={1.5} alignItems="center">
              <Avatar src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop" />
              <Box>
                <Typography variant="body2" fontWeight={600}>
                  Michael Chen
                </Typography>
                <Typography variant="caption" sx={{ color: "#94a3b8" }}>
                  Super Admin
                </Typography>
              </Box>
            </Stack>
            <SettingsIcon sx={{ color: "#94a3b8", fontSize: 18 }} />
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
              <IconButton sx={{ bgcolor: "#f1f5f9" }}>
                <NotificationsIcon sx={{ color: "#64748b" }} />
              </IconButton>
              <Button variant="contained" color="warning" startIcon={<AddIcon />}>
                New Tenant
              </Button>
            </Stack>
          </Stack>
        </Box>

        <Box sx={{ p: 4 }}>
          <Grid container spacing={3} sx={{ mb: 4 }}>
            {[
              { label: "Total Users", value: "1,247", icon: <PeopleIcon />, delta: "+12%", color: "#1d4ed8", bg: "#e3f2fd" },
              { label: "Active Sessions", value: "3,842", icon: <TimelineIcon />, delta: "+8%", color: "#15803d", bg: "#dcfce7" },
              { label: "Security Alerts", value: "8", icon: <WarningAmberIcon />, delta: "3", color: "#c2410c", bg: "#ffedd5" },
              { label: "Compliance Score", value: "Secure", icon: <CheckCircleIcon />, delta: "98.7%", color: "#1d4ed8", bg: "#e3f2fd" },
            ].map((card) => (
              <Grid item xs={12} sm={6} lg={3} key={card.label}>
                <Paper variant="outlined" sx={{ p: 3, borderRadius: 2 }}>
                  <Stack direction="row" spacing={2} alignItems="center" justifyContent="space-between" sx={{ mb: 1.5 }}>
                    <Box sx={{ width: 48, height: 48, bgcolor: card.bg, borderRadius: 2, display: "flex", alignItems: "center", justifyContent: "center", color: card.color }}>
                      {card.icon}
                    </Box>
                    <Chip label={card.delta} size="small" sx={{ bgcolor: "#dcfce7", color: "#15803d" }} />
                  </Stack>
                  <Typography variant="h4" fontWeight={700} color="text.primary">
                    {card.value}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {card.label}
                  </Typography>
                </Paper>
              </Grid>
            ))}
          </Grid>

          <Grid container spacing={3} sx={{ mb: 4 }}>
            <Grid item xs={12} lg={8}>
              <Paper variant="outlined" sx={{ p: 3, borderRadius: 2 }}>
                <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }} justifyContent="space-between" sx={{ mb: 3 }}>
                  <Box>
                    <Typography fontWeight={700} color="text.primary">
                      Authentication Trends
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Weekly login activity
                    </Typography>
                  </Box>
                  <Stack direction="row" spacing={1}>
                    {[
                      "Day",
                      "Week",
                      "Month",
                    ].map((tab) => (
                      <Button key={tab} size="small" variant={selectedTab === tab ? "contained" : "text"} onClick={() => setSelectedTab(tab)}>
                        {tab}
                      </Button>
                    ))}
                  </Stack>
                </Stack>
                <ResponsiveContainer width="100%" height={250}>
                  <LineChart data={authTrendData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis dataKey="day" stroke="#9ca3af" style={{ fontSize: 12 }} />
                    <YAxis stroke="#9ca3af" style={{ fontSize: 12 }} />
                    <Tooltip />
                    <Line type="monotone" dataKey="logins" stroke="#3b82f6" strokeWidth={3} />
                  </LineChart>
                </ResponsiveContainer>
              </Paper>
            </Grid>
            <Grid item xs={12} lg={4}>
              <Paper variant="outlined" sx={{ p: 3, borderRadius: 2 }}>
                <Typography fontWeight={700} color="text.primary" sx={{ mb: 2 }}>
                  Login Methods
                </Typography>
                <Stack spacing={2}>
                  {loginMethodsData.map((method) => (
                    <Box key={method.name}>
                      <Stack direction="row" spacing={2} alignItems="center" justifyContent="space-between" sx={{ mb: 1 }}>
                        <Typography variant="body2" color="text.secondary">
                          {method.name}
                        </Typography>
                        <Typography variant="body2" fontWeight={600} color="text.primary">
                          {method.percent}
                        </Typography>
                      </Stack>
                      <Box sx={{ width: "100%", bgcolor: "#e5e7eb", borderRadius: 999, height: 8 }}>
                        <Box sx={{ width: method.percent, bgcolor: method.color, height: 8, borderRadius: 999 }} />
                      </Box>
                    </Box>
                  ))}
                </Stack>
              </Paper>
            </Grid>
          </Grid>

          <Grid container spacing={3}>
            <Grid item xs={12} lg={8}>
              <Paper variant="outlined" sx={{ p: 3, borderRadius: 2 }}>
                <Typography fontWeight={700} color="text.primary" sx={{ mb: 2 }}>
                  Quick Actions
                </Typography>
                <Grid container spacing={2}>
                  {[
                    "Manage Users",
                    "Audit Logs",
                    "Security Policies",
                  ].map((action) => (
                    <Grid item xs={12} md={4} key={action}>
                      <Paper variant="outlined" sx={{ p: 2, borderRadius: 2 }}>
                        <Stack direction="row" spacing={2} alignItems="center">
                          <Box sx={{ width: 40, height: 40, bgcolor: "#e3f2fd", borderRadius: 2, display: "flex", alignItems: "center", justifyContent: "center" }}>
                            <SecurityIcon sx={{ color: "#1d4ed8" }} />
                          </Box>
                          <Box>
                            <Typography fontWeight={600} color="text.primary">
                              {action}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                              View & edit {action.toLowerCase()}
                            </Typography>
                          </Box>
                        </Stack>
                      </Paper>
                    </Grid>
                  ))}
                </Grid>
              </Paper>
            </Grid>
            <Grid item xs={12} lg={4}>
              <Paper variant="outlined" sx={{ p: 3, borderRadius: 2, bgcolor: "#2563eb", color: "#fff" }}>
                <Box sx={{ width: 48, height: 48, bgcolor: "rgba(255,255,255,0.2)", borderRadius: 2, display: "flex", alignItems: "center", justifyContent: "center", mb: 2 }}>
                  <SecurityIcon />
                </Box>
                <Typography fontWeight={700} sx={{ mb: 1 }}>
                  Security Tip
                </Typography>
                <Typography variant="body2" sx={{ opacity: 0.9, mb: 2 }}>
                  Enable MFA for all admin accounts to enhance security posture.
                </Typography>
                <Button variant="contained" color="inherit" sx={{ bgcolor: "#fff", color: "#2563eb" }}>
                  Learn More
                </Button>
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
              {[
                { action: "New user registered", user: "sarah.j@techstart.io joined Tenant: Acme Corp", time: "2 minutes ago" },
                { action: "Security policy updated", user: "Password policy strengthened for all tenants", time: "15 minutes ago" },
                { action: "Role assignment changed", user: "Michael Chen promoted to Super Admin", time: "1 hour ago" },
                { action: "Failed login attempt detected", user: "Multiple failed attempts from IP: 192.168.1.100", time: "2 hours ago" },
              ].map((item) => (
                <Stack key={item.action} direction="row" spacing={2} alignItems="flex-start" sx={{ p: 2, borderRadius: 2, bgcolor: "#f8fafc" }}>
                  <Box sx={{ width: 40, height: 40, bgcolor: "#dcfce7", borderRadius: 2, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <CheckCircleIcon sx={{ color: "#15803d" }} />
                  </Box>
                  <Box>
                    <Typography fontWeight={600} color="text.primary">
                      {item.action}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {item.user}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {item.time}
                    </Typography>
                  </Box>
                </Stack>
              ))}
            </Stack>
          </Paper>
        </Box>
      </Box>
    </Box>
  );
}
