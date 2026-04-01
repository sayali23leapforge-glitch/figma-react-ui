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
import { Activity, ArrowRight, Filter, TrendingUp } from "lucide-react";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";

export function SystemEvents() {
  const stats = [
    { label: "Events Today", value: "1,247", change: "+6.8k from yesterday", color: "#8b5cf6" },
    { label: "Processing", value: "43", change: "in queue", color: "#3b82f6" },
    { label: "Completed", value: "1,189", change: "+4.3k success rate", color: "#22c55e" },
    { label: "Failed", value: "15", change: "requires attention", color: "#ef4444" },
  ];

  const flowSteps = [
    {
      phase: 1,
      title: "Event Captured",
      subtitle: "Incoming event logged",
      color: "#8b5cf6",
      items: ["Timestamp recorded", "Event type identified", "Metadata extracted", "Priority assigned"],
      percentage: 25,
    },
    {
      phase: 2,
      title: "Rules Evaluated",
      subtitle: "Business logic applied",
      color: "#3b82f6",
      items: ["Automated rules checked", "Conditions validated", "Workflow triggered", "Actions queued"],
      percentage: 68,
    },
    {
      phase: 3,
      title: "Actions Executed",
      subtitle: "Automations running",
      color: "#22c55e",
      items: ["Notifications sent", "Tickets updated", "Webhooks triggered", "Logs stored"],
      percentage: 92,
    },
    {
      phase: 4,
      title: "Resolution",
      subtitle: "Events completed",
      color: "#f97316",
      items: ["Confirm outcomes", "Notify stakeholders", "Close workflow", "Archive data"],
      percentage: 100,
    },
  ];

  const eventTypes = [
    { name: "Ticket Updates", value: 35, color: "#8b5cf6" },
    { name: "Automations", value: 25, color: "#3b82f6" },
    { name: "Notifications", value: 20, color: "#22c55e" },
    { name: "Integrations", value: 20, color: "#f97316" },
  ];

  const recentEvents = [
    {
      id: "EVT-4021",
      title: "High priority ticket escalated",
      category: "Automation",
      status: "Success",
      time: "2m ago",
    },
    {
      id: "EVT-4020",
      title: "Security alert forwarded to admin",
      category: "Notification",
      status: "Success",
      time: "8m ago",
    },
    {
      id: "EVT-4019",
      title: "Billing webhook failed",
      category: "Integration",
      status: "Failed",
      time: "20m ago",
    },
    {
      id: "EVT-4018",
      title: "Ticket auto-tagged as urgent",
      category: "Automation",
      status: "Success",
      time: "38m ago",
    },
  ];

  return (
    <Box sx={{ p: 3 }}>
      <Stack direction={{ xs: "column", md: "row" }} spacing={2} justifyContent="space-between" alignItems={{ xs: "flex-start", md: "center" }} mb={3}>
        <Box>
          <Typography variant="h5" fontWeight={700}>System Events</Typography>
          <Typography variant="body2" color="text.secondary">Monitor event flow and automation health</Typography>
        </Box>
        <Stack direction="row" spacing={2}>
          <Select size="small" defaultValue="Last 24 hours">
            <MenuItem value="Last 24 hours">Last 24 hours</MenuItem>
            <MenuItem value="Last 7 days">Last 7 days</MenuItem>
            <MenuItem value="Last 30 days">Last 30 days</MenuItem>
          </Select>
          <Button variant="outlined" startIcon={<Filter size={16} />}>Filters</Button>
        </Stack>
      </Stack>

      <Grid container spacing={3} mb={3}>
        {stats.map((stat) => (
          <Grid item xs={12} md={6} lg={3} key={stat.label}>
            <Card variant="outlined" sx={{ borderRadius: 2 }}>
              <CardContent>
                <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
                  <Typography variant="body2" color="text.secondary">{stat.label}</Typography>
                  <Chip label={stat.change} size="small" color={stat.label === "Failed" ? "error" : "success"} />
                </Stack>
                <Typography variant="h4" fontWeight={700}>{stat.value}</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Grid container spacing={3} mb={3}>
        <Grid item xs={12} lg={8}>
          <Card variant="outlined" sx={{ borderRadius: 2, p: 3 }}>
            <Typography fontWeight={700} mb={2}>Event Flow</Typography>
            <Stack spacing={3}>
              {flowSteps.map((step) => (
                <Box key={step.title}>
                  <Stack direction="row" justifyContent="space-between" alignItems="center" mb={1}>
                    <Stack direction="row" spacing={2} alignItems="center">
                      <Box sx={{ width: 36, height: 36, borderRadius: 2, backgroundColor: step.color, display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <Typography fontWeight={700} color="#fff">{step.phase}</Typography>
                      </Box>
                      <Box>
                        <Typography fontWeight={700}>{step.title}</Typography>
                        <Typography variant="body2" color="text.secondary">{step.subtitle}</Typography>
                      </Box>
                    </Stack>
                    <Typography variant="body2" fontWeight={700} color={step.color}>{step.percentage}%</Typography>
                  </Stack>
                  <Grid container spacing={1}>
                    {step.items.map((item) => (
                      <Grid item xs={12} md={6} key={item}>
                        <Stack direction="row" spacing={1} alignItems="center">
                          <Activity size={14} color={step.color} />
                          <Typography variant="body2" color="text.secondary">{item}</Typography>
                        </Stack>
                      </Grid>
                    ))}
                  </Grid>
                  <Divider sx={{ mt: 2 }} />
                </Box>
              ))}
            </Stack>
          </Card>
        </Grid>

        <Grid item xs={12} lg={4}>
          <Card variant="outlined" sx={{ borderRadius: 2, p: 3 }}>
            <Typography fontWeight={700} mb={2}>Event Types</Typography>
            <Box sx={{ height: 200 }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={eventTypes} dataKey="value" nameKey="name" outerRadius={80}>
                    {eventTypes.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </Box>
            <Stack spacing={1} mt={2}>
              {eventTypes.map((type) => (
                <Stack key={type.name} direction="row" justifyContent="space-between" alignItems="center">
                  <Stack direction="row" spacing={1} alignItems="center">
                    <Box sx={{ width: 10, height: 10, borderRadius: "50%", backgroundColor: type.color }} />
                    <Typography variant="body2" color="text.secondary">{type.name}</Typography>
                  </Stack>
                  <Typography variant="body2" fontWeight={700}>{type.value}%</Typography>
                </Stack>
              ))}
            </Stack>
          </Card>
        </Grid>
      </Grid>

      <Card variant="outlined" sx={{ borderRadius: 2, p: 3 }}>
        <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
          <Typography fontWeight={700}>Recent Events</Typography>
          <Button variant="outlined" size="small" endIcon={<ArrowRight size={16} />}>View all</Button>
        </Stack>
        <Stack spacing={2}>
          {recentEvents.map((event) => (
            <Stack key={event.id} direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ xs: "flex-start", md: "center" }} justifyContent="space-between">
              <Stack direction="row" spacing={2} alignItems="center">
                <Box sx={{ width: 36, height: 36, borderRadius: 2, backgroundColor: "#f8fafc", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <TrendingUp size={18} />
                </Box>
                <Box>
                  <Typography fontWeight={600}>{event.title}</Typography>
                  <Typography variant="body2" color="text.secondary">{event.category} • {event.id}</Typography>
                </Box>
              </Stack>
              <Stack direction="row" spacing={2} alignItems="center">
                <Chip label={event.status} size="small" color={event.status === "Failed" ? "error" : "success"} />
                <Typography variant="caption" color="text.secondary">{event.time}</Typography>
              </Stack>
            </Stack>
          ))}
        </Stack>
      </Card>
    </Box>
  );
}
