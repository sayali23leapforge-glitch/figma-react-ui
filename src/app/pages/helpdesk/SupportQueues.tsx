import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Grid,
  MenuItem,
  Select,
  Stack,
  TextField,
  Typography,
  Avatar,
} from "@mui/material";
import { Settings, Wrench, CreditCard, Briefcase, MessageSquare, AlertTriangle, Lock, User, Archive, ClipboardList, Ticket, Clock, Users } from "lucide-react";

export function SupportQueues() {
  const queues = [
    { name: "Technical Support", desc: "Hardware & Software Issues", icon: Wrench, color: "#dbeafe", open: 23, pending: 8, avgTime: "1.2h", agents: 4, status: "Active" },
    { name: "Billing Support", desc: "Payment, Invoices & Account Issues", icon: CreditCard, color: "#dcfce7", open: 15, pending: 5, avgTime: "2.1h", agents: 3, status: "Active" },
    { name: "Sales Support", desc: "Pre-sales & Product Info", icon: Briefcase, color: "#ede9fe", open: 12, pending: 3, avgTime: "45m", agents: 2, status: "Active" },
    { name: "General Inquiries", desc: "General Questions & Info", icon: MessageSquare, color: "#ffedd5", open: 31, pending: 12, avgTime: "3.2h", agents: 3, status: "Active" },
    { name: "Urgent Issues", desc: "Critical & High Priority", icon: AlertTriangle, color: "#fee2e2", open: 7, pending: 2, avgTime: "30m", agents: 5, status: "Active" },
    { name: "Security Issues", desc: "Account & Security", icon: Lock, color: "#dbeafe", open: 9, pending: 4, avgTime: "1.8h", agents: 3, status: "Active" },
    { name: "Onboarding", desc: "New Customer Setup", icon: User, color: "#fce7f3", open: 18, pending: 6, avgTime: "2.5h", agents: 2, status: "Active" },
    { name: "Archived Queue", desc: "Legacy Support", icon: Archive, color: "#f3f4f6", open: 0, pending: 0, avgTime: "-", agents: 0, status: "Inactive" },
  ];

  const statusChip = (status: string) => (status === "Active" ? { label: status, color: "success" as const } : { label: status, color: "default" as const });

  return (
    <Box sx={{ p: 3 }}>
      <Stack direction={{ xs: "column", md: "row" }} spacing={2} justifyContent="space-between" alignItems={{ xs: "flex-start", md: "center" }} mb={3}>
        <Box>
          <Typography variant="h5" fontWeight={700}>Support Queues</Typography>
          <Stack direction="row" spacing={1} mt={1}>
            <Typography variant="body2" color="primary">Home</Typography>
            <Typography variant="body2" color="text.secondary">/</Typography>
            <Typography variant="body2" color="primary">Helpdesk</Typography>
            <Typography variant="body2" color="text.secondary">/</Typography>
            <Typography variant="body2" color="text.primary">Queues</Typography>
          </Stack>
        </Box>
        <Button variant="contained">New Queue</Button>
      </Stack>

      <Grid container spacing={3} mb={3}>
        {[
          { label: "Total Queues", value: "8", icon: ClipboardList, color: "#3b82f6" },
          { label: "Active Tickets", value: "156", icon: Ticket, color: "#f97316" },
          { label: "Avg Response Time", value: "2.5h", icon: Clock, color: "#22c55e" },
          { label: "Agents Online", value: "12", icon: Users, color: "#8b5cf6" },
        ].map((stat) => {
          const Icon = stat.icon;
          return (
            <Grid item xs={12} md={6} lg={3} key={stat.label}>
              <Card variant="outlined" sx={{ borderRadius: 2, textAlign: "center" }}>
                <CardContent>
                  <Box sx={{ width: 48, height: 48, borderRadius: 2, backgroundColor: "#f8fafc", display: "flex", alignItems: "center", justifyContent: "center", mx: "auto", mb: 2, color: stat.color }}>
                    <Icon size={22} />
                  </Box>
                  <Typography variant="h4" fontWeight={700} color={stat.color}>{stat.value}</Typography>
                  <Typography variant="body2" color="text.secondary">{stat.label}</Typography>
                </CardContent>
              </Card>
            </Grid>
          );
        })}
      </Grid>

      <Card variant="outlined" sx={{ borderRadius: 2, p: 2, mb: 3 }}>
        <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ xs: "flex-start", md: "center" }}>
          <TextField fullWidth size="small" placeholder="Search queues..." />
          <Select size="small" defaultValue="All Departments">
            <MenuItem value="All Departments">All Departments</MenuItem>
            <MenuItem value="Support">Support</MenuItem>
            <MenuItem value="Sales">Sales</MenuItem>
          </Select>
          <Select size="small" defaultValue="All Status">
            <MenuItem value="All Status">All Status</MenuItem>
            <MenuItem value="Active">Active</MenuItem>
            <MenuItem value="Inactive">Inactive</MenuItem>
          </Select>
        </Stack>
      </Card>

      <Grid container spacing={3}>
        {queues.map((queue, index) => {
          const Icon = queue.icon;
          const status = statusChip(queue.status);
          return (
            <Grid item xs={12} md={6} key={queue.name}>
              <Card variant="outlined" sx={{ borderRadius: 2, height: "100%" }}>
                <Box sx={{ backgroundColor: queue.color, p: 2, borderBottom: "1px solid #e5e7eb" }}>
                  <Stack direction="row" spacing={2} alignItems="center" justifyContent="space-between">
                    <Stack direction="row" spacing={2} alignItems="center">
                      <Box sx={{ width: 48, height: 48, borderRadius: 2, backgroundColor: "#fff", display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <Icon size={22} />
                      </Box>
                      <Box>
                        <Typography fontWeight={700}>{queue.name}</Typography>
                        <Typography variant="body2" color="text.secondary">{queue.desc}</Typography>
                      </Box>
                    </Stack>
                    <Chip label={status.label} color={status.color} size="small" />
                  </Stack>
                </Box>
                <CardContent>
                  <Grid container spacing={2} mb={2}>
                    {[
                      { label: "Open", value: queue.open },
                      { label: "Pending", value: queue.pending },
                      { label: "Avg Time", value: queue.avgTime },
                    ].map((item) => (
                      <Grid item xs={4} key={item.label}>
                        <Typography variant="h6" fontWeight={700} textAlign="center">{item.value}</Typography>
                        <Typography variant="caption" color="text.secondary" display="block" textAlign="center">{item.label}</Typography>
                      </Grid>
                    ))}
                  </Grid>

                  <Box mb={2}>
                    <Typography variant="body2" color="text.secondary" mb={1}>
                      Assigned Agents <strong>{queue.agents}</strong>
                    </Typography>
                    {queue.agents > 0 ? (
                      <Stack direction="row" spacing={-0.5}>
                        {[...Array(Math.min(queue.agents, 3))].map((_, j) => (
                          <Avatar key={j} src={`https://i.pravatar.cc/150?img=${j + index + 5}`} sx={{ width: 32, height: 32, border: "2px solid #fff" }} />
                        ))}
                        {queue.agents > 3 && (
                          <Box sx={{ width: 32, height: 32, borderRadius: "50%", backgroundColor: "#e5e7eb", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 700, color: "#6b7280", border: "2px solid #fff" }}>
                            +{queue.agents - 3}
                          </Box>
                        )}
                      </Stack>
                    ) : (
                      <Typography variant="body2" color="text.secondary">No agents assigned</Typography>
                    )}
                  </Box>

                  <Stack direction="row" spacing={2}>
                    <Button variant="contained" fullWidth>View Tickets</Button>
                    <Button variant="outlined"><Settings size={16} /></Button>
                  </Stack>
                </CardContent>
              </Card>
            </Grid>
          );
        })}
      </Grid>
    </Box>
  );
}
