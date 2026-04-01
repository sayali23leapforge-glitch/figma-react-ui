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
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  Avatar,
} from "@mui/material";
import {
  AlertTriangle,
  Clock,
  CheckCircle,
  Shield,
  ArrowRight,
  TrendingUp,
  FileText,
} from "lucide-react";

export function AuditFlow() {
  const stats = [
    {
      label: "Sensitive Actions",
      value: "42",
      change: "+8 today",
      color: "#ef4444",
      icon: AlertTriangle,
    },
    {
      label: "Pending Approval",
      value: "12",
      change: "-3 today",
      color: "#f97316",
      icon: Clock,
    },
    {
      label: "Completed",
      value: "187",
      change: "+74 today",
      color: "#22c55e",
      icon: CheckCircle,
    },
    {
      label: "Compliance Score",
      value: "98%",
      change: "+2% avg",
      color: "#8b5cf6",
      icon: Shield,
    },
  ];

  const flowSteps = [
    {
      step: 1,
      title: "Sensitive Action",
      subtitle: "User initiates action",
      icon: AlertTriangle,
      color: "#ef4444",
      items: ["User Deletion", "Permission Change", "Data Export"],
    },
    {
      step: 2,
      title: "Confirmation",
      subtitle: "Security verification",
      icon: Shield,
      color: "#f97316",
      items: ["Identity Verified", "2FA Required", "Approval Needed"],
    },
    {
      step: 3,
      title: "Execute Action",
      subtitle: "Process & execute",
      icon: TrendingUp,
      color: "#3b82f6",
      items: ["Action Processing", "Status Updated", "Notifications Sent"],
    },
    {
      step: 4,
      title: "Audit Entry",
      subtitle: "Record created",
      icon: FileText,
      color: "#22c55e",
      items: ["Timestamped", "Digitally Signed", "Archived Securely"],
    },
  ];

  const recentAudits = [
    {
      action: "User Deletion",
      user: "Admin User",
      userAvatar: "https://i.pravatar.cc/150?img=1",
      riskLevel: "high",
      status: "completed",
      time: "2m ago",
    },
    {
      action: "Permission Change",
      user: "Sarah Wilson",
      userAvatar: "https://i.pravatar.cc/150?img=5",
      riskLevel: "medium",
      status: "pending",
      time: "15m ago",
    },
    {
      action: "Data Export",
      user: "Mike Chen",
      userAvatar: "https://i.pravatar.cc/150?img=7",
      riskLevel: "high",
      status: "completed",
      time: "1h ago",
    },
  ];

  const securityAlerts = [
    {
      title: "Multiple Failed Login Attempts",
      description: "User account locked after 5 failed attempts",
      severity: "high",
      time: "5 minutes ago",
    },
    {
      title: "Unusual Access Pattern",
      description: "Login from new location detected",
      severity: "medium",
      time: "33 minutes ago",
    },
    {
      title: "System Backup Completed",
      description: "Daily security backup finished successfully",
      severity: "low",
      time: "2 hours ago",
    },
    {
      title: "Security Patch Applied",
      description: "Critical security update installed",
      severity: "low",
      time: "4 hours ago",
    },
  ];

  const riskChip = (risk: string) =>
    risk === "high" ? { label: risk, color: "error" as const } : { label: risk, color: "warning" as const };

  const statusChip = (status: string) =>
    status === "completed"
      ? { label: status, color: "success" as const }
      : { label: status, color: "warning" as const };

  const alertStyles = (severity: string) => {
    if (severity === "high") {
      return { border: "#ef4444", bg: "#fef2f2", text: "#ef4444" };
    }
    if (severity === "medium") {
      return { border: "#f59e0b", bg: "#fffbeb", text: "#f59e0b" };
    }
    return { border: "#3b82f6", bg: "#eff6ff", text: "#3b82f6" };
  };

  return (
    <Box sx={{ p: 3 }}>
      <Stack direction={{ xs: "column", md: "row" }} spacing={2} justifyContent="space-between" alignItems={{ xs: "flex-start", md: "center" }} mb={3}>
        <Box>
          <Typography variant="h4" fontWeight={700} color="text.primary">
            Audit Flow
          </Typography>
          <Typography color="text.secondary">Track sensitive actions and security events</Typography>
        </Box>
        <Button variant="contained" startIcon={<TrendingUp size={16} />}>
          New Action
        </Button>
      </Stack>

      <Grid container spacing={3} mb={4}>
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Grid item xs={12} md={6} lg={3} key={stat.label}>
              <Card variant="outlined" sx={{ borderRadius: 2 }}>
                <CardContent>
                  <Stack direction="row" justifyContent="space-between" alignItems="flex-start" mb={2}>
                    <Box
                      sx={{
                        width: 48,
                        height: 48,
                        borderRadius: 2,
                        backgroundColor: stat.color,
                        color: "#fff",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <Icon size={24} />
                    </Box>
                  </Stack>
                  <Typography variant="h4" fontWeight={700} color="text.primary">
                    {stat.value}
                  </Typography>
                  <Typography variant="body2" fontWeight={600} color="text.secondary" mt={0.5}>
                    {stat.label}
                  </Typography>
                  <Typography variant="caption" color="text.secondary" mt={0.5} display="block">
                    {stat.change}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          );
        })}
      </Grid>

      <Card variant="outlined" sx={{ borderRadius: 2, p: 3, mb: 4 }}>
        <Stack direction={{ xs: "column", md: "row" }} spacing={2} justifyContent="space-between" alignItems={{ xs: "flex-start", md: "center" }} mb={3}>
          <Typography variant="h6" fontWeight={700}>
            Audit Flow Process
          </Typography>
          <Stack direction="row" spacing={1}>
            <Chip label="Real-time" color="info" size="small" />
            <Chip label="Secured" color="success" size="small" />
          </Stack>
        </Stack>

        <Grid container spacing={3}>
          {flowSteps.map((step, index) => {
            const Icon = step.icon;
            return (
              <Grid item xs={12} md={6} lg={3} key={step.step}>
                <Box sx={{ position: "relative" }}>
                  <Stack direction="row" alignItems="center" spacing={1} mb={2}>
                    <Box
                      sx={{
                        width: 32,
                        height: 32,
                        borderRadius: "50%",
                        backgroundColor: step.color,
                        color: "#fff",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontWeight: 700,
                        fontSize: 14,
                      }}
                    >
                      {step.step}
                    </Box>
                    {index < flowSteps.length - 1 && (
                      <Box sx={{ display: { xs: "none", md: "flex" }, alignItems: "center", flex: 1 }}>
                        <Box sx={{ height: 2, backgroundColor: "#e5e7eb", flex: 1 }} />
                        <ArrowRight size={18} color="#9ca3af" />
                      </Box>
                    )}
                  </Stack>

                  <Box sx={{ backgroundColor: "#f8fafc", borderRadius: 2, p: 2 }}>
                    <Box
                      sx={{
                        width: 48,
                        height: 48,
                        borderRadius: 2,
                        backgroundColor: step.color,
                        color: "#fff",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        mb: 2,
                      }}
                    >
                      <Icon size={24} />
                    </Box>
                    <Typography variant="subtitle1" fontWeight={700}>
                      {step.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" mb={2}>
                      {step.subtitle}
                    </Typography>
                    <Stack spacing={1}>
                      {step.items.map((item) => (
                        <Stack key={item} direction="row" spacing={1} alignItems="flex-start">
                          <CheckCircle size={14} color="#22c55e" />
                          <Typography variant="caption" color="text.secondary">
                            {item}
                          </Typography>
                        </Stack>
                      ))}
                    </Stack>
                  </Box>
                </Box>
              </Grid>
            );
          })}
        </Grid>

        <Box sx={{ mt: 4, backgroundColor: "#f5f3ff", borderRadius: 2, border: "1px solid #ddd6fe", p: 3, textAlign: "center" }}>
          <Shield size={40} color="#8b5cf6" />
          <Typography variant="h6" fontWeight={700} mt={1}>
            View in Audit Module
          </Typography>
          <Typography variant="body2" color="text.secondary" mt={0.5} mb={2}>
            Complete audit trail available for review
          </Typography>
          <Button variant="contained" color="secondary">
            View Audit Log
          </Button>
        </Box>
      </Card>

      <Grid container spacing={3}>
        <Grid item xs={12} lg={8}>
          <Card variant="outlined" sx={{ borderRadius: 2 }}>
            <Stack direction="row" justifyContent="space-between" alignItems="center" px={3} py={2}>
              <Typography variant="h6" fontWeight={700}>
                Recent Audit Entries
              </Typography>
              <Select size="small" defaultValue="All Actions">
                <MenuItem value="All Actions">All Actions</MenuItem>
              </Select>
            </Stack>
            <Divider />
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow sx={{ backgroundColor: "#f8fafc" }}>
                    <TableCell>Action</TableCell>
                    <TableCell>User</TableCell>
                    <TableCell>Risk Level</TableCell>
                    <TableCell>Status</TableCell>
                    <TableCell>Time</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {recentAudits.map((audit) => {
                    const risk = riskChip(audit.riskLevel);
                    const status = statusChip(audit.status);
                    return (
                      <TableRow key={`${audit.action}-${audit.time}`} hover>
                        <TableCell>{audit.action}</TableCell>
                        <TableCell>
                          <Stack direction="row" spacing={1} alignItems="center">
                            <Avatar src={audit.userAvatar} sx={{ width: 24, height: 24 }} />
                            <Typography variant="body2" color="text.primary">
                              {audit.user}
                            </Typography>
                          </Stack>
                        </TableCell>
                        <TableCell>
                          <Chip label={risk.label} color={risk.color} size="small" />
                        </TableCell>
                        <TableCell>
                          <Chip label={status.label} color={status.color} size="small" />
                        </TableCell>
                        <TableCell>
                          <Typography variant="body2" color="text.secondary">
                            {audit.time}
                          </Typography>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </TableContainer>
          </Card>
        </Grid>

        <Grid item xs={12} lg={4}>
          <Card variant="outlined" sx={{ borderRadius: 2 }}>
            <Box p={3} borderBottom="1px solid" borderColor="divider">
              <Typography variant="h6" fontWeight={700}>
                Security Alerts
              </Typography>
            </Box>
            <Stack spacing={2} p={2}>
              {securityAlerts.map((alert) => {
                const styles = alertStyles(alert.severity);
                return (
                  <Box
                    key={`${alert.title}-${alert.time}`}
                    sx={{
                      borderLeft: `4px solid ${styles.border}`,
                      backgroundColor: styles.bg,
                      borderRadius: 2,
                      p: 2,
                    }}
                  >
                    <Stack direction="row" spacing={1.5} alignItems="flex-start">
                      <AlertTriangle size={16} color={styles.text} />
                      <Box>
                        <Typography variant="subtitle2" fontWeight={600} color="text.primary">
                          {alert.title}
                        </Typography>
                        <Typography variant="caption" color="text.secondary" display="block" mt={0.5}>
                          {alert.description}
                        </Typography>
                        <Typography variant="caption" color="text.secondary" display="block" mt={1}>
                          {alert.time}
                        </Typography>
                      </Box>
                    </Stack>
                  </Box>
                );
              })}
            </Stack>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}
