import { Box, Stack, Typography, Card, Button, Chip, TextField, MenuItem, Avatar, LinearProgress, Switch } from "@mui/material";
import { Users, UserX, List, Clock, RefreshCw, CheckCircle, TrendingUp, Settings } from "lucide-react";

export function AgentAssignment() {
  const stats = [
    { label: "Available Agents", value: "34", change: "+8", icon: Users, color: "success.main" },
    { label: "Busy Agents", value: "18", change: "+5", icon: UserX, color: "error.main" },
    { label: "Assigned Today", value: "142", change: "+23", icon: List, color: "primary.main" },
    { label: "Avg Assignment Time", value: "1.8m", change: "-12%", icon: Clock, color: "secondary.main" },
  ];

  const pendingTickets = [
    {
      id: "TKT-8923",
      priority: "Critical",
      waitTime: "5m wait",
      title: "Server outage affecting multiple customers",
      customer: "John Smith",
      queue: "Critical Issues",
      tone: "error",
    },
    {
      id: "TKT-8922",
      priority: "Medium",
      waitTime: "3m wait",
      title: "Email configuration not working properly",
      customer: "Sarah Wilson",
      queue: "Technical Support",
      tone: "primary",
    },
    {
      id: "TKT-8921",
      priority: "Low",
      waitTime: "7m wait",
      title: "Question about billing cycle",
      customer: "Mike Brown",
      queue: "Billing Support",
      tone: "success",
    },
    {
      id: "TKT-8920",
      priority: "Low",
      waitTime: "12m wait",
      title: "General inquiry about features",
      customer: "Lisa Garcia",
      queue: "General Support",
      tone: "secondary",
    },
  ];

  const agentWorkload = [
    {
      name: "Alex Morgan",
      avatar: "https://i.pravatar.cc/150?img=3",
      role: "Technical Support",
      status: "available",
      workload: 30,
      tickets: 3,
      maxTickets: 10,
    },
    {
      name: "Mike Johnson",
      avatar: "https://i.pravatar.cc/150?img=7",
      role: "Critical Issues",
      status: "busy",
      workload: 80,
      tickets: 8,
      maxTickets: 10,
    },
    {
      name: "Sarah Chen",
      avatar: "https://i.pravatar.cc/150?img=5",
      role: "Billing Support",
      status: "available",
      workload: 40,
      tickets: 4,
      maxTickets: 10,
    },
    {
      name: "Emma Davis",
      avatar: "https://i.pravatar.cc/150?img=9",
      role: "General Support",
      status: "available",
      workload: 20,
      tickets: 2,
      maxTickets: 10,
    },
    {
      name: "David Lee",
      avatar: "https://i.pravatar.cc/150?img=13",
      role: "Technical Support",
      status: "at capacity",
      workload: 100,
      tickets: 10,
      maxTickets: 10,
    },
    {
      name: "James Wilson",
      avatar: "https://i.pravatar.cc/150?img=14",
      role: "General Support",
      status: "available",
      workload: 50,
      tickets: 5,
      maxTickets: 10,
    },
  ];

  const recentAssignments = [
    { ticketId: "TKT-8919", agent: "Alex Morgan", time: "2 minutes ago", method: "Auto-assigned based on skills" },
    { ticketId: "TKT-8918", agent: "Mike Johnson", time: "5 minutes ago", method: "Manual assignment by supervisor" },
    { ticketId: "TKT-8917", agent: "Sarah Chen", time: "8 minutes ago", method: "Auto-assigned based on workload" },
  ];

  const queueStats = [
    { name: "Critical Issues", count: 12, trend: "up" },
    { name: "Technical Support", count: 28, trend: "stable" },
    { name: "Billing Support", count: 15, trend: "down" },
    { name: "General Support", count: 21, trend: "stable" },
  ];

  return (
    <Box sx={{ p: { xs: 3, md: 6 }, bgcolor: "#f5f7fb", minHeight: "100vh" }}>
      <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ xs: "flex-start", md: "center" }} justifyContent="space-between" sx={{ mb: 4 }}>
        <Box>
          <Typography variant="h4" fontWeight={800} color="text.primary">
            Agent Assignment
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Home / Support Tools / Agent Assignment
          </Typography>
        </Box>
        <Stack direction="row" spacing={2}>
          <Button variant="outlined" startIcon={<RefreshCw size={16} />}>
            Refresh
          </Button>
          <Button variant="contained" startIcon={<Users size={16} />}>
            Assign Agent
          </Button>
        </Stack>
      </Stack>

      <Stack direction={{ xs: "column", md: "row" }} spacing={3} sx={{ mb: 4 }}>
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.label} sx={{ p: 3, flex: 1 }}>
              <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
                <Box
                  sx={{
                    width: 44,
                    height: 44,
                    borderRadius: 2,
                    bgcolor: "grey.100",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: stat.color,
                  }}
                >
                  <Icon size={20} />
                </Box>
                <Typography variant="caption" color="success.main">
                  {stat.change}
                </Typography>
              </Stack>
              <Typography variant="h5" fontWeight={700} color="text.primary">
                {stat.value}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                {stat.label}
              </Typography>
            </Card>
          );
        })}
      </Stack>

      <Stack direction={{ xs: "column", lg: "row" }} spacing={3}>
        <Card sx={{ flex: 2 }}>
          <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ xs: "flex-start", md: "center" }} justifyContent="space-between" sx={{ px: 3, py: 2.5, borderBottom: "1px solid", borderColor: "divider" }}>
            <Typography variant="h6" fontWeight={700} color="text.primary">
              Pending Assignments
            </Typography>
            <Stack direction="row" spacing={2}>
              <TextField select size="small" defaultValue="all">
                <MenuItem value="all">All Queues</MenuItem>
                <MenuItem value="critical">Critical Issues</MenuItem>
                <MenuItem value="technical">Technical Support</MenuItem>
              </TextField>
              <TextField select size="small" defaultValue="wait">
                <MenuItem value="wait">Sort by Wait Time</MenuItem>
                <MenuItem value="priority">Sort by Priority</MenuItem>
              </TextField>
            </Stack>
          </Stack>

          {pendingTickets.map((ticket) => (
            <Box key={ticket.id} sx={{ px: 3, py: 2.5, borderBottom: "1px solid", borderColor: "divider" }}>
              <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ xs: "flex-start", md: "center" }} justifyContent="space-between">
                <Box sx={{ flex: 1 }}>
                  <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1 }}>
                    <Typography variant="subtitle2" fontWeight={700} color="text.primary">
                      {ticket.id}
                    </Typography>
                    <Chip label={ticket.priority} size="small" color={ticket.tone as any} />
                    <Typography variant="caption" color="text.secondary">
                      {ticket.waitTime}
                    </Typography>
                  </Stack>
                  <Typography variant="subtitle2" fontWeight={600} color="text.primary" sx={{ mb: 0.5 }}>
                    {ticket.title}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Customer: {ticket.customer} | Queue: {ticket.queue}
                  </Typography>
                </Box>
                <Stack direction="row" spacing={2} alignItems="center">
                  <TextField select size="small" defaultValue="select" sx={{ minWidth: 180 }}>
                    <MenuItem value="select">Select Agent</MenuItem>
                    <MenuItem value="alex">Alex Morgan (Available)</MenuItem>
                    <MenuItem value="sarah">Sarah Chen (Available)</MenuItem>
                  </TextField>
                  <Button variant="contained" size="small">
                    Assign
                  </Button>
                </Stack>
              </Stack>
            </Box>
          ))}
        </Card>

        <Card sx={{ flex: 1, maxHeight: 640, overflow: "auto" }}>
          <Box sx={{ px: 3, py: 2.5, borderBottom: "1px solid", borderColor: "divider" }}>
            <Typography variant="h6" fontWeight={700} color="text.primary">
              Agent Workload
            </Typography>
          </Box>
          <Box sx={{ p: 3 }}>
            <Stack spacing={2}>
              {agentWorkload.map((agent) => (
                <Card key={agent.name} variant="outlined" sx={{ p: 2 }}>
                  <Stack direction="row" spacing={2} alignItems="center" justifyContent="space-between" sx={{ mb: 1 }}>
                    <Stack direction="row" spacing={2} alignItems="center">
                      <Avatar src={agent.avatar} />
                      <Box>
                        <Typography variant="subtitle2" fontWeight={600} color="text.primary">
                          {agent.name}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {agent.role}
                        </Typography>
                      </Box>
                    </Stack>
                    <Chip
                      label={agent.status === "available" ? "Available" : agent.status === "at capacity" ? "At Capacity" : "Busy"}
                      size="small"
                      color={agent.status === "available" ? "success" : agent.status === "at capacity" ? "error" : "warning"}
                    />
                  </Stack>
                  <Stack direction="row" justifyContent="space-between">
                    <Typography variant="caption" color="text.secondary">
                      Workload
                    </Typography>
                    <Typography variant="caption" color="text.primary">
                      {agent.tickets}/{agent.maxTickets}
                    </Typography>
                  </Stack>
                  <LinearProgress variant="determinate" value={agent.workload} sx={{ mt: 1 }} />
                </Card>
              ))}
              <Button variant="outlined">View All Agents</Button>
            </Stack>
          </Box>
        </Card>
      </Stack>

      <Stack direction={{ xs: "column", lg: "row" }} spacing={3} sx={{ mt: 3 }}>
        <Card sx={{ flex: 2 }}>
          <Box sx={{ px: 3, py: 2.5, borderBottom: "1px solid", borderColor: "divider" }}>
            <Typography variant="h6" fontWeight={700} color="text.primary">
              Recent Assignments
            </Typography>
          </Box>
          {recentAssignments.map((assignment) => (
            <Box key={assignment.ticketId} sx={{ px: 3, py: 2.5, borderBottom: "1px solid", borderColor: "divider" }}>
              <Stack direction="row" spacing={2} alignItems="center" justifyContent="space-between">
                <Stack direction="row" spacing={2} alignItems="center">
                  <CheckCircle size={18} color="#16a34a" />
                  <Box>
                    <Typography variant="subtitle2" fontWeight={600} color="text.primary">
                      {assignment.ticketId} to {assignment.agent}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      Assigned {assignment.time} | {assignment.method}
                    </Typography>
                  </Box>
                </Stack>
                <Button variant="text" size="small">
                  View
                </Button>
              </Stack>
            </Box>
          ))}
        </Card>

        <Stack spacing={3} sx={{ flex: 1 }}>
          <Card>
            <Box sx={{ px: 3, py: 2.5, borderBottom: "1px solid", borderColor: "divider" }}>
              <Typography variant="h6" fontWeight={700} color="text.primary">
                Queue Statistics
              </Typography>
            </Box>
            <Stack spacing={2} sx={{ p: 3 }}>
              {queueStats.map((queue) => (
                <Stack key={queue.name} direction="row" alignItems="center" justifyContent="space-between">
                  <Box>
                    <Typography variant="subtitle2" fontWeight={600} color="text.primary">
                      {queue.name}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {queue.count} tickets
                    </Typography>
                  </Box>
                  <TrendingUp size={16} color={queue.trend === "up" ? "#ef4444" : queue.trend === "down" ? "#16a34a" : "#9ca3af"} />
                </Stack>
              ))}
            </Stack>
          </Card>

          <Card>
            <Box sx={{ px: 3, py: 2.5, borderBottom: "1px solid", borderColor: "divider" }}>
              <Typography variant="h6" fontWeight={700} color="text.primary">
                Assignment Rules
              </Typography>
            </Box>
            <Stack spacing={2} sx={{ p: 3 }}>
              {[
                { name: "Auto-Assignment", enabled: true },
                { name: "Load Balancing", enabled: true },
                { name: "Skill-Based", enabled: true },
                { name: "Priority Based", enabled: false },
              ].map((rule) => (
                <Stack key={rule.name} direction="row" alignItems="center" justifyContent="space-between" sx={{ p: 1, bgcolor: "grey.50", borderRadius: 2 }}>
                  <Typography variant="subtitle2" color="text.primary">
                    {rule.name}
                  </Typography>
                  <Switch checked={rule.enabled} />
                </Stack>
              ))}
              <Button variant="outlined" startIcon={<Settings size={16} />}>
                Configure Rules
              </Button>
            </Stack>
          </Card>
        </Stack>
      </Stack>
    </Box>
  );
}
