import { Box, Stack, Typography, Card, Button, Chip, TextField, MenuItem, Avatar, LinearProgress } from "@mui/material";
import { RefreshCw, Users, Search } from "lucide-react";

export function AgentAssignmentV2() {
  const pendingAssignments = [
    { id: "TKT-8923", priority: "Critical", wait: "5m wait", customer: "John Smith", queue: "Critical Issues", subject: "Server outage affecting multiple customers", note: "This issue requires immediate attention. Customer has escalated to management. Assign to senior technical support only.", noteBy: "Alex Morgan", noteTime: "2m ago" },
    { id: "TKT-8922", priority: "Medium", wait: "3m wait", customer: "Sarah Wilson", queue: "Technical Support", subject: "Email configuration not working properly", note: "Customer previously had similar issue last month. Check ticket TKT-7845 for reference. May need to update email server settings.", noteBy: "Sarah Chan", noteTime: "5m ago" },
    { id: "TKT-8921", priority: "Low", wait: "1m wait", customer: "David Brown", queue: "Account Support", subject: "Password reset request", note: "", noteBy: "", noteTime: "" },
  ];

  const availableAgents = [
    { name: "Mike Johnson", tickets: "4 active tickets", avatar: "https://i.pravatar.cc/150?img=7" },
    { name: "Emma Davis", tickets: "3 active tickets", avatar: "https://i.pravatar.cc/150?img=9" },
    { name: "Tom Wilson", tickets: "2 active tickets", avatar: "https://i.pravatar.cc/150?img=11" },
  ];

  return (
    <Box sx={{ p: { xs: 3, md: 6 }, bgcolor: "#f5f7fb", minHeight: "100vh" }}>
      <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ xs: "flex-start", md: "center" }} justifyContent="space-between" sx={{ mb: 4 }}>
        <Box>
          <Typography variant="h5" fontWeight={700} color="text.primary">Agent Assignment</Typography>
          <Typography variant="body2" color="text.secondary">Home / Support Tools / Agent Assignment</Typography>
        </Box>
        <Stack direction="row" spacing={2}>
          <Button variant="outlined" startIcon={<RefreshCw size={16} />}>Refresh</Button>
          <Button variant="contained" startIcon={<Users size={16} />}>Assign Agent</Button>
        </Stack>
      </Stack>

      <Stack direction={{ xs: "column", lg: "row" }} spacing={3}>
        <Box sx={{ flex: 2 }}>
          <Card sx={{ p: 2.5, mb: 2 }}>
            <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ xs: "flex-start", md: "center" }} justifyContent="space-between">
              <Typography variant="h6" fontWeight={700} color="text.primary">Pending Assignments</Typography>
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
          </Card>

          <Stack spacing={2}>
            {pendingAssignments.map((ticket) => (
              <Card key={ticket.id} sx={{ p: 3 }}>
                <Stack spacing={2}>
                  <Stack direction="row" spacing={1} alignItems="center">
                    <Typography variant="subtitle2" fontWeight={700} color="text.primary">{ticket.id}</Typography>
                    <Chip label={ticket.priority} size="small" color={ticket.priority === "Critical" ? "error" : ticket.priority === "Medium" ? "primary" : "success"} />
                    <Chip label={ticket.wait} size="small" variant="outlined" />
                  </Stack>
                  <Typography variant="subtitle1" fontWeight={600} color="text.primary">{ticket.subject}</Typography>
                  <Typography variant="body2" color="text.secondary">Customer: {ticket.customer} | Queue: {ticket.queue}</Typography>
                  <LinearProgress variant="determinate" value={ticket.priority === "Critical" ? 100 : ticket.priority === "Medium" ? 65 : 25} />

                  {ticket.note ? (
                    <Card variant="outlined" sx={{ p: 2, bgcolor: "grey.50" }}>
                      <Typography variant="subtitle2" fontWeight={600} color="text.primary" sx={{ mb: 1 }}>Internal Note</Typography>
                      <Typography variant="body2" color="text.secondary">{ticket.note}</Typography>
                      <Typography variant="caption" color="text.secondary">Added by {ticket.noteBy} | {ticket.noteTime}</Typography>
                    </Card>
                  ) : null}

                  <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ xs: "stretch", md: "center" }}>
                    <TextField select size="small" fullWidth defaultValue="select">
                      <MenuItem value="select">Select Agent</MenuItem>
                      <MenuItem value="mike">Mike Johnson</MenuItem>
                      <MenuItem value="emma">Emma Davis</MenuItem>
                      <MenuItem value="tom">Tom Wilson</MenuItem>
                    </TextField>
                    <Button variant="contained">Assign</Button>
                  </Stack>
                </Stack>
              </Card>
            ))}
          </Stack>
        </Box>

        <Card sx={{ flex: 1, p: 3 }}>
          <Typography variant="h6" fontWeight={700} color="text.primary" sx={{ mb: 2 }}>Available Agents</Typography>
          <TextField
            placeholder="Search agents..."
            size="small"
            fullWidth
            InputProps={{
              startAdornment: (
                <Box sx={{ mr: 1.5, display: "flex", alignItems: "center" }}>
                  <Search size={16} />
                </Box>
              ),
            }}
            sx={{ mb: 2 }}
          />
          <Stack spacing={2}>
            {availableAgents.map((agent) => (
              <Card key={agent.name} variant="outlined" sx={{ p: 2 }}>
                <Stack direction="row" spacing={2} alignItems="center">
                  <Avatar src={agent.avatar} />
                  <Box>
                    <Typography variant="subtitle2" fontWeight={600} color="text.primary">{agent.name}</Typography>
                    <Typography variant="caption" color="text.secondary">{agent.tickets}</Typography>
                  </Box>
                </Stack>
              </Card>
            ))}
          </Stack>
        </Card>
      </Stack>
    </Box>
  );
}
