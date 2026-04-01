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
  TextField,
  Typography,
  Avatar,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
} from "@mui/material";
import { Ticket, CheckCircle, Clock, Star, Search } from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
} from "recharts";

export function ReportsAnalyticsHelpDesk() {
  const ticketTrends = [
    { day: "Mon", resolved: 45, open: 52 },
    { day: "Tue", resolved: 52, open: 58 },
    { day: "Wed", resolved: 48, open: 55 },
    { day: "Thu", resolved: 61, open: 60 },
    { day: "Fri", resolved: 55, open: 50 },
    { day: "Sat", resolved: 42, open: 38 },
  ];

  const channelDist = [
    { name: "Email", value: 36.8, color: "#3b82f6" },
    { name: "Chat", value: 33.6, color: "#10b981" },
    { name: "Phone", value: 19.6, color: "#8b5cf6" },
    { name: "Social", value: 10.4, color: "#f59e0b" },
  ];

  const avgResponseTime = [
    { period: "W1", time: 2.1 },
    { period: "W2", time: 2.5 },
    { period: "W3", time: 2.2 },
    { period: "W4", time: 1.8 },
  ];

  const resolutionRate = [
    { period: "W1", rate: 85 },
    { period: "W2", rate: 88 },
    { period: "W3", rate: 92 },
    { period: "W4", rate: 89 },
  ];

  const topAgents = [
    { rank: 1, name: "Alex Morgan", tickets: 245, avatar: "https://i.pravatar.cc/150?img=7", rating: "98%" },
    { rank: 2, name: "Sarah Wilson", tickets: 232, avatar: "https://i.pravatar.cc/150?img=5", rating: "96%" },
    { rank: 3, name: "Mike Johnson", tickets: 219, avatar: "https://i.pravatar.cc/150?img=11", rating: "95%" },
    { rank: 4, name: "Emma Davis", tickets: 210, avatar: "https://i.pravatar.cc/150?img=9", rating: "94%" },
    { rank: 5, name: "James Taylor", tickets: 198, avatar: "https://i.pravatar.cc/150?img=12", rating: "93%" },
  ];

  const recentTickets = [
    { id: "#TKT-10247", customer: "John Smith", subject: "Payment processing issue", channel: "Email", agent: "Alex Morgan", status: "Resolved", priority: "High", created: "2 hours ago" },
    { id: "#TKT-10246", customer: "Lisa Anderson", subject: "Account access problem", channel: "WhatsApp", agent: "Sarah Wilson", status: "Open", priority: "Medium", created: "4 hours ago" },
    { id: "#TKT-10245", customer: "Robert Chen", subject: "Feature request inquiry", channel: "Chat", agent: "Mike Johnson", status: "Pending", priority: "Low", created: "6 hours ago" },
  ];

  const statusChip = (status: string) => {
    if (status === "Resolved") return { label: status, color: "success" as const };
    if (status === "Open") return { label: status, color: "warning" as const };
    return { label: status, color: "info" as const };
  };

  const priorityChip = (priority: string) => {
    if (priority === "High") return { label: priority, color: "error" as const };
    if (priority === "Medium") return { label: priority, color: "warning" as const };
    return { label: priority, color: "info" as const };
  };

  const channelChip = (channel: string) => {
    if (channel === "Email") return { label: channel, color: "info" as const };
    if (channel === "WhatsApp") return { label: channel, color: "success" as const };
    return { label: channel, color: "secondary" as const };
  };

  return (
    <Box sx={{ p: 3 }}>
      <Stack direction={{ xs: "column", md: "row" }} spacing={2} justifyContent="space-between" alignItems={{ xs: "flex-start", md: "center" }} mb={3}>
        <Box>
          <Typography variant="h5" fontWeight={700}>Reports & Analytics</Typography>
          <Stack direction="row" spacing={1} mt={1}>
            <Typography variant="body2" color="primary">Home</Typography>
            <Typography variant="body2" color="text.secondary">/</Typography>
            <Typography variant="body2" color="primary">Helpdesk</Typography>
            <Typography variant="body2" color="text.secondary">/</Typography>
            <Typography variant="body2" color="text.primary">Reports</Typography>
          </Stack>
        </Box>
        <Button variant="contained">Export Report</Button>
      </Stack>

      <Card variant="outlined" sx={{ borderRadius: 2, p: 2, mb: 3 }}>
        <Grid container spacing={2} alignItems="center">
          <Grid item xs={12} md={3}>
            <Select fullWidth size="small" defaultValue="Last 7 Days">
              <MenuItem value="Last 7 Days">Last 7 Days</MenuItem>
              <MenuItem value="Last 30 Days">Last 30 Days</MenuItem>
              <MenuItem value="Last 3 Months">Last 3 Months</MenuItem>
            </Select>
          </Grid>
          <Grid item xs={12} md={3}>
            <Select fullWidth size="small" defaultValue="All Channels">
              <MenuItem value="All Channels">All Channels</MenuItem>
              <MenuItem value="Email">Email</MenuItem>
              <MenuItem value="Chat">Chat</MenuItem>
              <MenuItem value="Phone">Phone</MenuItem>
            </Select>
          </Grid>
          <Grid item xs={12} md={3}>
            <Select fullWidth size="small" defaultValue="All Agents">
              <MenuItem value="All Agents">All Agents</MenuItem>
              <MenuItem value="Alex Morgan">Alex Morgan</MenuItem>
              <MenuItem value="Sarah Wilson">Sarah Wilson</MenuItem>
            </Select>
          </Grid>
          <Grid item xs={12} md={2}>
            <Select fullWidth size="small" defaultValue="All Status">
              <MenuItem value="All Status">All Status</MenuItem>
              <MenuItem value="Open">Open</MenuItem>
              <MenuItem value="Resolved">Resolved</MenuItem>
            </Select>
          </Grid>
          <Grid item xs={12} md={1}>
            <Button variant="contained" fullWidth>Apply</Button>
          </Grid>
        </Grid>
      </Card>

      <Grid container spacing={3} mb={4}>
        {[
          { label: "Total Tickets", value: "1,247", icon: Ticket, change: "+12%", footer: "vs last period 1/1/13", color: "#3b82f6" },
          { label: "Resolved Tickets", value: "1,089", icon: CheckCircle, change: "+8%", footer: "87.3% resolution rate", color: "#22c55e" },
          { label: "Avg Response Time", value: "2.4h", icon: Clock, change: "-5%", footer: "Target: 2h", color: "#8b5cf6" },
          { label: "Satisfaction Score", value: "4.8", icon: Star, change: "+3%", footer: "Based on 892 ratings", color: "#f59e0b" },
        ].map((stat) => {
          const Icon = stat.icon;
          return (
            <Grid item xs={12} md={6} lg={3} key={stat.label}>
              <Card variant="outlined" sx={{ borderRadius: 2 }}>
                <CardContent>
                  <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
                    <Box sx={{ width: 48, height: 48, borderRadius: 2, backgroundColor: "#f8fafc", color: stat.color, display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <Icon size={22} />
                    </Box>
                    <Chip label={stat.change} size="small" color={stat.change.startsWith("-") ? "error" : "success"} />
                  </Stack>
                  <Typography variant="h4" fontWeight={700}>{stat.value}</Typography>
                  <Typography variant="body2" color="text.secondary">{stat.label}</Typography>
                  <Typography variant="caption" color="text.secondary">{stat.footer}</Typography>
                </CardContent>
              </Card>
            </Grid>
          );
        })}
      </Grid>

      <Grid container spacing={3} mb={3}>
        <Grid item xs={12} md={6}>
          <Card variant="outlined" sx={{ borderRadius: 2, p: 3 }}>
            <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
              <Typography fontWeight={700}>Ticket Trends</Typography>
              <Stack direction="row" spacing={1}>
                <Button variant="contained" size="small">Week</Button>
                <Button variant="outlined" size="small">Month</Button>
                <Button variant="outlined" size="small">Year</Button>
              </Stack>
            </Stack>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={ticketTrends}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="day" stroke="#666" style={{ fontSize: "12px" }} />
                <YAxis stroke="#666" style={{ fontSize: "12px" }} />
                <Tooltip />
                <Line type="monotone" dataKey="resolved" stroke="#3b82f6" strokeWidth={2} name="Resolved" />
                <Line type="monotone" dataKey="open" stroke="#10b981" strokeWidth={2} name="Open" />
              </LineChart>
            </ResponsiveContainer>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card variant="outlined" sx={{ borderRadius: 2, p: 3 }}>
            <Typography fontWeight={700} mb={2}>Channel Distribution</Typography>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie data={channelDist} cx="50%" cy="50%" labelLine={false} label={(entry) => `${entry.value}%`} outerRadius={80} dataKey="value">
                  {channelDist.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card variant="outlined" sx={{ borderRadius: 2, p: 3 }}>
            <Typography fontWeight={700} mb={2}>Avg Response Time</Typography>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={avgResponseTime}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="period" stroke="#666" style={{ fontSize: "12px" }} />
                <YAxis stroke="#666" style={{ fontSize: "12px" }} />
                <Tooltip />
                <Bar dataKey="time" fill="#8b5cf6" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card variant="outlined" sx={{ borderRadius: 2, p: 3 }}>
            <Typography fontWeight={700} mb={2}>Resolution Rate</Typography>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={resolutionRate}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="period" stroke="#666" style={{ fontSize: "12px" }} />
                <YAxis stroke="#666" style={{ fontSize: "12px" }} />
                <Tooltip />
                <Bar dataKey="rate" fill="#10b981" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Card>
        </Grid>
      </Grid>

      <Grid container spacing={3}>
        <Grid item xs={12} lg={8}>
          <Card variant="outlined" sx={{ borderRadius: 2 }}>
            <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ xs: "flex-start", md: "center" }} justifyContent="space-between" p={3} borderBottom="1px solid" borderColor="divider">
              <Typography fontWeight={700}>Recent Tickets</Typography>
              <Box sx={{ position: "relative" }}>
                <TextField size="small" placeholder="Search tickets..." />
                <Search size={16} style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: "#9ca3af" }} />
              </Box>
            </Stack>
            <Box sx={{ overflowX: "auto" }}>
              <Table>
                <TableHead>
                  <TableRow sx={{ backgroundColor: "#f8fafc" }}>
                    <TableCell>Ticket ID</TableCell>
                    <TableCell>Customer</TableCell>
                    <TableCell>Subject</TableCell>
                    <TableCell>Channel</TableCell>
                    <TableCell>Agent</TableCell>
                    <TableCell>Status</TableCell>
                    <TableCell>Priority</TableCell>
                    <TableCell>Created</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {recentTickets.map((ticket) => {
                    const status = statusChip(ticket.status);
                    const priority = priorityChip(ticket.priority);
                    const channel = channelChip(ticket.channel);
                    return (
                      <TableRow key={ticket.id} hover>
                        <TableCell><Typography color="primary" fontWeight={600}>{ticket.id}</Typography></TableCell>
                        <TableCell>{ticket.customer}</TableCell>
                        <TableCell>{ticket.subject}</TableCell>
                        <TableCell><Chip label={channel.label} color={channel.color} size="small" /></TableCell>
                        <TableCell>{ticket.agent}</TableCell>
                        <TableCell><Chip label={status.label} color={status.color} size="small" /></TableCell>
                        <TableCell><Chip label={priority.label} color={priority.color} size="small" /></TableCell>
                        <TableCell><Typography variant="body2" color="text.secondary">{ticket.created}</Typography></TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </Box>
            <Divider />
            <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ xs: "flex-start", md: "center" }} justifyContent="space-between" p={2}>
              <Typography variant="body2" color="text.secondary">Showing 1 to 3 of 1,247 tickets</Typography>
              <Stack direction="row" spacing={1}>
                <Button size="small" variant="outlined">Previous</Button>
                <Button size="small" variant="contained">1</Button>
                <Button size="small" variant="outlined">2</Button>
                <Button size="small" variant="outlined">3</Button>
                <Button size="small" variant="outlined">Next</Button>
              </Stack>
            </Stack>
          </Card>
        </Grid>

        <Grid item xs={12} lg={4}>
          <Card variant="outlined" sx={{ borderRadius: 2, p: 3 }}>
            <Typography fontWeight={700} mb={3}>Top Agents</Typography>
            <Stack spacing={2}>
              {topAgents.map((agent) => (
                <Stack key={agent.rank} direction="row" spacing={2} alignItems="center">
                  <Box sx={{ width: 32, height: 32, borderRadius: "50%", backgroundColor: agent.rank === 1 ? "#f59e0b" : agent.rank === 2 ? "#9ca3af" : agent.rank === 3 ? "#f97316" : "#e5e7eb", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700 }}>
                    {agent.rank}
                  </Box>
                  <Avatar src={agent.avatar} />
                  <Box flex={1}>
                    <Typography variant="body2" fontWeight={600}>{agent.name}</Typography>
                    <Typography variant="caption" color="text.secondary">{agent.tickets} tickets resolved</Typography>
                  </Box>
                  <Box textAlign="right">
                    <Typography variant="body2" color="#16a34a" fontWeight={700}>{agent.rating}</Typography>
                    <Stack direction="row" spacing={0.5} justifyContent="flex-end">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star key={star} size={12} color="#facc15" />
                      ))}
                    </Stack>
                  </Box>
                </Stack>
              ))}
            </Stack>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}
