import {
  Box,
  Breadcrumbs,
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
import { Users, Clock, TrendingUp, Star, Download } from "lucide-react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export function AgentPerformance() {
  const stats = [
    { label: "Active Agents", value: "12", change: "+2", icon: Users, color: "#3b82f6" },
    { label: "Avg Response Time", value: "2.3m", change: "-16%", icon: Clock, color: "#10b981" },
    { label: "Resolution Rate", value: "94.2%", change: "+3%", icon: TrendingUp, color: "#8b5cf6" },
    { label: "Satisfaction Score", value: "4.8", change: "+0.2", icon: Star, color: "#f97316" },
  ];

  const responseTimeData = [
    { time: "Mon", value: 2.8 },
    { time: "Tue", value: 2.5 },
    { time: "Wed", value: 2.1 },
    { time: "Thu", value: 2.5 },
    { time: "Fri", value: 2.2 },
    { time: "Sat", value: 3.0 },
    { time: "Sun", value: 2.6 },
  ];

  const resolutionRateData = [
    { name: "Alex Morgan", rate: 96 },
    { name: "Sarah Williams", rate: 94 },
    { name: "Mike Johnson", rate: 89 },
    { name: "Lisa Chen", rate: 92 },
    { name: "David Martinez", rate: 85 },
  ];

  const agents = [
    {
      name: "Alex Morgan",
      avatar: "https://i.pravatar.cc/150?img=3",
      role: "Senior Agent",
      ticketsResolved: 147,
      avgResponse: "1.8m",
      resolutionRate: 96,
      satisfaction: 4.9,
      status: "online",
    },
    {
      name: "Sarah Williams",
      avatar: "https://i.pravatar.cc/150?img=5",
      role: "Support Agent",
      ticketsResolved: 132,
      avgResponse: "2.1m",
      resolutionRate: 94,
      satisfaction: 4.7,
      status: "online",
    },
    {
      name: "Mike Johnson",
      avatar: "https://i.pravatar.cc/150?img=7",
      role: "Support Agent",
      ticketsResolved: 119,
      avgResponse: "2.5m",
      resolutionRate: 89,
      satisfaction: 4.5,
      status: "away",
    },
    {
      name: "Lisa Chen",
      avatar: "https://i.pravatar.cc/150?img=9",
      role: "Support Agent",
      ticketsResolved: 98,
      avgResponse: "3.2m",
      resolutionRate: 92,
      satisfaction: 4.8,
      status: "online",
    },
    {
      name: "David Martinez",
      avatar: "https://i.pravatar.cc/150?img=13",
      role: "Junior Agent",
      ticketsResolved: 76,
      avgResponse: "4.1m",
      resolutionRate: 85,
      satisfaction: 4.3,
      status: "offline",
    },
  ];

  const getStatusChip = (status: string) => {
    if (status === "online") {
      return { label: "Online", color: "success" as const };
    }
    if (status === "away") {
      return { label: "Away", color: "warning" as const };
    }
    return { label: "Offline", color: "default" as const };
  };

  const getRateColor = (rate: number) => {
    if (rate >= 90) {
      return "#22c55e";
    }
    if (rate >= 80) {
      return "#f59e0b";
    }
    return "#ef4444";
  };

  return (
    <Box sx={{ p: 3 }}>
      <Stack direction={{ xs: "column", md: "row" }} spacing={2} justifyContent="space-between" alignItems={{ xs: "flex-start", md: "center" }} mb={3}>
        <Box>
          <Typography variant="h4" fontWeight={700} color="text.primary">
            Agent Performance
          </Typography>
          <Breadcrumbs sx={{ mt: 1, color: "text.secondary" }}>
            <Typography variant="body2">Home</Typography>
            <Typography variant="body2">Reports</Typography>
            <Typography variant="body2" color="text.primary">
              Agent Performance
            </Typography>
          </Breadcrumbs>
        </Box>
        <Stack direction="row" spacing={2} alignItems="center">
          <Select size="small" defaultValue="Last 30 days">
            <MenuItem value="Last 30 days">Last 30 days</MenuItem>
            <MenuItem value="Last 7 days">Last 7 days</MenuItem>
            <MenuItem value="This month">This month</MenuItem>
          </Select>
          <Button variant="contained" startIcon={<Download size={16} />}>
            Export
          </Button>
        </Stack>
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
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "#fff",
                      }}
                    >
                      <Icon size={24} />
                    </Box>
                    <Typography variant="body2" color="success.main" fontWeight={600}>
                      {stat.change}
                    </Typography>
                  </Stack>
                  <Typography variant="h4" fontWeight={700} color="text.primary">
                    {stat.value}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" mt={0.5}>
                    {stat.label}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          );
        })}
      </Grid>

      <Grid container spacing={3} mb={4}>
        <Grid item xs={12} lg={6}>
          <Card variant="outlined" sx={{ borderRadius: 2, height: "100%" }}>
            <CardContent>
              <Typography variant="h6" fontWeight={700} mb={2}>
                Response Time Trends
              </Typography>
              <Box sx={{ width: "100%", height: 300 }}>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={responseTimeData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="time" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="value" stroke="#3b82f6" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} lg={6}>
          <Card variant="outlined" sx={{ borderRadius: 2, height: "100%" }}>
            <CardContent>
              <Typography variant="h6" fontWeight={700} mb={2}>
                Resolution Rate by Agent
              </Typography>
              <Box sx={{ width: "100%", height: 300 }}>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={resolutionRateData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" hide />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="rate" fill="#10b981" />
                  </BarChart>
                </ResponsiveContainer>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Card variant="outlined" sx={{ borderRadius: 2 }}>
        <Stack direction="row" justifyContent="space-between" alignItems="center" px={3} py={2}>
          <Typography variant="h6" fontWeight={700}>
            Agent Performance Details
          </Typography>
          <Stack direction="row" spacing={1}>
            <Button size="small" variant="outlined">Filter</Button>
            <Button size="small" variant="outlined">Sort</Button>
          </Stack>
        </Stack>
        <Divider />
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow sx={{ backgroundColor: "#f8fafc" }}>
                <TableCell>Agent</TableCell>
                <TableCell>Tickets Resolved</TableCell>
                <TableCell>Avg Response</TableCell>
                <TableCell>Resolution Rate</TableCell>
                <TableCell>Satisfaction</TableCell>
                <TableCell>Status</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {agents.map((agent) => {
                const status = getStatusChip(agent.status);
                return (
                  <TableRow key={agent.name} hover>
                    <TableCell>
                      <Stack direction="row" spacing={2} alignItems="center">
                        <Avatar src={agent.avatar} alt={agent.name} />
                        <Box>
                          <Typography fontWeight={600} color="text.primary">
                            {agent.name}
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            {agent.role}
                          </Typography>
                        </Box>
                      </Stack>
                    </TableCell>
                    <TableCell>
                      <Typography fontWeight={600}>{agent.ticketsResolved}</Typography>
                    </TableCell>
                    <TableCell>{agent.avgResponse}</TableCell>
                    <TableCell>
                      <Stack direction="row" spacing={2} alignItems="center">
                        <Box
                          sx={{
                            width: 80,
                            height: 8,
                            borderRadius: 999,
                            backgroundColor: "#e5e7eb",
                            overflow: "hidden",
                          }}
                        >
                          <Box
                            sx={{
                              width: `${agent.resolutionRate}%`,
                              height: "100%",
                              backgroundColor: getRateColor(agent.resolutionRate),
                            }}
                          />
                        </Box>
                        <Typography variant="body2" fontWeight={600}>
                          {agent.resolutionRate}%
                        </Typography>
                      </Stack>
                    </TableCell>
                    <TableCell>
                      <Stack direction="row" spacing={0.5} alignItems="center">
                        <Star size={16} color="#f59e0b" />
                        <Typography variant="body2" fontWeight={600}>
                          {agent.satisfaction}
                        </Typography>
                      </Stack>
                    </TableCell>
                    <TableCell>
                      <Chip label={status.label} color={status.color} size="small" />
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </TableContainer>
      </Card>
    </Box>
  );
}
