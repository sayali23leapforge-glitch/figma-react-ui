import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Divider,
  Grid,
  Stack,
  Typography,
  Avatar,
} from "@mui/material";
import {
  AlertTriangle,
  Clock,
  TrendingUp,
  ArrowRight,
  CheckCircle,
  Users,
  Zap,
  Bell,
  Shield,
  Wrench,
} from "lucide-react";

export function EscalationManagement() {
  const escalationFlow = [
    {
      icon: Clock,
      title: "SLA Timer",
      description: "Ticket creation starts SLA countdown based on priority",
      info: "Active: 28 tickets",
      color: { bg: "#eff6ff", border: "#bfdbfe" },
      badgeColor: "info" as const,
    },
    {
      icon: AlertTriangle,
      title: "Warning Threshold",
      description: "80% of SLA time elapsed triggers warning notifications",
      info: "Warning: 12 tickets",
      color: { bg: "#fffbeb", border: "#fde68a" },
      badgeColor: "warning" as const,
    },
    {
      icon: Bell,
      title: "Escalation Trigger",
      description: "SLA breach automatically triggers escalation process",
      info: "Triggered: 7 tickets",
      color: { bg: "#fff7ed", border: "#fed7aa" },
      badgeColor: "warning" as const,
    },
    {
      icon: Users,
      title: "Supervisor Alert",
      description: "Immediate notification sent to supervisor and team lead",
      info: "Alerted: 5 supervisors",
      color: { bg: "#fef2f2", border: "#fecaca" },
      badgeColor: "error" as const,
    },
    {
      icon: TrendingUp,
      title: "Priority Upgrade",
      description: "Ticket priority automatically increased for faster resolution",
      info: "Upgraded: 3 tickets",
      color: { bg: "#f5f3ff", border: "#ddd6fe" },
      badgeColor: "secondary" as const,
    },
  ];

  const criticalEscalations = [
    {
      title: "System Outage",
      ticket: "#TKT-1254",
      status: "Critical",
      sla: "SLA BREACHED",
      elapsed: "+48 min/1h",
      issue: "Major service outage affecting 500+ users",
      resolution: "Engineering team engaged",
      avatar: "https://i.pravatar.cc/150?img=1",
      statusColor: "error" as const,
      slaColor: "error" as const,
      buttonColor: "error" as const,
    },
    {
      title: "Data Loss Issue",
      ticket: "#TKT-1243",
      status: "High",
      sla: "48%",
      elapsed: "58m / 2h",
      issue: "Customer reported data synchronization failure",
      resolution: "Investigation pending",
      avatar: "https://i.pravatar.cc/150?img=5",
      statusColor: "warning" as const,
      slaColor: "warning" as const,
      buttonColor: "warning" as const,
    },
    {
      title: "Payment Gateway Down",
      ticket: "#TKT-1238",
      status: "Critical",
      sla: "75% SLA left",
      elapsed: "35m / 2h",
      issue: "Payment processing unavailable for all customers",
      resolution: "Awaiting third-party response",
      avatar: "https://i.pravatar.cc/150?img=9",
      statusColor: "error" as const,
      slaColor: "warning" as const,
      buttonColor: "warning" as const,
    },
  ];

  const recentActivity = [
    {
      icon: AlertTriangle,
      text: "Ticket #TKT-1250 escalated to supervisor",
      subtext: "SLA breach identified. Assigned to: Sarah Johnson (Senior Agent)",
      time: "2 min ago",
      bgColor: "#fef2f2",
    },
    {
      icon: Bell,
      text: "Warning threshold reached for #TKT-1248",
      subtext: "80% of SLA time elapsed. Agent notified.",
      time: "18 min ago",
      bgColor: "#fffbeb",
    },
    {
      icon: TrendingUp,
      text: "Priority upgraded for #TKT-1245",
      subtext: "Escalated from Medium to High priority due to customer feedback",
      time: "18 min ago",
      bgColor: "#f5f3ff",
    },
    {
      icon: CheckCircle,
      text: "Escalated ticket #TKT-1243 resolved",
      subtext: "Successfully resolved within escalated timeframe",
      time: "1 hour ago",
      bgColor: "#ecfdf3",
    },
  ];

  return (
    <Box sx={{ p: 3 }}>
      <Card variant="outlined" sx={{ borderRadius: 2, backgroundColor: "#fef2f2", borderColor: "#fecaca", mb: 3 }}>
        <CardContent>
          <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems="flex-start">
            <Box
              sx={{
                width: 48,
                height: 48,
                borderRadius: 2,
                backgroundColor: "#ef4444",
                color: "#fff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <AlertTriangle size={24} />
            </Box>
            <Box flex={1}>
              <Typography variant="h6" fontWeight={700} mb={0.5}>
                7 Tickets Require Immediate Escalation
              </Typography>
              <Typography variant="body2" color="text.secondary" mb={2}>
                Multiple tickets have exceeded their SLA thresholds and need supervisor attention
              </Typography>
              <Stack direction={{ xs: "column", md: "row" }} spacing={2}>
                <Button variant="contained" color="error">
                  Review All Escalations
                </Button>
                <Button variant="outlined" sx={{ borderColor: "#fca5a5", color: "text.primary" }}>
                  Notify Supervisors
                </Button>
              </Stack>
            </Box>
            <Button variant="text" sx={{ minWidth: 32, color: "text.secondary" }}>
              ×
            </Button>
          </Stack>
        </CardContent>
      </Card>

      <Stack direction={{ xs: "column", md: "row" }} spacing={2} justifyContent="space-between" alignItems={{ xs: "flex-start", md: "center" }} mb={3}>
        <Box>
          <Typography variant="h4" fontWeight={700}>
            Escalation Management
          </Typography>
          <Stack direction="row" spacing={1} mt={1}>
            <Typography variant="body2" color="text.secondary">Home</Typography>
            <Typography variant="body2" color="text.secondary">/</Typography>
            <Typography variant="body2" color="text.secondary">HelpDesk</Typography>
            <Typography variant="body2" color="text.secondary">/</Typography>
            <Typography variant="body2" color="text.primary">Escalations</Typography>
          </Stack>
        </Box>
        <Button variant="contained" color="warning" startIcon={<Zap size={16} />}>
          New Ticket
        </Button>
      </Stack>

      <Grid container spacing={2} mb={4}>
        {[
          { label: "Active Timers", value: "28", icon: Clock, color: "#3b82f6", bg: "#eff6ff", badge: "+35%" },
          { label: "Nearing Threshold", value: "12", icon: Shield, color: "#3b82f6", bg: "#eff6ff", badge: "+8%" },
          { label: "Escalation Triggers", value: "7", icon: AlertTriangle, color: "#f59e0b", bg: "#fffbeb", badge: "80%" },
          { label: "Supervisor Alerts", value: "5", icon: Users, color: "#f97316", bg: "#fff7ed", badge: "Alert" },
          { label: "Priority Upgrades", value: "3", icon: TrendingUp, color: "#8b5cf6", bg: "#f5f3ff", badge: "+2" },
          { label: "On Time", value: "96%", icon: CheckCircle, color: "#22c55e", bg: "#ecfdf3", badge: "4.8" },
        ].map((stat) => {
          const Icon = stat.icon;
          return (
            <Grid item xs={12} md={4} lg={2} key={stat.label}>
              <Card variant="outlined" sx={{ borderRadius: 2, backgroundColor: stat.bg, borderColor: stat.bg }}>
                <CardContent>
                  <Stack direction="row" justifyContent="space-between" alignItems="center" mb={1}>
                    <Box
                      sx={{
                        width: 40,
                        height: 40,
                        borderRadius: 2,
                        backgroundColor: stat.color,
                        color: "#fff",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <Icon size={18} />
                    </Box>
                    <Typography variant="caption" color="text.secondary">{stat.badge}</Typography>
                  </Stack>
                  <Typography variant="h5" fontWeight={700}>{stat.value}</Typography>
                  <Typography variant="caption" color="text.secondary">{stat.label}</Typography>
                </CardContent>
              </Card>
            </Grid>
          );
        })}
      </Grid>

      <Card variant="outlined" sx={{ borderRadius: 2, p: 3, mb: 4 }}>
        <Typography variant="h6" fontWeight={700} mb={3}>
          Escalation Flow Process
        </Typography>
        <Grid container spacing={2}>
          {escalationFlow.map((step, index) => {
            const Icon = step.icon;
            return (
              <Grid item xs={12} md={6} lg={2.4} key={step.title}>
                <Box sx={{ position: "relative" }}>
                  <Box sx={{ borderRadius: 2, border: `1px solid ${step.color.border}`, backgroundColor: step.color.bg, p: 2, minHeight: 180 }}>
                    <Icon size={28} />
                    <Typography fontWeight={700} fontSize={14} mt={1} mb={1}>
                      {step.title}
                    </Typography>
                    <Typography variant="caption" color="text.secondary" display="block" mb={1}>
                      {step.description}
                    </Typography>
                    <Chip label={step.info} color={step.badgeColor} size="small" />
                  </Box>
                  {index < escalationFlow.length - 1 && (
                    <Box sx={{ position: "absolute", top: "50%", right: -12, transform: "translateY(-50%)" }}>
                      <ArrowRight size={16} color="#9ca3af" />
                    </Box>
                  )}
                </Box>
              </Grid>
            );
          })}
        </Grid>
      </Card>

      <Grid container spacing={3}>
        <Grid item xs={12} lg={8}>
          <Card variant="outlined" sx={{ borderRadius: 2 }}>
            <Stack direction="row" justifyContent="space-between" alignItems="center" p={3} borderBottom="1px solid" borderColor="divider">
              <Box>
                <Typography variant="h6" fontWeight={700}>Critical Escalations</Typography>
                <Typography variant="body2" color="text.secondary">Tickets requiring immediate attention</Typography>
              </Box>
              <Chip label="7 Active" color="error" size="small" />
            </Stack>
            <Stack spacing={2} p={3}>
              {criticalEscalations.map((escalation) => (
                <Box key={escalation.ticket} sx={{ backgroundColor: "#fef2f2", border: "1px solid #fecaca", borderRadius: 2, p: 2 }}>
                  <Stack direction="row" spacing={2} alignItems="flex-start" mb={2}>
                    <Avatar src={escalation.avatar} />
                    <Box flex={1}>
                      <Stack direction="row" justifyContent="space-between" alignItems="flex-start" mb={1}>
                        <Box>
                          <Typography fontWeight={700}>{escalation.title}</Typography>
                          <Typography variant="body2" color="text.secondary">{escalation.ticket}</Typography>
                        </Box>
                        <Chip label={escalation.status} color={escalation.statusColor} size="small" />
                      </Stack>
                      <Typography variant="body2" color="text.secondary" mb={1}>
                        {escalation.issue}
                      </Typography>
                      <Stack direction="row" spacing={2} alignItems="center">
                        <Chip label={escalation.sla} color={escalation.slaColor} size="small" />
                        <Typography variant="body2" color="text.secondary">{escalation.elapsed}</Typography>
                      </Stack>
                    </Box>
                  </Stack>
                  <Stack direction="row" justifyContent="space-between" alignItems="center">
                    <Typography variant="body2" color="text.secondary">
                      Resolution: <strong>{escalation.resolution}</strong>
                    </Typography>
                    <Button variant="contained" color={escalation.buttonColor} size="small">
                      Review Details
                    </Button>
                  </Stack>
                </Box>
              ))}
            </Stack>
          </Card>
        </Grid>

        <Grid item xs={12} lg={4}>
          <Stack spacing={3}>
            <Card variant="outlined" sx={{ borderRadius: 2 }}>
              <CardContent>
                <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
                  <Typography fontWeight={700}>SLA Monitoring</Typography>
                  <Button variant="text" size="small">View All</Button>
                </Stack>
                <Stack spacing={2}>
                  {[
                    { label: "Critical Priority (1 hour SLA)", value: "65% avg completion", color: "#ef4444" },
                    { label: "High Priority (4 hours SLA)", value: "82% avg completion", color: "#f97316" },
                    { label: "Medium Priority (8 hours SLA)", value: "91% avg completion", color: "#f59e0b" },
                    { label: "Low Priority (24 hours SLA)", value: "95% avg completion", color: "#22c55e" },
                  ].map((item) => (
                    <Box key={item.label}>
                      <Stack direction="row" justifyContent="space-between" mb={1}>
                        <Typography variant="body2" fontWeight={600}>{item.label}</Typography>
                        <Typography variant="body2" fontWeight={700} color={item.color}>{item.value}</Typography>
                      </Stack>
                      <Box sx={{ width: "100%", height: 8, backgroundColor: "#e5e7eb", borderRadius: 999 }}>
                        <Box sx={{ width: item.value.split("%")[0] + "%", height: "100%", backgroundColor: item.color, borderRadius: 999 }} />
                      </Box>
                    </Box>
                  ))}
                </Stack>

                <Box sx={{ mt: 3, backgroundColor: "#eff6ff", border: "1px solid #bfdbfe", borderRadius: 2, p: 2 }}>
                  <Stack direction="row" spacing={1} alignItems="center" mb={1}>
                    <CheckCircle size={18} color="#2563eb" />
                    <Typography fontWeight={700}>Overall SLA Performance</Typography>
                  </Stack>
                  <Typography variant="h4" color="#2563eb" fontWeight={700}>87.5%</Typography>
                  <Typography variant="body2" color="text.secondary">Meeting SLA this month</Typography>
                </Box>
              </CardContent>
            </Card>

            <Card variant="outlined" sx={{ borderRadius: 2 }}>
              <CardContent>
                <Typography fontWeight={700} mb={2}>
                  Recent Escalation Activity
                </Typography>
                <Stack spacing={2}>
                  {recentActivity.map((activity) => {
                    const Icon = activity.icon;
                    return (
                      <Box key={activity.text} sx={{ backgroundColor: activity.bgColor, borderRadius: 2, p: 2, border: "1px solid #e5e7eb" }}>
                        <Stack direction="row" spacing={1.5} alignItems="flex-start">
                          <Icon size={18} />
                          <Box>
                            <Typography variant="body2" fontWeight={600}>{activity.text}</Typography>
                            <Typography variant="caption" color="text.secondary" display="block" mt={0.5}>{activity.subtext}</Typography>
                            <Typography variant="caption" color="text.secondary" display="block" mt={1}>{activity.time}</Typography>
                          </Box>
                        </Stack>
                      </Box>
                    );
                  })}
                </Stack>
              </CardContent>
            </Card>
          </Stack>
        </Grid>
      </Grid>
    </Box>
  );
}
