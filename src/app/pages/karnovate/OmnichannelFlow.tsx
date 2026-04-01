import {
  Avatar,
  Box,
  Breadcrumbs,
  Button,
  Chip,
  Grid,
  Link as MuiLink,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import { Link as RouterLink } from "react-router";
import MailIcon from "@mui/icons-material/Mail";
import ChatIcon from "@mui/icons-material/Chat";
import PhoneIcon from "@mui/icons-material/Phone";
import VideocamIcon from "@mui/icons-material/Videocam";
import ShareIcon from "@mui/icons-material/Share";
import PeopleIcon from "@mui/icons-material/People";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import AccessTimeIcon from "@mui/icons-material/AccessTime";

export function OmnichannelFlow() {
  const channels = [
    {
      id: "email",
      name: "Email",
      icon: <MailIcon />,
      iconBg: "#e3f2fd",
      iconColor: "#1d4ed8",
      active: 24,
      pending: 8,
      resolved: 156,
      avgResponseTime: "2.4 hours",
    },
    {
      id: "chat",
      name: "Live Chat",
      icon: <ChatIcon />,
      iconBg: "#dcfce7",
      iconColor: "#15803d",
      active: 12,
      pending: 3,
      resolved: 89,
      avgResponseTime: "5 minutes",
    },
    {
      id: "phone",
      name: "Phone",
      icon: <PhoneIcon />,
      iconBg: "#f3e8ff",
      iconColor: "#6b21a8",
      active: 7,
      pending: 2,
      resolved: 43,
      avgResponseTime: "10 minutes",
    },
    {
      id: "video",
      name: "Video Call",
      icon: <VideocamIcon />,
      iconBg: "#fee2e2",
      iconColor: "#b91c1c",
      active: 2,
      pending: 1,
      resolved: 15,
      avgResponseTime: "15 minutes",
    },
    {
      id: "slack",
      name: "Slack",
      icon: <ShareIcon />,
      iconBg: "#f3e8ff",
      iconColor: "#6b21a8",
      active: 18,
      pending: 5,
      resolved: 67,
      avgResponseTime: "8 minutes",
    },
  ];

  const recentConversations = [
    {
      id: 1,
      customer: "Sarah Johnson",
      avatar: "https://i.pravatar.cc/150?img=1",
      channel: "Email",
      channelIcon: <MailIcon fontSize="small" />,
      subject: "Account access issue",
      lastMessage: "Thank you for your help! The issue is now resolved.",
      timestamp: "5 minutes ago",
      status: "Resolved",
      statusColor: "#dcfce7",
      statusText: "#15803d",
      agent: "John Smith",
    },
    {
      id: 2,
      customer: "Michael Chen",
      avatar: "https://i.pravatar.cc/150?img=2",
      channel: "Live Chat",
      channelIcon: <ChatIcon fontSize="small" />,
      subject: "Product inquiry",
      lastMessage: "I'm interested in the enterprise plan features",
      timestamp: "12 minutes ago",
      status: "Active",
      statusColor: "#e3f2fd",
      statusText: "#1d4ed8",
      agent: "Emily Davis",
    },
    {
      id: 3,
      customer: "Lisa Rodriguez",
      avatar: "https://i.pravatar.cc/150?img=3",
      channel: "Phone",
      channelIcon: <PhoneIcon fontSize="small" />,
      subject: "Billing question",
      lastMessage: "Call ended - Issue resolved",
      timestamp: "1 hour ago",
      status: "Resolved",
      statusColor: "#dcfce7",
      statusText: "#15803d",
      agent: "David Park",
    },
  ];

  const stats = [
    { label: "Total Active", value: "63", icon: <PeopleIcon />, color: "#1d4ed8", bg: "#eff6ff" },
    { label: "Pending", value: "19", icon: <AccessTimeIcon />, color: "#b45309", bg: "#fef3c7" },
    { label: "Resolved Today", value: "147", icon: <TrendingUpIcon />, color: "#15803d", bg: "#dcfce7" },
    { label: "Avg Response", value: "8m", icon: <AccessTimeIcon />, color: "#6b21a8", bg: "#f3e8ff" },
  ];

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#f8fafc" }}>
      <Box sx={{ bgcolor: "#fff", borderBottom: "1px solid", borderColor: "divider", px: 4, py: 3 }}>
        <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }} justifyContent="space-between">
          <Box>
            <Typography variant="h4" fontWeight={700} color="text.primary">
              Omnichannel Communication
            </Typography>
            <Breadcrumbs sx={{ mt: 1 }}>
              <MuiLink component={RouterLink} to="/karnovate" underline="hover" color="text.secondary">
                Home
              </MuiLink>
              <MuiLink component={RouterLink} to="/karnovate/helpdesk" underline="hover" color="text.secondary">
                HelpDesk
              </MuiLink>
              <Typography color="text.primary">Omnichannel</Typography>
            </Breadcrumbs>
          </Box>
          <Button variant="contained" color="warning">
            View All Conversations
          </Button>
        </Stack>
      </Box>

      <Box sx={{ p: 4 }}>
        <Grid container spacing={3} sx={{ mb: 4 }}>
          {stats.map((stat) => (
            <Grid item xs={12} sm={6} md={3} key={stat.label}>
              <Paper variant="outlined" sx={{ p: 3, borderRadius: 3 }}>
                <Box sx={{ width: 48, height: 48, bgcolor: stat.bg, color: stat.color, borderRadius: 2, display: "flex", alignItems: "center", justifyContent: "center", mb: 2 }}>
                  {stat.icon}
                </Box>
                <Typography variant="h4" fontWeight={700} color="text.primary">
                  {stat.value}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {stat.label}
                </Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>

        <Box sx={{ mb: 4 }}>
          <Typography variant="h6" fontWeight={700} color="text.primary" sx={{ mb: 2 }}>
            Communication Channels
          </Typography>
          <Grid container spacing={2}>
            {channels.map((channel) => (
              <Grid item xs={12} sm={6} md={2.4} key={channel.id}>
                <Paper variant="outlined" sx={{ p: 3, borderRadius: 3, textAlign: "center" }}>
                  <Box sx={{ width: 56, height: 56, bgcolor: channel.iconBg, color: channel.iconColor, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", mx: "auto", mb: 2 }}>
                    {channel.icon}
                  </Box>
                  <Typography fontWeight={700} color="text.primary" sx={{ mb: 1 }}>
                    {channel.name}
                  </Typography>
                  <Chip label="Active" size="small" sx={{ bgcolor: "#dcfce7", color: "#15803d", mb: 2 }} />
                  <Stack spacing={0.5}>
                    <Stack direction="row" spacing={1} alignItems="center" justifyContent="space-between">
                      <Typography variant="body2" color="text.secondary">
                        Active:
                      </Typography>
                      <Typography fontWeight={600}>{channel.active}</Typography>
                    </Stack>
                    <Stack direction="row" spacing={1} alignItems="center" justifyContent="space-between">
                      <Typography variant="body2" color="text.secondary">
                        Pending:
                      </Typography>
                      <Typography fontWeight={600}>{channel.pending}</Typography>
                    </Stack>
                    <Stack direction="row" spacing={1} alignItems="center" justifyContent="space-between">
                      <Typography variant="body2" color="text.secondary">
                        Resolved:
                      </Typography>
                      <Typography fontWeight={600}>{channel.resolved}</Typography>
                    </Stack>
                    <Stack direction="row" spacing={1} alignItems="center" justifyContent="center" sx={{ pt: 1 }}>
                      <AccessTimeIcon sx={{ fontSize: 14, color: "#94a3b8" }} />
                      <Typography variant="caption" color="text.secondary">
                        {channel.avgResponseTime}
                      </Typography>
                    </Stack>
                  </Stack>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </Box>

        <Paper variant="outlined" sx={{ borderRadius: 3, overflow: "hidden" }}>
          <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }} justifyContent="space-between" sx={{ px: 3, py: 2, borderBottom: "1px solid", borderColor: "divider" }}>
            <Typography variant="h6" fontWeight={700} color="text.primary">
              Recent Conversations
            </Typography>
            <MuiLink component={RouterLink} to="/karnovate/helpdesk/omnichannel/all" underline="hover" color="primary">
              View All
            </MuiLink>
          </Stack>
          <Stack divider={<Box sx={{ height: 1, bgcolor: "divider" }} />}>
            {recentConversations.map((conversation) => (
              <Box key={conversation.id} sx={{ p: 3 }}>
                <Stack direction="row" spacing={2} alignItems="flex-start">
                  <Avatar src={conversation.avatar} sx={{ width: 48, height: 48 }} />
                  <Box sx={{ flex: 1 }}>
                    <Stack direction="row" spacing={2} alignItems="center" justifyContent="space-between" sx={{ mb: 1 }}>
                      <Box>
                        <Typography fontWeight={600} color="text.primary">
                          {conversation.customer}
                        </Typography>
                        <Stack direction="row" spacing={1} alignItems="center">
                          <Stack direction="row" spacing={0.5} alignItems="center">
                            {conversation.channelIcon}
                            <Typography variant="body2" color="text.secondary">
                              {conversation.channel}
                            </Typography>
                          </Stack>
                          <Typography variant="body2" color="text.secondary">
                            •
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            {conversation.subject}
                          </Typography>
                        </Stack>
                      </Box>
                      <Chip label={conversation.status} sx={{ bgcolor: conversation.statusColor, color: conversation.statusText }} />
                    </Stack>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                      {conversation.lastMessage}
                    </Typography>
                    <Stack direction="row" spacing={2} alignItems="center">
                      <Typography variant="caption" color="text.secondary">
                        Agent: {conversation.agent}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        • {conversation.timestamp}
                      </Typography>
                    </Stack>
                  </Box>
                </Stack>
              </Box>
            ))}
          </Stack>
        </Paper>
      </Box>
    </Box>
  );
}
