import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Divider,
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
import { Mail, MessageSquare, Phone, Share2, TrendingUp } from "lucide-react";

export function AllChannels() {
  const channels = [
    {
      name: "Email Support",
      icon: Mail,
      color: "#3b82f6",
      active: 145,
      total: 1847,
      responseTime: "2.3h",
      satisfaction: "94%",
      trend: "+12%",
    },
    {
      name: "Live Chat",
      icon: MessageSquare,
      color: "#10b981",
      active: 98,
      total: 1234,
      responseTime: "1.2m",
      satisfaction: "97%",
      trend: "+8%",
    },
    {
      name: "Phone Support",
      icon: Phone,
      color: "#8b5cf6",
      active: 52,
      total: 645,
      responseTime: "45s",
      satisfaction: "96%",
      trend: "+5%",
    },
    {
      name: "Social Media",
      icon: Share2,
      color: "#f97316",
      active: 29,
      total: 423,
      responseTime: "15m",
      satisfaction: "92%",
      trend: "+15%",
    },
  ];

  const recentConversations = [
    {
      id: "CONV-1234",
      channel: "Email",
      customer: "John Smith",
      subject: "Question about premium features",
      status: "open",
      priority: "medium",
      agent: "Alex Morgan",
      time: "5 min ago",
    },
    {
      id: "CONV-1233",
      channel: "Chat",
      customer: "Emma Wilson",
      subject: "Need help with account setup",
      status: "in-progress",
      priority: "high",
      agent: "Sarah Johnson",
      time: "12 min ago",
    },
    {
      id: "CONV-1232",
      channel: "Phone",
      customer: "Michael Chen",
      subject: "Technical issue with integration",
      status: "resolved",
      priority: "urgent",
      agent: "Mike Davis",
      time: "1 hour ago",
    },
    {
      id: "CONV-1231",
      channel: "Social",
      customer: "Lisa Brown",
      subject: "Feedback on recent update",
      status: "open",
      priority: "low",
      agent: "Alex Morgan",
      time: "2 hours ago",
    },
  ];

  const channelChip = (channel: string) => {
    if (channel === "Email") {
      return { label: channel, color: "info" as const };
    }
    if (channel === "Chat") {
      return { label: channel, color: "success" as const };
    }
    if (channel === "Phone") {
      return { label: channel, color: "secondary" as const };
    }
    return { label: channel, color: "warning" as const };
  };

  const priorityChip = (priority: string) => {
    if (priority === "urgent") {
      return { label: priority, color: "error" as const };
    }
    if (priority === "high") {
      return { label: priority, color: "warning" as const };
    }
    if (priority === "medium") {
      return { label: priority, color: "info" as const };
    }
    return { label: priority, color: "default" as const };
  };

  const statusChip = (status: string) => {
    if (status === "resolved") {
      return { label: status, color: "success" as const };
    }
    if (status === "in-progress") {
      return { label: status, color: "secondary" as const };
    }
    return { label: status, color: "info" as const };
  };

  return (
    <Box sx={{ p: 3 }}>
      <Box mb={3}>
        <Typography variant="h4" fontWeight={700} color="text.primary">
          All Channels
        </Typography>
        <Typography color="text.secondary">
          Manage all customer support channels in one place
        </Typography>
      </Box>

      <Grid container spacing={3} mb={4}>
        {channels.map((channel) => {
          const Icon = channel.icon;
          return (
            <Grid item xs={12} md={6} lg={3} key={channel.name}>
              <Card variant="outlined" sx={{ borderRadius: 2, overflow: "hidden", height: "100%" }}>
                <CardContent sx={{ p: 3 }}>
                  <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
                    <Box
                      sx={{
                        width: 48,
                        height: 48,
                        borderRadius: 2,
                        backgroundColor: channel.color,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "#fff",
                      }}
                    >
                      <Icon size={24} />
                    </Box>
                    <Stack direction="row" spacing={0.5} alignItems="center" color="success.main">
                      <TrendingUp size={16} />
                      <Typography variant="body2" fontWeight={600}>
                        {channel.trend}
                      </Typography>
                    </Stack>
                  </Stack>

                  <Typography variant="h6" fontWeight={700} color="text.primary" mb={2}>
                    {channel.name}
                  </Typography>

                  <Stack spacing={1.5}>
                    <Stack direction="row" justifyContent="space-between">
                      <Typography variant="body2" color="text.secondary">
                        Active
                      </Typography>
                      <Typography variant="body2" fontWeight={700} color="text.primary">
                        {channel.active}
                      </Typography>
                    </Stack>
                    <Stack direction="row" justifyContent="space-between">
                      <Typography variant="body2" color="text.secondary">
                        Total
                      </Typography>
                      <Typography variant="body2" fontWeight={700} color="text.primary">
                        {channel.total}
                      </Typography>
                    </Stack>
                    <Stack direction="row" justifyContent="space-between">
                      <Typography variant="body2" color="text.secondary">
                        Avg Response
                      </Typography>
                      <Typography variant="body2" fontWeight={700} color="text.primary">
                        {channel.responseTime}
                      </Typography>
                    </Stack>
                    <Stack direction="row" justifyContent="space-between">
                      <Typography variant="body2" color="text.secondary">
                        Satisfaction
                      </Typography>
                      <Typography variant="body2" fontWeight={700} color="success.main">
                        {channel.satisfaction}
                      </Typography>
                    </Stack>
                  </Stack>
                </CardContent>
                <Box sx={{ height: 4, backgroundColor: channel.color }} />
              </Card>
            </Grid>
          );
        })}
      </Grid>

      <Card variant="outlined" sx={{ borderRadius: 2 }}>
        <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ xs: "flex-start", md: "center" }} justifyContent="space-between" p={3}>
          <Box>
            <Typography variant="h6" fontWeight={700}>
              Recent Conversations
            </Typography>
            <Typography variant="body2" color="text.secondary" mt={0.5}>
              Latest customer interactions across all channels
            </Typography>
          </Box>
          <Stack direction="row" spacing={2}>
            <Button variant="outlined">Filter</Button>
            <Button variant="contained">New Conversation</Button>
          </Stack>
        </Stack>
        <Divider />
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow sx={{ backgroundColor: "#f8fafc" }}>
                <TableCell>ID</TableCell>
                <TableCell>Channel</TableCell>
                <TableCell>Customer</TableCell>
                <TableCell>Subject</TableCell>
                <TableCell>Priority</TableCell>
                <TableCell>Agent</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Time</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {recentConversations.map((conv) => {
                const channel = channelChip(conv.channel);
                const priority = priorityChip(conv.priority);
                const status = statusChip(conv.status);
                return (
                  <TableRow key={conv.id} hover>
                    <TableCell>
                      <Typography variant="body2" fontFamily="monospace" color="text.primary">
                        {conv.id}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Chip label={channel.label} color={channel.color} size="small" />
                    </TableCell>
                    <TableCell>{conv.customer}</TableCell>
                    <TableCell>{conv.subject}</TableCell>
                    <TableCell>
                      <Chip label={priority.label} color={priority.color} size="small" />
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" color="text.secondary">
                        {conv.agent}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Chip label={status.label} color={status.color} size="small" />
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" color="text.secondary">
                        {conv.time}
                      </Typography>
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
