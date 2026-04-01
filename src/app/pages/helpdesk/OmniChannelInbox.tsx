import {
  Box,
  Button,
  Chip,
  Divider,
  Stack,
  TextField,
  Typography,
  Avatar,
} from "@mui/material";
import {
  Phone,
  Video,
  MoreVertical,
  Paperclip,
  Send,
  Smile,
  Mic,
  Search,
  MessageSquare,
  Mail,
  Globe,
  Bot,
  FileText,
  Languages,
} from "lucide-react";

export function OmniChannelInbox() {
  const conversations = [
    {
      name: "Sarah Johnson",
      avatar: "https://i.pravatar.cc/150?img=5",
      message: "Hi, I need help with my recent order...",
      time: "2m",
      status: "Urgent",
      statusColor: "error" as const,
      unread: true,
      online: true,
    },
    {
      name: "Michael Chen",
      avatar: "https://i.pravatar.cc/150?img=7",
      message: "Thank you for the quick response!",
      time: "15m",
      status: "Resolved",
      statusColor: "success" as const,
      unread: false,
      online: false,
    },
    {
      name: "Emma Wilson",
      avatar: "https://i.pravatar.cc/150?img=9",
      message: "Can I get a refund for my purchase?",
      time: "1h",
      status: "Pending",
      statusColor: "warning" as const,
      unread: true,
      online: true,
    },
    {
      name: "David Martinez",
      avatar: "https://i.pravatar.cc/150?img=11",
      message: "Is a discount available?",
      time: "2h",
      status: "Open",
      statusColor: "info" as const,
      unread: false,
      online: false,
    },
    {
      name: "Lisa Anderson",
      avatar: "https://i.pravatar.cc/150?img=13",
      message: "When will my order be delivered?",
      time: "3h",
      status: "Open",
      statusColor: "info" as const,
      unread: false,
      online: false,
    },
    {
      name: "James Taylor",
      avatar: "https://i.pravatar.cc/150?img=15",
      message: "Product inquiry about specifications",
      time: "5h",
      status: "Resolved",
      statusColor: "success" as const,
      unread: false,
      online: false,
    },
  ];

  const messages = [
    {
      isCustomer: true,
      text: "Hi, I need help with my recent order. I placed it 3 days ago but haven't received any updates yet.",
      time: "10:45 AM",
    },
    {
      isCustomer: false,
      text: "Hello Sarah! I'd be happy to help you with that. Can you please provide me with your order number so I can look into this for you?",
      time: "10:46 AM",
    },
    {
      isCustomer: true,
      text: "Sure! My order number is ORD-45678. I ordered a laptop and some accessories.",
      time: "10:47 AM",
    },
    {
      isCustomer: false,
      text: "Thank you! Let me check that for you right away. Please give me a moment.",
      time: "10:48 AM",
      typing: false,
    },
  ];

  return (
    <Box sx={{ display: "flex", height: "100vh", backgroundColor: "#f8fafc" }}>
      <Box sx={{ width: 360, backgroundColor: "#fff", borderRight: "1px solid #e5e7eb", display: "flex", flexDirection: "column" }}>
        <Box sx={{ p: 2, borderBottom: "1px solid #e5e7eb" }}>
          <Typography variant="h6" fontWeight={700} mb={2}>
            Omnichannel Inbox
          </Typography>
          <Box sx={{ position: "relative", mb: 2 }}>
            <TextField fullWidth size="small" placeholder="Search conversations..." />
            <Search size={16} style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: "#9ca3af" }} />
          </Box>
          <Stack direction="row" spacing={1} flexWrap="wrap">
            <Button variant="contained" size="small">All (68)</Button>
            <Button variant="outlined" size="small" startIcon={<MessageSquare size={14} />}>
              WhatsApp (12)
            </Button>
            <Button variant="outlined" size="small" startIcon={<Mail size={14} />}>
              Email (18)
            </Button>
            <Button variant="outlined" size="small" startIcon={<Globe size={14} />}>
              Web (5)
            </Button>
          </Stack>
        </Box>

        <Box sx={{ flex: 1, overflow: "auto" }}>
          {conversations.map((conv, i) => (
            <Box
              key={conv.name}
              sx={{
                p: 2,
                borderBottom: "1px solid #e5e7eb",
                backgroundColor: i === 0 ? "#eff6ff" : "transparent",
              }}
            >
              <Stack direction="row" spacing={2} alignItems="flex-start">
                <Box sx={{ position: "relative" }}>
                  <Avatar src={conv.avatar} />
                  {conv.online && (
                    <Box sx={{ position: "absolute", bottom: 0, right: 0, width: 10, height: 10, borderRadius: "50%", backgroundColor: "#22c55e", border: "2px solid #fff" }} />
                  )}
                </Box>
                <Box flex={1} minWidth={0}>
                  <Stack direction="row" justifyContent="space-between" alignItems="center" mb={0.5}>
                    <Typography fontWeight={600} noWrap>{conv.name}</Typography>
                    <Typography variant="caption" color="text.secondary">{conv.time}</Typography>
                  </Stack>
                  <Typography variant="body2" color="text.secondary" noWrap mb={1}>
                    {conv.message}
                  </Typography>
                  <Stack direction="row" spacing={1} alignItems="center">
                    <Chip label={conv.status} color={conv.statusColor} size="small" />
                    {conv.unread && <Box sx={{ width: 8, height: 8, borderRadius: "50%", backgroundColor: "#ef4444" }} />}
                  </Stack>
                </Box>
              </Stack>
            </Box>
          ))}
        </Box>
      </Box>

      <Box sx={{ flex: 1, display: "flex", flexDirection: "column" }}>
        <Box sx={{ backgroundColor: "#fff", borderBottom: "1px solid #e5e7eb", p: 2 }}>
          <Stack direction="row" justifyContent="space-between" alignItems="center">
            <Stack direction="row" spacing={2} alignItems="center">
              <Box sx={{ position: "relative" }}>
                <Avatar src="https://i.pravatar.cc/150?img=5" sx={{ width: 48, height: 48 }} />
                <Box sx={{ position: "absolute", bottom: 0, right: 0, width: 10, height: 10, borderRadius: "50%", backgroundColor: "#22c55e", border: "2px solid #fff" }} />
              </Box>
              <Box>
                <Typography fontWeight={700}>Sarah Johnson</Typography>
                <Stack direction="row" spacing={1} alignItems="center">
                  <Typography variant="body2" color="#16a34a">Online</Typography>
                  <Typography variant="body2" color="text.secondary">• Customer ID: #CUS-1234</Typography>
                </Stack>
              </Box>
            </Stack>
            <Stack direction="row" spacing={1}>
              <Button variant="text" sx={{ minWidth: 40 }}><Phone size={18} /></Button>
              <Button variant="text" sx={{ minWidth: 40 }}><Video size={18} /></Button>
              <Button variant="text" sx={{ minWidth: 40 }}><MoreVertical size={18} /></Button>
            </Stack>
          </Stack>
        </Box>

        <Box sx={{ backgroundColor: "#f1f5f9", px: 2, py: 1 }}>
          <Typography variant="body2" color="text.secondary" align="center">Today, 10:45 AM</Typography>
        </Box>

        <Box sx={{ flex: 1, overflow: "auto", p: 3 }}>
          <Stack spacing={2}>
            {messages.map((msg, i) => (
              <Stack key={i} direction="row" spacing={2} justifyContent={msg.isCustomer ? "flex-start" : "flex-end"}>
                {msg.isCustomer && <Avatar src="https://i.pravatar.cc/150?img=5" sx={{ width: 32, height: 32 }} />}
                <Box sx={{ maxWidth: 520, textAlign: msg.isCustomer ? "left" : "right" }}>
                  <Box
                    sx={{
                      backgroundColor: msg.isCustomer ? "#fff" : "#3b82f6",
                      color: msg.isCustomer ? "text.primary" : "#fff",
                      borderRadius: 2,
                      p: 2,
                      border: msg.isCustomer ? "1px solid #e5e7eb" : "none",
                    }}
                  >
                    <Typography variant="body2">{msg.text}</Typography>
                  </Box>
                  <Typography variant="caption" color="text.secondary" mt={0.5} display="block">
                    {msg.time}
                  </Typography>
                </Box>
                {!msg.isCustomer && <Avatar src="https://i.pravatar.cc/150?img=7" sx={{ width: 32, height: 32 }} />}
              </Stack>
            ))}

            <Stack direction="row" spacing={2} alignItems="center">
              <Avatar src="https://i.pravatar.cc/150?img=5" sx={{ width: 32, height: 32 }} />
              <Box sx={{ backgroundColor: "#fff", border: "1px solid #e5e7eb", borderRadius: 2, px: 2, py: 1.5, display: "flex", alignItems: "center", gap: 1 }}>
                <Box sx={{ width: 6, height: 6, borderRadius: "50%", backgroundColor: "#9ca3af" }} />
                <Box sx={{ width: 6, height: 6, borderRadius: "50%", backgroundColor: "#9ca3af" }} />
                <Box sx={{ width: 6, height: 6, borderRadius: "50%", backgroundColor: "#9ca3af" }} />
                <Typography variant="caption" color="text.secondary">Sarah is typing...</Typography>
              </Box>
            </Stack>
          </Stack>
        </Box>

        <Box sx={{ backgroundColor: "#fff", borderTop: "1px solid #e5e7eb", p: 2 }}>
          <Stack direction="row" spacing={1} alignItems="center" mb={1}>
            <Button variant="text" startIcon={<Bot size={14} />}>
              AI Suggestions
            </Button>
            <Button variant="text" startIcon={<FileText size={14} />}>
              Templates
            </Button>
            <Button variant="text" startIcon={<Languages size={14} />}>
              Translate
            </Button>
          </Stack>
          <Stack direction="row" spacing={1} alignItems="center">
            <Button variant="text" sx={{ minWidth: 40 }}><Paperclip size={18} /></Button>
            <Button variant="text" sx={{ minWidth: 40 }}><Smile size={18} /></Button>
            <TextField fullWidth size="small" placeholder="Type your message..." />
            <Button variant="text" sx={{ minWidth: 40 }}><Mic size={18} /></Button>
            <Button variant="contained" startIcon={<Send size={16} />}>
              Send
            </Button>
          </Stack>
        </Box>
      </Box>

      <Box sx={{ width: 320, backgroundColor: "#fff", borderLeft: "1px solid #e5e7eb", p: 3, overflow: "auto" }}>
        <Box textAlign="center" mb={3}>
          <Avatar src="https://i.pravatar.cc/150?img=5" sx={{ width: 80, height: 80, mx: "auto", mb: 2 }} />
          <Typography variant="h6" fontWeight={700}>Sarah Johnson</Typography>
          <Typography variant="body2" color="text.secondary">Premium Customer</Typography>
          <Stack direction="row" spacing={1} justifyContent="center" mt={2}>
            <Chip label="Active" color="success" size="small" />
            <Chip label="VIP" color="secondary" size="small" />
          </Stack>
        </Box>

        <Stack spacing={3}>
          <Box>
            <Typography variant="overline">Contact Information</Typography>
            <Stack spacing={1} mt={1}>
              <Typography variant="body2" color="text.secondary">Email: sarah.j@email.com</Typography>
              <Typography variant="body2" color="text.secondary">Phone: +1 (555) 123-4567</Typography>
              <Typography variant="body2" color="text.secondary">Location: New York, USA</Typography>
            </Stack>
          </Box>

          <Box>
            <Typography variant="overline">Customer Stats</Typography>
            <Stack spacing={1} mt={1}>
              {[
                { label: "Total Orders", value: "24" },
                { label: "Total Spent", value: "$3,450" },
                { label: "Member Since", value: "Jan 2023" },
                { label: "Satisfaction", value: "98%" },
              ].map((item) => (
                <Stack direction="row" justifyContent="space-between" key={item.label}>
                  <Typography variant="body2" color="text.secondary">{item.label}</Typography>
                  <Typography variant="body2" fontWeight={600}>{item.value}</Typography>
                </Stack>
              ))}
            </Stack>
          </Box>

          <Box>
            <Typography variant="overline">Recent Orders</Typography>
            <Stack spacing={2} mt={1}>
              {[
                { id: "ORD-45678", status: "Processing", statusColor: "warning" as const, desc: "Laptop + Accessories", time: "3 days ago", amount: "$1,299" },
                { id: "ORD-45123", status: "Delivered", statusColor: "success" as const, desc: "Wireless Mouse", time: "1 week ago", amount: "$49" },
              ].map((order) => (
                <Box key={order.id} sx={{ backgroundColor: "#f8fafc", borderRadius: 2, p: 2 }}>
                  <Stack direction="row" justifyContent="space-between" alignItems="center" mb={0.5}>
                    <Typography variant="body2" fontWeight={600}>{order.id}</Typography>
                    <Chip label={order.status} color={order.statusColor} size="small" />
                  </Stack>
                  <Typography variant="caption" color="text.secondary">{order.desc}</Typography>
                  <Stack direction="row" justifyContent="space-between" mt={1}>
                    <Typography variant="caption" color="text.secondary">{order.time}</Typography>
                    <Typography variant="caption" fontWeight={600}>{order.amount}</Typography>
                  </Stack>
                </Box>
              ))}
            </Stack>
          </Box>

          <Box>
            <Typography variant="overline">Quick Actions</Typography>
            <Stack spacing={1} mt={1}>
              <Button variant="contained">View Full Profile</Button>
              <Button variant="outlined">Order History</Button>
              <Button variant="outlined">Add Note</Button>
            </Stack>
          </Box>
        </Stack>
      </Box>
    </Box>
  );
}
