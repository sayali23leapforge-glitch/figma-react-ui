import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Divider,
  FormControlLabel,
  Grid,
  Stack,
  Switch,
  Typography,
} from "@mui/material";
import {
  AlertTriangle,
  Zap,
  BarChart3,
  Wrench,
  Bell,
  Clock,
  User,
  ArrowDown,
  Flame,
  Activity,
} from "lucide-react";

export function EscalationTriggerConfiguration() {
  const triggerConditions = [
    {
      label: "SLA Breach Trigger",
      desc: "Automatically escalate when SLA expires (100%)",
      enabled: true,
      badge: "ACTIVE",
      badgeColor: "error" as const,
      details: "Time Remaining Check: 0 minutes (Escalate every 2x interval)",
    },
    {
      label: "Manual Escalation",
      desc: "Allow agents to manually trigger escalation",
      enabled: true,
      badge: "24 manual daily",
      badgeColor: "warning" as const,
      details: "Require ticket resolution: 2.1m Average breach",
    },
    {
      label: "Customer Escalation",
      desc: "Customer requests supervisor or manager",
      enabled: true,
      badge: "",
      badgeColor: "default" as const,
      details: 'Trigger Keywords: Words: "escalate", "manager", "complaint"',
    },
    {
      label: "Multiple Contact Attempts",
      desc: "Escalate after multiple failed contact attempts",
      enabled: false,
      badge: "",
      badgeColor: "default" as const,
      details: "Attempts before escalation: 3 attempts",
    },
  ];

  const escalationFlow = [
    {
      level: 1,
      role: "Team Lead",
      name: "Sarah Johnson",
      status: "Available",
      statusColor: "success" as const,
      sla: "First level escalation",
      time: "Respond in SLA: 45 minutes",
      color: "#dbeafe",
      iconColor: "#2563eb",
    },
    {
      level: 2,
      role: "Department Manager",
      name: "Michael Chen",
      status: "Busy",
      statusColor: "warning" as const,
      sla: "Second level escalation",
      time: "Respond in SLA: 30 minutes",
      color: "#ffedd5",
      iconColor: "#ea580c",
    },
    {
      level: 3,
      role: "Director",
      name: "David Rodriguez",
      status: "Available",
      statusColor: "success" as const,
      sla: "Final escalation level",
      time: "Respond in SLA: 1 hour",
      color: "#fee2e2",
      iconColor: "#dc2626",
    },
  ];

  const activeEscalations = [
    { id: "Firewall Processing Error", level: "Level 2", progress: "Not escalating", timeLeft: "Not escalating", progressBar: 100, color: "#ef4444" },
    { id: "Login Issues", level: "Level 1", progress: "Response in next level", timeLeft: "SLA: 45m", progressBar: 95, color: "#f97316" },
    { id: "Account Access Request", level: "Level 1", progress: "Progress to next level", timeLeft: "Account", progressBar: 75, color: "#f59e0b" },
  ];

  const recentActivity = [
    { icon: Flame, title: "Ticket #203 escalated to Level 2", desc: "SLA breach - Auto escalation triggered", time: "1hr ago" },
    { icon: AlertTriangle, title: "Ticket #456 escalated to Level 1", desc: "Manual escalation by agent Ann Morgan", time: "5hr ago" },
    { icon: Activity, title: "Ticket #078 escalated to Level 1", desc: "Customer requested higher level", time: "9hr ago" },
    { icon: AlertTriangle, title: "Ticket #012 resolved at Level 1", desc: "Team Lead - John Hamilton", time: "16hr ago" },
    { icon: AlertTriangle, title: "Ticket #089 escalated to Level 2", desc: "Level 1 SLA breach - John Hamilton", time: "18hr ago" },
  ];

  return (
    <Box sx={{ p: 3 }}>
      <Stack direction={{ xs: "column", md: "row" }} spacing={2} justifyContent="space-between" alignItems={{ xs: "flex-start", md: "center" }} mb={3}>
        <Box>
          <Typography variant="h5" fontWeight={700}>
            Escalation Trigger Configuration
          </Typography>
          <Stack direction="row" spacing={1} mt={1}>
            <Typography variant="body2" color="primary">Home</Typography>
            <Typography variant="body2" color="text.secondary">/</Typography>
            <Typography variant="body2" color="primary">SLA Management</Typography>
            <Typography variant="body2" color="text.secondary">/</Typography>
            <Typography variant="body2" color="text.primary">Escalation Trigger</Typography>
          </Stack>
        </Box>
        <Button variant="contained" color="warning" startIcon={<Zap size={16} />}>
          New Trigger
        </Button>
      </Stack>

      <Grid container spacing={3} mb={3}>
        <Grid item xs={12} md={4}>
          <Card variant="outlined" sx={{ borderRadius: 2, borderColor: "#fecaca", backgroundColor: "#fef2f2" }}>
            <CardContent>
              <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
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
                  <AlertTriangle size={22} />
                </Box>
                <Chip label="CRITICAL" color="error" size="small" />
              </Stack>
              <Typography variant="h3" fontWeight={700} mb={0.5}>
                100%
              </Typography>
              <Typography fontWeight={600}>SLA Breach Threshold</Typography>
              <Typography variant="body2" color="text.secondary">
                Automatic escalation when SLA expires
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card variant="outlined" sx={{ borderRadius: 2, backgroundColor: "#fff7ed" }}>
            <CardContent>
              <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
                <Box
                  sx={{
                    width: 48,
                    height: 48,
                    borderRadius: 2,
                    backgroundColor: "#ffedd5",
                    color: "#f97316",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Zap size={22} />
                </Box>
              </Stack>
              <Typography variant="h3" fontWeight={700} mb={0.5}>
                3
              </Typography>
              <Typography fontWeight={600}>Active Escalations</Typography>
              <Typography variant="body2" color="text.secondary">
                Tickets currently being escalated
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card variant="outlined" sx={{ borderRadius: 2, backgroundColor: "#eff6ff" }}>
            <CardContent>
              <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
                <Box
                  sx={{
                    width: 48,
                    height: 48,
                    borderRadius: 2,
                    backgroundColor: "#dbeafe",
                    color: "#2563eb",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <BarChart3 size={22} />
                </Box>
              </Stack>
              <Typography variant="h3" fontWeight={700} mb={0.5}>
                4.2m
              </Typography>
              <Typography fontWeight={600}>Avg Response Time</Typography>
              <Typography variant="body2" color="text.secondary">
                Average time to escalation
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Grid container spacing={3} mb={3}>
        <Grid item xs={12} md={6}>
          <Card variant="outlined" sx={{ borderRadius: 2, p: 3 }}>
            <Stack direction="row" spacing={2} alignItems="center" mb={3}>
              <Box
                sx={{
                  width: 48,
                  height: 48,
                  borderRadius: 2,
                  backgroundColor: "#fee2e2",
                  color: "#dc2626",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <AlertTriangle size={22} />
              </Box>
              <Box>
                <Typography variant="h6" fontWeight={700}>
                  Trigger Conditions
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Configure escalation criteria
                </Typography>
              </Box>
            </Stack>

            <Stack spacing={2}>
              {triggerConditions.map((condition) => (
                <Box
                  key={condition.label}
                  sx={{
                    p: 2,
                    borderRadius: 2,
                    border: "1px solid",
                    borderColor: condition.enabled ? "#fecaca" : "#e5e7eb",
                    backgroundColor: condition.enabled ? "#fef2f2" : "#f8fafc",
                  }}
                >
                  <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
                    <Box flex={1}>
                      <Stack direction="row" spacing={1} alignItems="center" mb={1}>
                        <Typography fontWeight={700}>{condition.label}</Typography>
                        {condition.badge && <Chip label={condition.badge} color={condition.badgeColor} size="small" />}
                      </Stack>
                      <Typography variant="body2" color="text.secondary" mb={1}>
                        {condition.desc}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {condition.details}
                      </Typography>
                    </Box>
                    <FormControlLabel
                      control={<Switch defaultChecked={condition.enabled} />}
                      label=""
                      sx={{ ml: 1 }}
                    />
                  </Stack>
                </Box>
              ))}
            </Stack>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card variant="outlined" sx={{ borderRadius: 2, p: 3 }}>
            <Stack direction="row" spacing={2} alignItems="center" mb={3}>
              <Box
                sx={{
                  width: 48,
                  height: 48,
                  borderRadius: 2,
                  backgroundColor: "#ede9fe",
                  color: "#7c3aed",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Wrench size={22} />
              </Box>
              <Box>
                <Typography variant="h6" fontWeight={700}>
                  Escalation Flow
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Define escalation hierarchy
                </Typography>
              </Box>
            </Stack>

            <Stack spacing={2}>
              {escalationFlow.map((level, index) => (
                <Box key={level.role}>
                  <Box sx={{ backgroundColor: level.color, borderRadius: 2, p: 2 }}>
                    <Stack direction="row" spacing={2} alignItems="center">
                      <Box
                        sx={{
                          width: 40,
                          height: 40,
                          borderRadius: "50%",
                          backgroundColor: "#fff",
                          color: level.iconColor,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontWeight: 700,
                        }}
                      >
                        {level.level}
                      </Box>
                      <Box flex={1}>
                        <Stack direction="row" spacing={1} alignItems="center" mb={0.5}>
                          <Typography fontWeight={700}>{level.role}</Typography>
                          <Typography variant="body2" color="text.secondary">({level.sla})</Typography>
                        </Stack>
                        <Stack direction="row" spacing={1} alignItems="center">
                          <User size={16} />
                          <Typography variant="body2">{level.name}</Typography>
                          <Chip label={level.status} color={level.statusColor} size="small" />
                        </Stack>
                      </Box>
                    </Stack>
                    <Stack direction="row" spacing={1} alignItems="center" mt={2} color="text.secondary">
                      <Clock size={14} />
                      <Typography variant="body2">{level.time}</Typography>
                    </Stack>
                  </Box>
                  {index < escalationFlow.length - 1 && (
                    <Stack alignItems="center" my={1}>
                      <ArrowDown size={16} color="#9ca3af" />
                    </Stack>
                  )}
                </Box>
              ))}
            </Stack>

            <Button variant="contained" color="secondary" fullWidth sx={{ mt: 2 }} startIcon={<Wrench size={16} />}>
              Modify Escalation Chain
            </Button>
          </Card>
        </Grid>
      </Grid>

      <Grid container spacing={3}>
        <Grid item xs={12} md={4}>
          <Card variant="outlined" sx={{ borderRadius: 2, p: 3 }}>
            <Stack direction="row" spacing={2} alignItems="center" mb={3}>
              <Box
                sx={{
                  width: 40,
                  height: 40,
                  borderRadius: 2,
                  backgroundColor: "#fee2e2",
                  color: "#dc2626",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Flame size={20} />
              </Box>
              <Box>
                <Typography fontWeight={700}>Active Escalations</Typography>
                <Typography variant="caption" color="text.secondary">Currently escalated tickets</Typography>
              </Box>
            </Stack>
            <Stack spacing={2}>
              {activeEscalations.map((escalation) => (
                <Box key={escalation.id} sx={{ border: "1px solid #e5e7eb", borderRadius: 2, p: 2 }}>
                  <Stack direction="row" spacing={2} alignItems="center" mb={1}>
                    <Box
                      sx={{
                        width: 32,
                        height: 32,
                        borderRadius: "50%",
                        backgroundColor: escalation.color,
                        color: "#fff",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: 12,
                        fontWeight: 700,
                      }}
                    >
                      {escalation.level.split(" ")[1]}
                    </Box>
                    <Box flex={1}>
                      <Typography variant="body2" fontWeight={600}>{escalation.id}</Typography>
                      <Typography variant="caption" color="text.secondary">{escalation.level}</Typography>
                    </Box>
                    <Chip label={escalation.level} size="small" />
                  </Stack>
                  <Typography variant="caption" color="text.secondary" display="block" mb={1}>
                    {escalation.progress}
                  </Typography>
                  <Typography variant="caption" color="text.secondary" display="block" mb={1}>
                    {escalation.timeLeft}
                  </Typography>
                  <Box sx={{ width: "100%", height: 6, backgroundColor: "#e5e7eb", borderRadius: 999 }}>
                    <Box sx={{ width: `${escalation.progressBar}%`, height: "100%", backgroundColor: escalation.color, borderRadius: 999 }} />
                  </Box>
                </Box>
              ))}
            </Stack>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card variant="outlined" sx={{ borderRadius: 2, p: 3 }}>
            <Stack direction="row" spacing={2} alignItems="center" mb={3}>
              <Box
                sx={{
                  width: 40,
                  height: 40,
                  borderRadius: 2,
                  backgroundColor: "#ede9fe",
                  color: "#7c3aed",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <BarChart3 size={20} />
              </Box>
              <Box>
                <Typography fontWeight={700}>Escalation Statistics</Typography>
                <Typography variant="caption" color="text.secondary">Last 30 days</Typography>
              </Box>
            </Stack>
            <Stack spacing={2}>
              <Box>
                <Stack direction="row" justifyContent="space-between" mb={0.5}>
                  <Typography variant="body2" fontWeight={600}>Total Escalations</Typography>
                  <Typography variant="body2" fontWeight={700}>127</Typography>
                </Stack>
                <Typography variant="caption" color="#16a34a" display="block" mb={1}>
                  ? 12% from last month
                </Typography>
                <Box sx={{ width: "100%", height: 8, backgroundColor: "#dbeafe", borderRadius: 999 }}>
                  <Box sx={{ width: "85%", height: "100%", backgroundColor: "#3b82f6", borderRadius: 999 }} />
                </Box>
              </Box>

              <Grid container spacing={2}>
                <Grid item xs={6}>
                  <Box sx={{ backgroundColor: "#ecfdf3", borderRadius: 2, p: 2 }}>
                    <Typography variant="h4" fontWeight={700}>89%</Typography>
                    <Typography variant="caption" color="text.secondary">Resolved</Typography>
                  </Box>
                </Grid>
                <Grid item xs={6}>
                  <Box sx={{ backgroundColor: "#fef2f2", borderRadius: 2, p: 2 }}>
                    <Typography variant="h4" fontWeight={700}>11%</Typography>
                    <Typography variant="caption" color="text.secondary">Pending</Typography>
                  </Box>
                </Grid>
              </Grid>

              {[
                { label: "Auto Escalations", value: 66, color: "#3b82f6" },
                { label: "Manual Escalations", value: 24, color: "#f97316" },
                { label: "Customer Requests", value: 10, color: "#8b5cf6" },
              ].map((item) => (
                <Box key={item.label}>
                  <Stack direction="row" justifyContent="space-between" mb={0.5}>
                    <Typography variant="caption" color="text.secondary">{item.label}</Typography>
                    <Typography variant="caption" fontWeight={700}>{item.value}%</Typography>
                  </Stack>
                  <Box sx={{ width: "100%", height: 6, backgroundColor: "#e5e7eb", borderRadius: 999 }}>
                    <Box sx={{ width: `${item.value}%`, height: "100%", backgroundColor: item.color, borderRadius: 999 }} />
                  </Box>
                </Box>
              ))}
            </Stack>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card variant="outlined" sx={{ borderRadius: 2, p: 3 }}>
            <Stack direction="row" spacing={2} alignItems="center" mb={3}>
              <Box
                sx={{
                  width: 40,
                  height: 40,
                  borderRadius: 2,
                  backgroundColor: "#dcfce7",
                  color: "#16a34a",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Activity size={20} />
              </Box>
              <Box>
                <Typography fontWeight={700}>Recent Escalation Activity</Typography>
                <Typography variant="caption" color="text.secondary">Latest trigger events</Typography>
              </Box>
            </Stack>
            <Stack spacing={2}>
              {recentActivity.map((activity, index) => {
                const Icon = activity.icon;
                const bg = index === 0 ? "#fef2f2" : index === 1 ? "#fffbeb" : "#f8fafc";
                return (
                  <Box key={activity.title} sx={{ backgroundColor: bg, borderRadius: 2, p: 2, border: "1px solid #e5e7eb" }}>
                    <Stack direction="row" spacing={1.5} alignItems="flex-start">
                      <Icon size={18} />
                      <Box>
                        <Typography variant="body2" fontWeight={600}>{activity.title}</Typography>
                        <Typography variant="caption" color="text.secondary" display="block">{activity.desc}</Typography>
                        <Typography variant="caption" color="text.secondary" display="block" mt={0.5}>{activity.time}</Typography>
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
