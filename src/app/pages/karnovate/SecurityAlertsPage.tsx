import { AlertTriangle, Search, CheckCircle, BarChart3, User, Clock } from "lucide-react";
import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  MenuItem,
  Select,
  Stack,
  Typography,
} from "@mui/material";

export function SecurityAlertsPage() {
  const alerts = [
    { id: "ALT-001", type: "Critical", title: "Multiple Failed Login Attempts", desc: "5 failed login attempts detected from IP 192.168.1.100", user: "sarah.johnson@company.com", time: "2 minutes ago", status: "Active", badge: { bg: "#DC2626", text: "#FFFFFF" } },
    { id: "ALT-002", type: "Warning", title: "Unusual Access Pattern", desc: "User accessed from new location: Tokyo, Japan", user: "michael.chen@company.com", time: "15 minutes ago", status: "Investigating", badge: { bg: "#EA580C", text: "#FFFFFF" } },
    { id: "ALT-003", type: "Info", title: "Password Changed", desc: "User successfully changed their password", user: "emma.davis@company.com", time: "1 hour ago", status: "Resolved", badge: { bg: "#2563EB", text: "#FFFFFF" } },
  ];

  const stats = [
    { label: "Active Alerts", value: "8", icon: AlertTriangle, color: "#DC2626", bg: "#FEE2E2" },
    { label: "Investigating", value: "3", icon: Search, color: "#EA580C", bg: "#FFEDD5" },
    { label: "Resolved Today", value: "24", icon: CheckCircle, color: "#16A34A", bg: "#DCFCE7" },
    { label: "Total This Week", value: "127", icon: BarChart3, color: "#2563EB", bg: "#DBEAFE" },
  ];

  return (
    <Box sx={{ p: 3, bgcolor: "#F8FAFC", minHeight: "100vh" }}>
      <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }} justifyContent="space-between" sx={{ mb: 3 }}>
        <Box>
          <Typography variant="h5" fontWeight={700} color="#111827">
            Security Alerts
          </Typography>
          <Typography variant="body2" color="#6B7280" sx={{ mt: 0.5 }}>
            Home / Security / Alerts
          </Typography>
        </Box>
        <Button variant="contained" sx={{ bgcolor: "#2563EB", "&:hover": { bgcolor: "#1D4ED8" } }}>
          Create Alert Rule
        </Button>
      </Stack>

      <Stack direction={{ xs: "column", lg: "row" }} spacing={3} sx={{ mb: 3 }}>
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.label} sx={{ flex: 1, borderRadius: 3, border: "1px solid #E5E7EB" }}>
              <CardContent>
                <Box sx={{ width: 48, height: 48, bgcolor: stat.bg, borderRadius: 2, display: "flex", alignItems: "center", justifyContent: "center", mb: 2 }}>
                  <Icon size={20} color={stat.color} />
                </Box>
                <Typography variant="h4" fontWeight={800} color="#111827">
                  {stat.value}
                </Typography>
                <Typography variant="body2" color="#6B7280">
                  {stat.label}
                </Typography>
              </CardContent>
            </Card>
          );
        })}
      </Stack>

      <Card sx={{ borderRadius: 3, border: "1px solid #E5E7EB" }}>
        <CardContent sx={{ borderBottom: "1px solid #E5E7EB" }}>
          <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }} justifyContent="space-between">
            <Typography fontWeight={700} color="#111827">
              Recent Alerts
            </Typography>
            <Stack direction="row" spacing={2} alignItems="center">
              <Select size="small" defaultValue="All Types" sx={{ minWidth: 140 }}>
                <MenuItem value="All Types">All Types</MenuItem>
                <MenuItem value="Critical">Critical</MenuItem>
                <MenuItem value="Warning">Warning</MenuItem>
                <MenuItem value="Info">Info</MenuItem>
              </Select>
              <Button variant="outlined">Filter</Button>
            </Stack>
          </Stack>
        </CardContent>

        <Box>
          {alerts.map((alert, i) => (
            <Box key={alert.id} sx={{ p: 3, bgcolor: i === 0 ? "#FEF2F2" : "#FFFFFF", borderBottom: i !== alerts.length - 1 ? "1px solid #E5E7EB" : "none" }}>
              <Stack direction={{ xs: "column", md: "row" }} spacing={3} alignItems={{ md: "center" }}>
                <Box sx={{ width: 48, height: 48, bgcolor: alert.badge.bg, borderRadius: 2, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  {alert.type === "Critical" ? <AlertTriangle size={20} color="#FFFFFF" /> : alert.type === "Warning" ? <Search size={20} color="#FFFFFF" /> : <CheckCircle size={20} color="#FFFFFF" />}
                </Box>
                <Box sx={{ flex: 1 }}>
                  <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1 }}>
                    <Typography fontWeight={700} color="#111827">{alert.id}</Typography>
                    <Chip label={alert.type} size="small" sx={{ bgcolor: alert.badge.bg, color: alert.badge.text, fontWeight: 600 }} />
                    <Chip label={alert.status} size="small" sx={{ bgcolor: "#F3F4F6", color: "#374151", fontWeight: 600 }} />
                  </Stack>
                  <Typography fontWeight={700} color="#111827" sx={{ mb: 0.5 }}>
                    {alert.title}
                  </Typography>
                  <Typography variant="body2" color="#6B7280" sx={{ mb: 1.5 }}>
                    {alert.desc}
                  </Typography>
                  <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }}>
                    <Stack direction="row" spacing={1} alignItems="center">
                      <User size={14} color="#6B7280" />
                      <Typography variant="body2" color="#6B7280">{alert.user}</Typography>
                    </Stack>
                    <Stack direction="row" spacing={1} alignItems="center">
                      <Clock size={14} color="#6B7280" />
                      <Typography variant="body2" color="#6B7280">{alert.time}</Typography>
                    </Stack>
                  </Stack>
                </Box>
                <Button variant="contained" sx={{ bgcolor: "#2563EB", "&:hover": { bgcolor: "#1D4ED8" } }}>
                  View Details
                </Button>
              </Stack>
            </Box>
          ))}
        </Box>
      </Card>
    </Box>
  );
}
