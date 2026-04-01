import {
  Box,
  Card,
  CardContent,
  Chip,
  Grid,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import { ArrowRight, Bell, Check, Shield, Users } from "lucide-react";

export function TicketLifecycle() {
  const stats = [
    { label: "Created", value: "1,247", change: "+8 today", color: "#3b82f6" },
    { label: "In Progress", value: "43", change: "Active now", color: "#8b5cf6" },
    { label: "Resolved", value: "1,189", change: "+74 today", color: "#22c55e" },
    { label: "Success Rate", value: "98%", change: "+2% avg", color: "#f59e0b" },
  ];

  const lifecycle = [
    {
      step: "Created",
      title: "Ticket Created",
      description: "Customer submits request",
      icon: Bell,
      color: "#3b82f6",
      details: ["Auto-assigned", "Priority set", "Tags applied"],
    },
    {
      step: "Triage",
      title: "Initial Review",
      description: "Agent assessment",
      icon: Users,
      color: "#8b5cf6",
      details: ["Agent assigned", "Category confirmed", "SLA started"],
    },
    {
      step: "Resolution",
      title: "Work in Progress",
      description: "Issue being resolved",
      icon: Shield,
      color: "#f59e0b",
      details: ["Solution applied", "Customer updated", "Testing done"],
    },
    {
      step: "Closed",
      title: "Ticket Closed",
      description: "Successfully resolved",
      icon: Check,
      color: "#22c55e",
      details: ["Customer satisfied", "Feedback collected", "Archived"],
    },
  ];

  const recentActivity = [
    {
      id: "TKT-1850",
      title: "Password reset request",
      customer: "Emma Wilson",
      status: "closed",
      resolution: "15m",
      agent: "Alex Morgan",
    },
    {
      id: "TKT-1849",
      title: "Feature inquiry about API limits",
      customer: "David Chen",
      status: "in-progress",
      resolution: "2h 30m",
      agent: "Sarah Johnson",
    },
    {
      id: "TKT-1848",
      title: "Billing discrepancy report",
      customer: "Michael Brown",
      status: "closed",
      resolution: "45m",
      agent: "Mike Davis",
    },
  ];

  return (
    <Box sx={{ p: 3 }}>
      <Box mb={3}>
        <Typography variant="h5" fontWeight={700}>Ticket Lifecycle</Typography>
        <Typography variant="body2" color="text.secondary">Track tickets through their complete journey</Typography>
      </Box>

      <Grid container spacing={3} mb={3}>
        {stats.map((stat) => (
          <Grid item xs={12} md={6} lg={3} key={stat.label}>
            <Card variant="outlined" sx={{ borderRadius: 2 }}>
              <CardContent>
                <Box sx={{ width: 10, height: 10, borderRadius: "50%", backgroundColor: stat.color, mb: 2 }} />
                <Typography variant="h4" fontWeight={700}>{stat.value}</Typography>
                <Typography variant="body2" fontWeight={600} color="text.primary" mt={0.5}>{stat.label}</Typography>
                <Typography variant="caption" color="text.secondary" mt={0.5}>{stat.change}</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Card variant="outlined" sx={{ borderRadius: 2, p: 3, mb: 3 }}>
        <Typography variant="h6" fontWeight={700} mb={3}>Ticket Journey</Typography>
        <Grid container spacing={3}>
          {lifecycle.map((stage, index) => {
            const Icon = stage.icon;
            return (
              <Grid item xs={12} md={3} key={stage.step}>
                <Box sx={{ textAlign: "center" }}>
                  <Box sx={{ width: 64, height: 64, borderRadius: "50%", backgroundColor: stage.color, display: "flex", alignItems: "center", justifyContent: "center", mx: "auto", mb: 2, boxShadow: "0 8px 24px rgba(0,0,0,0.12)" }}>
                    <Icon size={28} color="#fff" />
                  </Box>
                  <Typography fontWeight={700} mb={0.5}>{stage.title}</Typography>
                  <Typography variant="body2" color="text.secondary" mb={2}>{stage.description}</Typography>
                  <Box sx={{ backgroundColor: "#f8fafc", borderRadius: 2, p: 2, textAlign: "left" }}>
                    <Stack spacing={1}>
                      {stage.details.map((detail) => (
                        <Stack key={detail} direction="row" spacing={1} alignItems="center">
                          <Check size={14} color="#22c55e" />
                          <Typography variant="caption" color="text.secondary">{detail}</Typography>
                        </Stack>
                      ))}
                    </Stack>
                  </Box>
                </Box>
                {index < lifecycle.length - 1 && (
                  <Box sx={{ display: { xs: "none", md: "flex" }, justifyContent: "center", mt: 2 }}>
                    <ArrowRight size={20} color="#cbd5f5" />
                  </Box>
                )}
              </Grid>
            );
          })}
        </Grid>
      </Card>

      <Card variant="outlined" sx={{ borderRadius: 2 }}>
        <Box sx={{ p: 3, borderBottom: "1px solid", borderColor: "divider" }}>
          <Typography variant="h6" fontWeight={700}>Recent Activity</Typography>
        </Box>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow sx={{ backgroundColor: "#f8fafc" }}>
                <TableCell sx={{ fontSize: 12, textTransform: "uppercase", color: "text.secondary" }}>Ticket ID</TableCell>
                <TableCell sx={{ fontSize: 12, textTransform: "uppercase", color: "text.secondary" }}>Title</TableCell>
                <TableCell sx={{ fontSize: 12, textTransform: "uppercase", color: "text.secondary" }}>Customer</TableCell>
                <TableCell sx={{ fontSize: 12, textTransform: "uppercase", color: "text.secondary" }}>Agent</TableCell>
                <TableCell sx={{ fontSize: 12, textTransform: "uppercase", color: "text.secondary" }}>Status</TableCell>
                <TableCell sx={{ fontSize: 12, textTransform: "uppercase", color: "text.secondary" }}>Resolution Time</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {recentActivity.map((ticket) => (
                <TableRow key={ticket.id} hover>
                  <TableCell sx={{ fontFamily: "monospace" }}>{ticket.id}</TableCell>
                  <TableCell>{ticket.title}</TableCell>
                  <TableCell sx={{ color: "text.secondary" }}>{ticket.customer}</TableCell>
                  <TableCell sx={{ color: "text.secondary" }}>{ticket.agent}</TableCell>
                  <TableCell>
                    <Chip
                      label={ticket.status}
                      size="small"
                      color={ticket.status === "closed" ? "success" : "secondary"}
                      variant="outlined"
                    />
                  </TableCell>
                  <TableCell sx={{ color: "text.secondary" }}>{ticket.resolution}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Card>
    </Box>
  );
}
