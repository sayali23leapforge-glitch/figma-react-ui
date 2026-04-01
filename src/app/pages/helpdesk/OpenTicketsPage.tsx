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
import { Folder, AlertTriangle, Users, Clock, Search, Filter, Download, List, Grid as GridIcon, MessageSquare } from "lucide-react";

export function OpenTicketsPage() {
  const tickets = [
    {
      id: "TKT-1245",
      title: "Login Issues",
      customer: "Sarah Williams",
      avatar: "https://i.pravatar.cc/150?img=5",
      description: "Unable to login to account after password reset. Getting error message \"Invalid credentials\".",
      priority: "High",
      status: "Open",
      time: "5 minutes ago",
      replies: 3,
    },
    {
      id: "TKT-1244",
      title: "Payment Failed",
      customer: "Mike Johnson",
      avatar: "https://i.pravatar.cc/150?img=7",
      description: "Credit card payment declined multiple times. Tried different cards but same issue.",
      priority: "Medium",
      status: "In Progress",
      time: "12 minutes ago",
      replies: 1,
    },
    {
      id: "TKT-1243",
      title: "App Crashes on Startup",
      customer: "Lisa Chan",
      avatar: "https://i.pravatar.cc/150?img=9",
      description: "Mobile app crashes immediately after opening. Happens on both iOS and Android versions.",
      priority: "Critical",
      status: "Open",
      time: "18 minutes ago",
      replies: 5,
    },
    {
      id: "TKT-1242",
      title: "Data Export Issue",
      customer: "Tom Wilson",
      avatar: "https://i.pravatar.cc/150?img=11",
      description: "Cannot export customer data to CSV format. Export button shows loading but never completes.",
      priority: "Medium",
      status: "In Progress",
      time: "25 minutes ago",
      replies: 2,
    },
    {
      id: "TKT-1241",
      title: "Email Notifications Not Working",
      customer: "Emma Davis",
      avatar: "https://i.pravatar.cc/150?img=13",
      description: "Not receiving email notifications for new messages. Checked spam folder and settings.",
      priority: "Low",
      status: "Open",
      time: "1 hour ago",
      replies: 1,
    },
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
          <Typography variant="h4" fontWeight={700}>
            Open Tickets
          </Typography>
          <Stack direction="row" spacing={1} mt={1}>
            <Typography variant="body2" color="primary">Home</Typography>
            <Typography variant="body2" color="text.secondary">/</Typography>
            <Typography variant="body2" color="primary">Helpdesk</Typography>
            <Typography variant="body2" color="text.secondary">/</Typography>
            <Typography variant="body2" color="text.primary">Open Tickets</Typography>
          </Stack>
        </Box>
        <Button variant="contained" color="warning">
          New Ticket
        </Button>
      </Stack>

      <Grid container spacing={3} mb={4}>
        {[
          { label: "Total Open", value: "45", icon: Folder, badge: "45", color: "#f59e0b" },
          { label: "High Priority", value: "12", icon: AlertTriangle, badge: "12", color: "#ef4444" },
          { label: "Assigned to Me", value: "8", icon: Users, badge: "8", color: "#3b82f6" },
          { label: "Overdue", value: "18", icon: Clock, badge: "18", color: "#f97316" },
        ].map((stat) => {
          const Icon = stat.icon;
          return (
            <Grid item xs={12} md={6} lg={3} key={stat.label}>
              <Card variant="outlined" sx={{ borderRadius: 2 }}>
                <CardContent>
                  <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
                    <Box
                      sx={{
                        width: 48,
                        height: 48,
                        borderRadius: 2,
                        backgroundColor: "#f8fafc",
                        color: stat.color,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <Icon size={22} />
                    </Box>
                    <Chip label={stat.badge} size="small" />
                  </Stack>
                  <Typography variant="h4" fontWeight={700}>{stat.value}</Typography>
                  <Typography variant="body2" color="text.secondary">{stat.label}</Typography>
                </CardContent>
              </Card>
            </Grid>
          );
        })}
      </Grid>

      <Card variant="outlined" sx={{ borderRadius: 2, p: 2, mb: 3 }}>
        <Stack direction={{ xs: "column", md: "row" }} spacing={2} justifyContent="space-between" alignItems={{ xs: "flex-start", md: "center" }}>
          <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ xs: "flex-start", md: "center" }}>
            <Box sx={{ position: "relative" }}>
              <TextField size="small" placeholder="Search tickets..." sx={{ pl: 2 }} />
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
              <MenuItem value="Pending">Pending</MenuItem>
            </Select>
          </Stack>
          <Stack direction="row" spacing={1} alignItems="center">
            <Button variant="outlined" startIcon={<Filter size={14} />}>
              Filter
            </Button>
            <Button variant="outlined" startIcon={<Download size={14} />}>
              Export
            </Button>
            <Box sx={{ display: "flex", border: "1px solid #e5e7eb", borderRadius: 2, overflow: "hidden" }}>
              <Button variant="contained" sx={{ minWidth: 40 }}><List size={14} /></Button>
              <Button variant="text" sx={{ minWidth: 40 }}><GridIcon size={14} /></Button>
            </Box>
          </Stack>
        </Stack>
      </Card>

      <Card variant="outlined" sx={{ borderRadius: 2 }}>
        <Box p={3} borderBottom="1px solid" borderColor="divider">
          <Typography variant="h6" fontWeight={700}>Open Tickets (45)</Typography>
        </Box>
        <Stack divider={<Divider />}
        >
          {tickets.map((ticket) => {
            const priority = priorityChip(ticket.priority);
            const status = statusChip(ticket.status);
            return (
              <Box key={ticket.id} sx={{ p: 3 }}>
                <Stack direction="row" spacing={2} alignItems="flex-start">
                  <Avatar src={ticket.avatar} sx={{ width: 48, height: 48 }} />
                  <Box flex={1}>
                    <Stack direction="row" justifyContent="space-between" alignItems="flex-start" mb={1}>
                      <Box>
                        <Stack direction="row" spacing={1} alignItems="center" mb={0.5}>
                          <Typography fontWeight={700}>{ticket.title}</Typography>
                          <Chip label={priority.label} color={priority.color} size="small" />
                        </Stack>
                        <Typography variant="body2" color="text.secondary">
                          {ticket.customer} • #{ticket.id}
                        </Typography>
                      </Box>
                      <Chip label={status.label} color={status.color} size="small" />
                    </Stack>
                    <Typography variant="body2" color="text.secondary" mb={2}>
                      {ticket.description}
                    </Typography>
                    <Stack direction="row" spacing={2} alignItems="center" color="text.secondary">
                      <Typography variant="body2">{ticket.time}</Typography>
                      <Stack direction="row" spacing={1} alignItems="center">
                        <MessageSquare size={14} />
                        <Typography variant="body2">
                          {ticket.replies} {ticket.replies === 1 ? "reply" : "replies"}
                        </Typography>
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
          <Typography variant="body2" color="text.secondary">Showing 1 to 5 of 45 tickets</Typography>
          <Stack direction="row" spacing={1}>
            <Button size="small" variant="outlined">Previous</Button>
            <Button size="small" variant="contained">1</Button>
            <Button size="small" variant="outlined">2</Button>
            <Button size="small" variant="outlined">3</Button>
            <Typography variant="body2" color="text.secondary" sx={{ alignSelf: "center" }}>...</Typography>
            <Button size="small" variant="outlined">9</Button>
            <Button size="small" variant="outlined">Next</Button>
          </Stack>
        </Stack>
      </Card>
    </Box>
  );
}
