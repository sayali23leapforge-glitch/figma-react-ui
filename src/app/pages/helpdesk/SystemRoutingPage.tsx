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
} from "@mui/material";
import { AlertTriangle, CreditCard, Star, Lock, Ticket, Search, Bot, User, ArrowRight, BarChart3, History, Download, Settings, CheckCircle, Users, Plus, Pause } from "lucide-react";

export function SystemRoutingPage() {
  const routingRules = [
    { icon: AlertTriangle, title: "High Priority Technical Issues", desc: "Route urgent technical tickets to senior agents", conditions: "Priority: High • Category: Technical", routeTo: "Senior Tech Team", successRate: "96%", status: "Active" },
    { icon: CreditCard, title: "Billing Inquiries", desc: "Direct billing questions to finance team", conditions: "Category: Billing", routeTo: "Finance Team", successRate: "98%", status: "Active" },
    { icon: Star, title: "Premium Customer Support", desc: "Priority routing for premium customers", conditions: "Customer Tier: Premium", routeTo: "Premium Support", successRate: "92%", status: "Testing" },
    { icon: Lock, title: "Account Security Issues", desc: "Security-related tickets to security team", conditions: "Keywords: Security, Account", routeTo: "Security Team", successRate: "89%", status: "Inactive" },
  ];

  const flowSteps = [
    { icon: Ticket, title: "Ticket Created", desc: "New ticket enters the system", color: "#3b82f6" },
    { icon: Search, title: "Rule Evaluation", desc: "System checks against routing rules", color: "#8b5cf6" },
    { icon: Bot, title: "Auto Assignment", desc: "Ticket routed to appropriate agent/team", color: "#f97316" },
    { icon: User, title: "Agent Notification", desc: "Assigned agent receives notification", color: "#22c55e" },
  ];

  const teamDist = [
    { team: "Technical Support", percentage: 42, color: "#3b82f6" },
    { team: "General Support", percentage: 28, color: "#22c55e" },
    { team: "Billing Team", percentage: 18, color: "#8b5cf6" },
    { team: "Premium Support", percentage: 12, color: "#f97316" },
  ];

  const recentActivity = [
    { icon: CheckCircle, label: "Rule activated", time: "2 minutes ago" },
    { icon: Plus, label: "New rule created", time: "14 minutes ago" },
    { icon: History, label: "Rule modified", time: "1 hour ago" },
    { icon: Pause, label: "Rule deactivated", time: "3 hours ago" },
  ];

  const statusChip = (status: string) => {
    if (status === "Active") return { label: status, color: "success" as const };
    if (status === "Testing") return { label: status, color: "warning" as const };
    return { label: status, color: "default" as const };
  };

  return (
    <Box sx={{ p: 3 }}>
      <Stack direction={{ xs: "column", md: "row" }} spacing={2} justifyContent="space-between" alignItems={{ xs: "flex-start", md: "center" }} mb={3}>
        <Box>
          <Typography variant="h5" fontWeight={700}>System Routing</Typography>
          <Stack direction="row" spacing={1} mt={1}>
            <Typography variant="body2" color="primary">Home</Typography>
            <Typography variant="body2" color="text.secondary">/</Typography>
            <Typography variant="body2" color="primary">Support Tools</Typography>
            <Typography variant="body2" color="text.secondary">/</Typography>
            <Typography variant="body2" color="text.primary">System Routing</Typography>
          </Stack>
        </Box>
        <Stack direction="row" spacing={2}>
          <Button variant="outlined" startIcon={<Download size={16} />}>Export Rules</Button>
          <Button variant="contained">Add Rule</Button>
        </Stack>
      </Stack>

      <Grid container spacing={3} mb={3}>
        {[
          { label: "Active Rules", value: "47", icon: Settings, change: "+12%", color: "#3b82f6" },
          { label: "Success Rate", value: "94%", icon: CheckCircle, change: "+8%", color: "#22c55e" },
          { label: "Avg Response", value: "2.3s", icon: BarChart3, change: "-3%", color: "#f97316" },
          { label: "Routed Today", value: "1,247", icon: Users, change: "+15%", color: "#8b5cf6" },
        ].map((stat) => {
          const Icon = stat.icon;
          return (
            <Grid item xs={12} md={6} lg={3} key={stat.label}>
              <Card variant="outlined" sx={{ borderRadius: 2 }}>
                <CardContent>
                  <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
                    <Box sx={{ width: 48, height: 48, borderRadius: 2, backgroundColor: "#f8fafc", display: "flex", alignItems: "center", justifyContent: "center", color: stat.color }}>
                      <Icon size={22} />
                    </Box>
                    <Chip label={stat.change} size="small" color={stat.change.startsWith("-") ? "error" : "success"} />
                  </Stack>
                  <Typography variant="h4" fontWeight={700}>{stat.value}</Typography>
                  <Typography variant="body2" color="text.secondary">{stat.label}</Typography>
                </CardContent>
              </Card>
            </Grid>
          );
        })}
      </Grid>

      <Grid container spacing={3} mb={3}>
        <Grid item xs={12} lg={8}>
          <Card variant="outlined" sx={{ borderRadius: 2 }}>
            <Stack direction="row" justifyContent="space-between" alignItems="center" p={3} borderBottom="1px solid" borderColor="divider">
              <Typography fontWeight={700}>Routing Rules</Typography>
              <Stack direction="row" spacing={1}>
                <Select size="small" defaultValue="All Rules">
                  <MenuItem value="All Rules">All Rules</MenuItem>
                  <MenuItem value="Active">Active</MenuItem>
                  <MenuItem value="Inactive">Inactive</MenuItem>
                </Select>
                <Button variant="contained" size="small">New Rule</Button>
              </Stack>
            </Stack>
            <Stack divider={<Divider />}>
              {routingRules.map((rule) => {
                const Icon = rule.icon;
                const status = statusChip(rule.status);
                return (
                  <Box key={rule.title} sx={{ p: 3 }}>
                    <Stack direction="row" spacing={2} alignItems="flex-start">
                      <Box sx={{ width: 48, height: 48, borderRadius: 2, backgroundColor: "#f8fafc", display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <Icon size={22} />
                      </Box>
                      <Box flex={1}>
                        <Stack direction="row" justifyContent="space-between" alignItems="flex-start" mb={1}>
                          <Typography fontWeight={700}>{rule.title}</Typography>
                          <Stack direction="row" spacing={1} alignItems="center">
                            <Chip label={status.label} color={status.color} size="small" />
                            <Button variant="text" size="small">···</Button>
                          </Stack>
                        </Stack>
                        <Typography variant="body2" color="text.secondary" mb={2}>{rule.desc}</Typography>
                        <Grid container spacing={2}>
                          {[
                            { label: "Conditions", value: rule.conditions },
                            { label: "Route To", value: rule.routeTo },
                            { label: "Success Rate", value: rule.successRate },
                          ].map((item) => (
                            <Grid item xs={12} md={4} key={item.label}>
                              <Typography variant="caption" color="text.secondary">{item.label}:</Typography>
                              <Typography variant="body2" fontWeight={600}>{item.value}</Typography>
                            </Grid>
                          ))}
                        </Grid>
                      </Box>
                    </Stack>
                  </Box>
                );
              })}
            </Stack>
          </Card>
        </Grid>

        <Grid item xs={12} lg={4}>
          <Stack spacing={3}>
            <Card variant="outlined" sx={{ borderRadius: 2, p: 3 }}>
              <Typography fontWeight={700} mb={2}>Performance Metrics</Typography>
              <Stack spacing={2}>
                {[
                  { label: "Routing Accuracy", value: 94, color: "#22c55e" },
                  { label: "Response Time", value: 85, color: "#3b82f6" },
                  { label: "Agent Satisfaction", value: 87, color: "#8b5cf6" },
                  { label: "Rule Coverage", value: 91, color: "#f97316" },
                ].map((metric) => (
                  <Box key={metric.label}>
                    <Stack direction="row" justifyContent="space-between" mb={1}>
                      <Typography variant="body2" color="text.secondary">{metric.label}</Typography>
                      <Typography variant="body2" fontWeight={700}>{metric.value}%</Typography>
                    </Stack>
                    <Box sx={{ width: "100%", height: 8, backgroundColor: "#e5e7eb", borderRadius: 999 }}>
                      <Box sx={{ width: `${metric.value}%`, height: "100%", borderRadius: 999, backgroundColor: metric.color }} />
                    </Box>
                  </Box>
                ))}
              </Stack>
            </Card>

            <Card variant="outlined" sx={{ borderRadius: 2, p: 3 }}>
              <Typography fontWeight={700} mb={2}>Team Distribution</Typography>
              <Stack spacing={2}>
                {teamDist.map((team) => (
                  <Box key={team.team}>
                    <Stack direction="row" justifyContent="space-between" mb={0.5}>
                      <Stack direction="row" spacing={1} alignItems="center">
                        <Box sx={{ width: 10, height: 10, borderRadius: "50%", backgroundColor: team.color }} />
                        <Typography variant="body2" color="text.secondary">{team.team}</Typography>
                      </Stack>
                      <Typography variant="body2" fontWeight={700}>{team.percentage}%</Typography>
                    </Stack>
                    <Box sx={{ width: "100%", height: 6, backgroundColor: "#e5e7eb", borderRadius: 999 }}>
                      <Box sx={{ width: `${team.percentage}%`, height: "100%", borderRadius: 999, backgroundColor: team.color }} />
                    </Box>
                  </Box>
                ))}
              </Stack>
            </Card>

            <Card variant="outlined" sx={{ borderRadius: 2, p: 3 }}>
              <Typography fontWeight={700} mb={2}>Quick Actions</Typography>
              <Stack spacing={2}>
                <Button variant="contained">Create New Rule</Button>
                <Button variant="outlined" startIcon={<Download size={16} />}>Export Configuration</Button>
                <Button variant="outlined">View Analytics</Button>
                <Button variant="outlined">Routing History</Button>
              </Stack>
            </Card>

            <Card variant="outlined" sx={{ borderRadius: 2, p: 3 }}>
              <Typography fontWeight={700} mb={2}>Recent Activity</Typography>
              <Stack spacing={2}>
                {recentActivity.map((activity, index) => {
                  const Icon = activity.icon;
                  return (
                    <Stack key={index} direction="row" spacing={1.5} alignItems="flex-start">
                      <Icon size={16} />
                      <Box>
                        <Typography variant="body2">{activity.label}</Typography>
                        <Typography variant="caption" color="text.secondary">{activity.time}</Typography>
                      </Box>
                    </Stack>
                  );
                })}
              </Stack>
            </Card>
          </Stack>
        </Grid>
      </Grid>

      <Card variant="outlined" sx={{ borderRadius: 2, p: 3 }}>
        <Typography fontWeight={700} mb={3}>Routing Flow Diagram</Typography>
        <Grid container spacing={2}>
          {flowSteps.map((step, index) => {
            const Icon = step.icon;
            return (
              <Grid item xs={12} md={3} key={step.title}>
                <Box sx={{ p: 2, borderRadius: 2, backgroundColor: step.color, color: "#fff", textAlign: "center" }}>
                  <Icon size={28} />
                  <Typography fontWeight={700} mt={1}>{step.title}</Typography>
                  <Typography variant="caption" color="rgba(255,255,255,0.8)">{step.desc}</Typography>
                </Box>
                {index < flowSteps.length - 1 && (
                  <Stack alignItems="center" my={2}>
                    <ArrowRight size={20} color="#9ca3af" />
                  </Stack>
                )}
              </Grid>
            );
          })}
        </Grid>
      </Card>
    </Box>
  );
}
