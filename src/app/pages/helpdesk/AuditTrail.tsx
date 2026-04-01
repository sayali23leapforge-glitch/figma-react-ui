import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Divider,
  Grid,
  MenuItem,
  Select,
  Stack,
  Typography,
  Avatar,
} from "@mui/material";
import { Shield, UserX, Key, FileText, AlertTriangle } from "lucide-react";

export function AuditTrail() {
  const auditEntries = [
    {
      id: "audit-001",
      action: "User Deletion",
      icon: UserX,
      user: "Admin User",
      userAvatar: "https://i.pravatar.cc/150?img=1",
      details: "Deleted user account: john.smith@example.com",
      riskLevel: "high",
      status: "completed",
      timestamp: "2m ago",
      ipAddress: "192.168.1.45",
    },
    {
      id: "audit-002",
      action: "Permission Change",
      icon: Key,
      user: "Sarah Wilson",
      userAvatar: "https://i.pravatar.cc/150?img=5",
      details: "Modified role permissions for Support Team",
      riskLevel: "medium",
      status: "pending",
      timestamp: "15m ago",
      ipAddress: "192.168.1.82",
    },
    {
      id: "audit-003",
      action: "Data Export",
      icon: FileText,
      user: "Mike Chen",
      userAvatar: "https://i.pravatar.cc/150?img=7",
      details: "Exported customer data (1,247 records)",
      riskLevel: "high",
      status: "completed",
      timestamp: "1h ago",
      ipAddress: "192.168.1.103",
    },
    {
      id: "audit-004",
      action: "Security Policy Update",
      icon: Shield,
      user: "Alex Morgan",
      userAvatar: "https://i.pravatar.cc/150?img=3",
      details: "Updated password complexity requirements",
      riskLevel: "low",
      status: "completed",
      timestamp: "2h ago",
      ipAddress: "192.168.1.45",
    },
    {
      id: "audit-005",
      action: "Failed Login Attempt",
      icon: AlertTriangle,
      user: "Unknown",
      userAvatar: "https://i.pravatar.cc/150?img=20",
      details: "Multiple failed login attempts detected",
      riskLevel: "high",
      status: "investigating",
      timestamp: "3h ago",
      ipAddress: "185.220.101.45",
    },
  ];

  const stats = [
    { label: "Total Events", value: "42", color: "#ef4444" },
    { label: "Pending Review", value: "12", color: "#f97316" },
    { label: "Completed", value: "187", color: "#22c55e" },
    { label: "Compliance Score", value: "98%", color: "#8b5cf6" },
  ];

  const statusChip = (status: string) => {
    if (status === "completed") {
      return { label: status, color: "success" as const };
    }
    if (status === "pending") {
      return { label: status, color: "warning" as const };
    }
    return { label: status, color: "error" as const };
  };

  const riskChip = (risk: string) => {
    if (risk === "high") {
      return { label: risk.toUpperCase(), color: "error" as const };
    }
    if (risk === "medium") {
      return { label: risk.toUpperCase(), color: "warning" as const };
    }
    return { label: risk.toUpperCase(), color: "default" as const };
  };

  const iconBg = (risk: string) => {
    if (risk === "high") {
      return { bg: "#fee2e2", color: "#dc2626" };
    }
    if (risk === "medium") {
      return { bg: "#fef3c7", color: "#d97706" };
    }
    return { bg: "#f3f4f6", color: "#4b5563" };
  };

  return (
    <Box sx={{ p: 3 }}>
      <Box mb={3}>
        <Typography variant="h4" fontWeight={700} color="text.primary">
          Audit Trail
        </Typography>
        <Typography color="text.secondary">Track all security and sensitive actions</Typography>
      </Box>

      <Grid container spacing={3} mb={4}>
        {stats.map((stat) => (
          <Grid item xs={12} md={6} lg={3} key={stat.label}>
            <Card variant="outlined" sx={{ borderRadius: 2 }}>
              <CardContent>
                <Typography variant="h4" fontWeight={700} sx={{ color: stat.color }}>
                  {stat.value}
                </Typography>
                <Typography variant="body2" color="text.secondary" mt={0.5}>
                  {stat.label}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Card variant="outlined" sx={{ borderRadius: 2 }}>
        <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ xs: "flex-start", md: "center" }} justifyContent="space-between" p={3}>
          <Box>
            <Typography variant="h6" fontWeight={700}>
              Recent Audit Entries
            </Typography>
            <Typography variant="body2" color="text.secondary" mt={0.5}>
              All security-sensitive actions are logged
            </Typography>
          </Box>
          <Stack direction="row" spacing={2} alignItems="center">
            <Select size="small" defaultValue="All Actions">
              <MenuItem value="All Actions">All Actions</MenuItem>
              <MenuItem value="User Management">User Management</MenuItem>
              <MenuItem value="Data Access">Data Access</MenuItem>
              <MenuItem value="Security Events">Security Events</MenuItem>
            </Select>
            <Button variant="contained">Export Report</Button>
          </Stack>
        </Stack>
        <Divider />
        <Stack divider={<Divider />}>
          {auditEntries.map((entry) => {
            const status = statusChip(entry.status);
            const risk = riskChip(entry.riskLevel);
            const iconStyle = iconBg(entry.riskLevel);
            const Icon = entry.icon;
            return (
              <Box key={entry.id} sx={{ p: 3, transition: "background-color 0.2s" }}>
                <Stack direction="row" spacing={2} alignItems="flex-start">
                  <Box
                    sx={{
                      width: 40,
                      height: 40,
                      borderRadius: 2,
                      backgroundColor: iconStyle.bg,
                      color: iconStyle.color,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <Icon size={20} />
                  </Box>

                  <Box flex={1} minWidth={0}>
                    <Stack direction={{ xs: "column", md: "row" }} spacing={2} justifyContent="space-between" alignItems={{ xs: "flex-start", md: "center" }} mb={1}>
                      <Box>
                        <Typography fontWeight={600} color="text.primary">
                          {entry.action}
                        </Typography>
                        <Typography variant="body2" color="text.secondary" mt={0.5}>
                          {entry.details}
                        </Typography>
                      </Box>
                      <Chip label={status.label} color={status.color} size="small" />
                    </Stack>

                    <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ xs: "flex-start", md: "center" }} mt={2}>
                      <Stack direction="row" spacing={1} alignItems="center">
                        <Avatar src={entry.userAvatar} sx={{ width: 24, height: 24 }} />
                        <Typography variant="body2" color="text.secondary">
                          {entry.user}
                        </Typography>
                      </Stack>
                      <Chip label={risk.label} color={risk.color} size="small" />
                      <Typography variant="caption" color="text.secondary">
                        IP: {entry.ipAddress}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {entry.timestamp}
                      </Typography>
                    </Stack>
                  </Box>
                </Stack>
              </Box>
            );
          })}
        </Stack>
        <Divider />
        <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ xs: "flex-start", md: "center" }} justifyContent="space-between" p={2}>
          <Typography variant="body2" color="text.secondary">
            Showing 1-5 of 42 entries
          </Typography>
          <Stack direction="row" spacing={1}>
            <Button size="small" variant="outlined">Previous</Button>
            <Button size="small" variant="contained">1</Button>
            <Button size="small" variant="outlined">2</Button>
            <Button size="small" variant="outlined">3</Button>
            <Button size="small" variant="outlined">Next</Button>
          </Stack>
        </Stack>
      </Card>
    </Box>
  );
}
