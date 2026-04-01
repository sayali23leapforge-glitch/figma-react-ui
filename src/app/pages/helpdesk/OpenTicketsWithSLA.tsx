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
} from "@mui/material";
import { Filter, Download, X, AlertTriangle, Search, List, Grid as GridIcon, Clock, MessageSquare } from "lucide-react";

export function OpenTicketsWithSLA() {
  const slaAlerts = [
    { zone: "Critical Breach", count: 3, desc: "Less than 5 minutes remaining" },
    { zone: "Warning Zone", count: 7, desc: "Less than 15min remaining" },
    { zone: "At Risk", count: 12, desc: "Less than 1 hour remaining" },
  ];

  const criticalTickets = [
    { id: "#TKT-1243", title: "App Crashes on Startup", customer: "Lisa Chen", priority: "Critical Priority", status: "BREACHED", timeLeft: "-45 minutes", progress: 100, color: "#ef4444" },
    { id: "#TKT-1245", title: "Login Issues", customer: "Sarah Williams", priority: "High Priority", status: "WARNING", timeLeft: "35 minutes", progress: 85, color: "#f97316" },
    { id: "#TKT-1244", title: "Payment Failed", customer: "Mike Johnson", priority: "Medium Priority", status: "AT RISK", timeLeft: "1h 35m left", progress: 45, color: "#f59e0b" },
  ];

  const tickets = [
    { id: "#TKT-1245", customer: "Sarah Williams", customerAvatar: "https://i.pravatar.cc/150?img=5", subject: "Login Issues", desc: "Unable to login to account after password reset. Getting error message 'Invalid credentials'.", time: "5 minutes ago", replies: 3, priority: "High", status: "Open" },
    { id: "#TKT-1244", customer: "Mike Johnson", customerAvatar: "https://i.pravatar.cc/150?img=7", subject: "Payment Failed", desc: "Credit card payment declined multiple times. Tried different cards but same issue.", time: "12 minutes ago", replies: 1, priority: "Medium", status: "In Progress" },
    { id: "#TKT-1243", customer: "Lisa Chen", customerAvatar: "https://i.pravatar.cc/150?img=9", subject: "App Crashes on Startup", desc: "Mobile app crashes immediately after opening. Tried reinstalling but problem persists.", time: "1 hour ago", replies: 7, priority: "Critical", status: "Open" },
    { id: "#TKT-1242", customer: "David Martinez", customerAvatar: "https://i.pravatar.cc/150?img=11", subject: "Feature Request: Dark Mode", desc: "Would love to see a dark mode option for the dashboard. Current bright theme strains eyes.", time: "2 hours ago", replies: 0, priority: "Low", status: "Open" },
  ];

  const stats = [
    { label: "Total Open", count: 45, color: "#fef3c7" },
    { label: "High Priority", count: 12, color: "#fee2e2" },
    { label: "Assigned to Me", count: 8, color: "#dbeafe" },
    { label: "Overdue", count: 18, color: "#ffedd5" },
  ];

  const priorityChip = (priority: string) => {
    if (priority === "Critical") return { label: priority, color: "error" as const };
    if (priority === "High") return { label: priority, color: "warning" as const };
    if (priority === "Medium") return { label: priority, color: "info" as const };
    return { label: priority, color: "default" as const };
  };

  const statusChip = (status: string) => {
    if (status === "Open") return { label: status, color: "warning" as const };
    if (status === "In Progress") return { label: status, color: "info" as const };
    return { label: status, color: "default" as const };
  };

  return (
    <Box sx={{ p: 3 }}>
      <Stack direction={{ xs: "column", md: "row" }} spacing={2} justifyContent="space-between" alignItems={{ xs: "flex-start", md: "center" }} mb={3}>
        <Box>
          <Typography variant="h5" fontWeight={700}>Open Tickets</Typography>
          <Stack direction="row" spacing={1} mt={1}>
            <Typography variant="body2" color="primary">Home</Typography>
            <Typography variant="body2" color="text.secondary">/</Typography>
            <Typography variant="body2" color="primary">Helpdesk</Typography>
            <Typography variant="body2" color="text.secondary">/</Typography>
            <Typography variant="body2" color="text.primary">Open Tickets</Typography>
          </Stack>
        </Box>
        <Button variant="contained" color="warning">New Ticket</Button>
      </Stack>

      <Box sx={{ backgroundColor: "#ef4444", color: "#fff", borderRadius: 3, p: 3, mb: 3, position: "relative" }}>
        <Button variant="text" sx={{ position: "absolute", top: 12, right: 12, color: "#fff" }}>
          <X size={18} />
        </Button>
        <Stack direction="row" spacing={2} alignItems="center" mb={2}>
          <Box sx={{ width: 48, height: 48, borderRadius: 2, backgroundColor: "rgba(255,255,255,0.2)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <AlertTriangle size={22} />
          </Box>
          <Box>
            <Stack direction="row" spacing={1} alignItems="center">
              <Typography variant="h6" fontWeight={700}>SLA Alerts</Typography>
              <Chip label="CRITICAL" size="small" sx={{ backgroundColor: "rgba(255,255,255,0.3)", color: "#fff" }} />
            </Stack>
            <Typography variant="body2" color="#fee2e2">Critical tickets requiring immediate attention</Typography>
          </Box>
        </Stack>

        <Grid container spacing={2} mb={3}>
          {slaAlerts.map((alert) => (
            <Grid item xs={12} md={4} key={alert.zone}>
              <Box sx={{ backgroundColor: "rgba(255,255,255,0.2)", borderRadius: 2, p: 2 }}>
                <Stack direction="row" justifyContent="space-between" alignItems="center" mb={1}>
                  <Typography variant="body2" fontWeight={600}>{alert.zone}</Typography>
                  <Box sx={{ width: 32, height: 32, borderRadius: "50%", backgroundColor: "#fff", color: "#ef4444", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700 }}>
                    {alert.count}
                  </Box>
                </Stack>
                <Typography variant="h5" fontWeight={700}>{alert.count} Tickets</Typography>
                <Typography variant="body2" color="#fee2e2">{alert.desc}</Typography>
              </Box>
            </Grid>
          ))}
        </Grid>

        <Stack spacing={2}>
          {criticalTickets.map((ticket) => (
            <Box key={ticket.id} sx={{ backgroundColor: "#fff", borderRadius: 2, p: 2, color: "#111827" }}>
              <Stack direction="row" justifyContent="space-between" alignItems="center" mb={1}>
                <Stack direction="row" spacing={2} alignItems="center">
                  <Box sx={{ width: 32, height: 32, borderRadius: "50%", backgroundColor: "#fee2e2", color: "#ef4444", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700 }}>
                    !
                  </Box>
                  <Box>
                    <Stack direction="row" spacing={1} alignItems="center">
                      <Typography fontWeight={700}>{ticket.id}</Typography>
                      <Typography color="text.secondary">-</Typography>
                      <Typography>{ticket.title}</Typography>
                    </Stack>
                    <Typography variant="body2" color="text.secondary">{ticket.customer} • {ticket.priority}</Typography>
                  </Box>
                </Stack>
                <Box textAlign="right">
                  <Chip label={ticket.status} size="small" sx={{ backgroundColor: ticket.color, color: "#fff" }} />
                  <Typography variant="body2" color="text.secondary" mt={0.5}>{ticket.timeLeft}</Typography>
                </Box>
              </Stack>
              <Box sx={{ width: "100%", height: 8, backgroundColor: "#e5e7eb", borderRadius: 999 }}>
                <Box sx={{ width: `${ticket.progress}%`, height: "100%", backgroundColor: ticket.color, borderRadius: 999 }} />
              </Box>
            </Box>
          ))}
        </Stack>

        <Stack direction="row" spacing={2} mt={3}>
          <Button variant="contained" sx={{ backgroundColor: "#fff", color: "#ef4444" }}>
            View All Alerts
          </Button>
          <Button variant="contained" sx={{ backgroundColor: "#dc2626" }}>
            Configure SLA
          </Button>
        </Stack>
      </Box>

      <Grid container spacing={3} mb={3}>
        {stats.map((stat) => (
          <Grid item xs={12} md={6} lg={3} key={stat.label}>
            <Card variant="outlined" sx={{ borderRadius: 2, backgroundColor: stat.color }}>
              <CardContent>
                <Stack direction="row" justifyContent="space-between" alignItems="center" mb={1}>
                  <Typography variant="body2" fontWeight={600}>{stat.label}</Typography>
                  <Chip label={stat.count} size="small" />
                </Stack>
                <Typography variant="h4" fontWeight={700}>{stat.count}</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Card variant="outlined" sx={{ borderRadius: 2, p: 2, mb: 3 }}>
        <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ xs: "flex-start", md: "center" }}>
          <Box sx={{ position: "relative", flex: 1 }}>
            <TextField fullWidth size="small" placeholder="Search tickets..." />
            <Search size={16} style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: "#9ca3af" }} />
          </Box>
          <Select size="small" defaultValue="All Priorities">
            <MenuItem value="All Priorities">All Priorities</MenuItem>
            <MenuItem value="Critical">Critical</MenuItem>
            <MenuItem value="High">High</MenuItem>
            <MenuItem value="Medium">Medium</MenuItem>
            <MenuItem value="Low">Low</MenuItem>
          </Select>
          <Select size="small" defaultValue="All Status">
            <MenuItem value="All Status">All Status</MenuItem>
            <MenuItem value="Open">Open</MenuItem>
            <MenuItem value="In Progress">In Progress</MenuItem>
            <MenuItem value="Resolved">Resolved</MenuItem>
          </Select>
          <Button variant="outlined" startIcon={<Filter size={14} />}>
            Filter
          </Button>
          <Button variant="outlined" startIcon={<Download size={14} />}>
            Export
          </Button>
        </Stack>
      </Card>

      <Card variant="outlined" sx={{ borderRadius: 2 }}>
        <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ xs: "flex-start", md: "center" }} justifyContent="space-between" p={3} borderBottom="1px solid" borderColor="divider">
          <Box>
            <Typography variant="h6" fontWeight={700}>Open Tickets (45)</Typography>
            <Typography variant="body2" color="text.secondary">Showing 4 of 45 tickets</Typography>
          </Box>
          <Stack direction="row" spacing={1}>
            <Button variant="outlined" size="small"><List size={14} /></Button>
            <Button variant="outlined" size="small"><GridIcon size={14} /></Button>
          </Stack>
        </Stack>

        <Stack divider={<Divider />}>
          {tickets.map((ticket) => {
            const priority = priorityChip(ticket.priority);
            const status = statusChip(ticket.status);
            return (
              <Box key={ticket.id} sx={{ p: 3 }}>
                <Stack direction="row" spacing={2} alignItems="flex-start">
                  <Avatar src={ticket.customerAvatar} sx={{ width: 48, height: 48 }} />
                  <Box flex={1}>
                    <Stack direction="row" justifyContent="space-between" alignItems="flex-start" mb={1}>
                      <Box>
                        <Stack direction="row" spacing={1} alignItems="center" mb={0.5}>
                          <Typography fontWeight={700}>{ticket.subject}</Typography>
                          <Chip label={priority.label} color={priority.color} size="small" />
                        </Stack>
                        <Typography variant="body2" color="text.secondary">{ticket.customer} • {ticket.id}</Typography>
                      </Box>
                      <Chip label={status.label} color={status.color} size="small" />
                    </Stack>
                    <Typography variant="body2" color="text.secondary" mb={2}>{ticket.desc}</Typography>
                    <Stack direction="row" spacing={2} alignItems="center" color="text.secondary">
                      <Stack direction="row" spacing={0.5} alignItems="center">
                        <Clock size={14} />
                        <Typography variant="body2">{ticket.time}</Typography>
                      </Stack>
                      <Stack direction="row" spacing={0.5} alignItems="center">
                        <MessageSquare size={14} />
                        <Typography variant="body2">{ticket.replies} replies</Typography>
                      </Stack>
                    </Stack>
                  </Box>
                </Stack>
              </Box>
            );
          })}
        </Stack>

        <Divider />
        <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ xs: "flex-start", md: "center" }} justifyContent="space-between" p={2}>
          <Typography variant="body2" color="text.secondary">Showing 1 to 4 of 45 tickets</Typography>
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
