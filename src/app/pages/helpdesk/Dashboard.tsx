import {
  Box,
  Card,
  CardContent,
  Chip,
  Grid,
  Stack,
  Typography,
} from "@mui/material";
import {
  TrendingUp,
  TrendingDown,
  Users,
  Clock,
  CheckCircle,
  AlertTriangle,
} from "lucide-react";

export function HelpDeskDashboard() {
  const stats = [
    {
      label: "Active Tickets",
      value: "127",
      change: "+12%",
      trend: "up",
      icon: AlertTriangle,
      color: "#f97316",
      bgColor: "#fff7ed",
    },
    {
      label: "Resolved Today",
      value: "48",
      change: "+8%",
      trend: "up",
      icon: CheckCircle,
      color: "#22c55e",
      bgColor: "#ecfdf3",
    },
    {
      label: "Avg Response Time",
      value: "2.3h",
      change: "-15%",
      trend: "down",
      icon: Clock,
      color: "#3b82f6",
      bgColor: "#eff6ff",
    },
    {
      label: "Active Agents",
      value: "24",
      change: "0%",
      trend: "neutral",
      icon: Users,
      color: "#8b5cf6",
      bgColor: "#f5f3ff",
    },
  ];

  const recentTickets = [
    {
      id: "TKT-1847",
      title: "Cannot access dashboard after login",
      customer: "John Smith",
      priority: "high",
      status: "open",
      time: "5 min ago",
    },
    {
      id: "TKT-1846",
      title: "Feature request: Export to CSV",
      customer: "Sarah Johnson",
      priority: "medium",
      status: "in-progress",
      time: "23 min ago",
    },
    {
      id: "TKT-1845",
      title: "Billing question about subscription",
      customer: "Mike Davis",
      priority: "low",
      status: "pending",
      time: "1 hour ago",
    },
  ];

  const channels = [
    { name: "Email", count: 145, percentage: 45, color: "#3b82f6" },
    { name: "Chat", count: 98, percentage: 30, color: "#22c55e" },
    { name: "Phone", count: 52, percentage: 16, color: "#8b5cf6" },
    { name: "Social", count: 29, percentage: 9, color: "#f97316" },
  ];

  const priorityChip = (priority: string) => {
    if (priority === "high") return { label: priority, color: "error" as const };
    if (priority === "medium") return { label: priority, color: "warning" as const };
    return { label: priority, color: "default" as const };
  };

  const statusChip = (status: string) => {
    if (status === "open") return { label: status, color: "info" as const };
    if (status === "in-progress") return { label: status, color: "secondary" as const };
    return { label: status, color: "default" as const };
  };

  return (
    <Box sx={{ p: 3 }}>
      <Box mb={3}>
        <Typography variant="h4" fontWeight={700}>
          Dashboard
        </Typography>
        <Typography color="text.secondary">
          Welcome back, Alex! Here's your support overview.
        </Typography>
      </Box>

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
                        backgroundColor: stat.bgColor,
                        color: stat.color,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <Icon size={22} />
                    </Box>
                    <Stack direction="row" spacing={0.5} alignItems="center" color={stat.trend === "up" ? "#16a34a" : stat.trend === "down" ? "#dc2626" : "#6b7280"}>
                      {stat.trend === "up" && <TrendingUp size={16} />}
                      {stat.trend === "down" && <TrendingDown size={16} />}
                      <Typography variant="body2" fontWeight={600}>{stat.change}</Typography>
                    </Stack>
                  </Stack>
                  <Typography variant="h4" fontWeight={700}>{stat.value}</Typography>
                  <Typography variant="body2" color="text.secondary">{stat.label}</Typography>
                </CardContent>
              </Card>
            </Grid>
          );
        })}
      </Grid>

      <Grid container spacing={3}>
        <Grid item xs={12} lg={8}>
          <Card variant="outlined" sx={{ borderRadius: 2 }}>
            <Box p={3} borderBottom="1px solid" borderColor="divider">
              <Typography variant="h6" fontWeight={700}>
                Recent Tickets
              </Typography>
            </Box>
            <Stack divider={<Box sx={{ borderBottom: "1px solid", borderColor: "divider" }} />}
            >
              {recentTickets.map((ticket) => {
                const priority = priorityChip(ticket.priority);
                const status = statusChip(ticket.status);
                return (
                  <Box key={ticket.id} sx={{ p: 3 }}>
                    <Stack direction={{ xs: "column", md: "row" }} spacing={2} justifyContent="space-between" alignItems={{ xs: "flex-start", md: "center" }}>
                      <Box>
                        <Stack direction="row" spacing={1} alignItems="center" mb={0.5}>
                          <Typography variant="body2" fontFamily="monospace" color="text.secondary">
                            {ticket.id}
                          </Typography>
                          <Chip label={priority.label} color={priority.color} size="small" />
                        </Stack>
                        <Typography fontWeight={600} mb={0.5}>{ticket.title}</Typography>
                        <Typography variant="body2" color="text.secondary">
                          {ticket.customer} • {ticket.time}
                        </Typography>
                      </Box>
                      <Chip label={status.label} color={status.color} size="small" />
                    </Stack>
                  </Box>
                );
              })}
            </Stack>
          </Card>
        </Grid>

        <Grid item xs={12} lg={4}>
          <Card variant="outlined" sx={{ borderRadius: 2 }}>
            <Box p={3} borderBottom="1px solid" borderColor="divider">
              <Typography variant="h6" fontWeight={700}>
                Channels
              </Typography>
            </Box>
            <CardContent>
              <Stack spacing={2}>
                {channels.map((channel) => (
                  <Box key={channel.name}>
                    <Stack direction="row" justifyContent="space-between" mb={1}>
                      <Typography variant="body2" fontWeight={600}>{channel.name}</Typography>
                      <Typography variant="body2" fontWeight={700}>{channel.count}</Typography>
                    </Stack>
                    <Box sx={{ width: "100%", height: 8, backgroundColor: "#f1f5f9", borderRadius: 999 }}>
                      <Box
                        sx={{
                          width: `${channel.percentage}%`,
                          height: "100%",
                          borderRadius: 999,
                          backgroundColor: channel.color,
                        }}
                      />
                    </Box>
                  </Box>
                ))}
              </Stack>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}
