import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Divider,
  Grid,
  Stack,
  TextField,
  Typography,
  Avatar,
} from "@mui/material";
import {
  Send,
  Package,
  RefreshCw,
  UserPlus,
  Search,
  DollarSign,
  MessageSquare,
  ShoppingBag,
  User,
  Tag,
  Clock,
  CheckCircle,
  Save,
} from "lucide-react";

export function ChatMessage() {
  const quickActions = [
    { icon: Search, title: "Look up Order", subtitle: "Search order #ORD-78432", color: { bg: "#fffbeb", border: "#fde68a" } },
    { icon: Package, title: "Track Package", subtitle: "View delivery details", color: { bg: "#ecfdf3", border: "#bbf7d0" } },
    { icon: DollarSign, title: "Process Refund", subtitle: "Issue replacement/refund", color: { bg: "#fef2f2", border: "#fecaca" } },
    { icon: UserPlus, title: "Escalate", subtitle: "Transfer to supervisor", color: { bg: "#f5f3ff", border: "#ddd6fe" } },
  ];

  const customerHistory = [
    { icon: ShoppingBag, title: "Last Order", subtitle: "Order #ORD-78432 · 2 days ago", color: "#dcfce7" },
    { icon: MessageSquare, title: "Previous Chat", subtitle: "Account upgrade · 1 week ago", color: "#dbeafe" },
    { icon: User, title: "Customer Since", subtitle: "March 2023 · Premium Member", color: "#fef3c7" },
  ];

  return (
    <Box sx={{ p: 3 }}>
      <Stack direction={{ xs: "column", md: "row" }} spacing={2} justifyContent="space-between" alignItems={{ xs: "flex-start", md: "center" }} mb={3}>
        <Box>
          <Typography variant="h4" fontWeight={700}>
            Chat Message
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Live chat processing and real-time support
          </Typography>
        </Box>
        <Button variant="contained" startIcon={<MessageSquare size={16} />}>
          Live Chat
        </Button>
      </Stack>

      <Box sx={{ backgroundColor: "#eff6ff", border: "1px solid #bfdbfe", borderRadius: 2, p: 2, mb: 2 }}>
        <Stack direction="row" spacing={2} alignItems="center">
          <Box
            sx={{
              width: 40,
              height: 40,
              borderRadius: "50%",
              backgroundColor: "#3b82f6",
              color: "#fff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <MessageSquare size={20} />
          </Box>
          <Box flex={1}>
            <Typography fontWeight={700}>New Chat Message Received</Typography>
            <Typography variant="body2" color="text.secondary">
              Live chat conversation in progress
            </Typography>
          </Box>
          <Chip label="Active now" color="success" size="small" />
        </Stack>
      </Box>

      <Box sx={{ backgroundColor: "#eff6ff", border: "1px solid #bfdbfe", borderRadius: 2, p: 1.5, mb: 3 }}>
        <Stack direction="row" spacing={1.5} alignItems="center">
          <MessageSquare size={16} color="#2563eb" />
          <Typography variant="body2" color="#1e3a8a">
            <strong>Chat Active:</strong> Customer is waiting for response • Auto-assigned to chat support
          </Typography>
        </Stack>
      </Box>

      <Grid container spacing={3}>
        <Grid item xs={12} lg={8}>
          <Card variant="outlined" sx={{ borderRadius: 2, display: "flex", flexDirection: "column", height: 600 }}>
            <Stack direction="row" spacing={2} alignItems="center" p={2} borderBottom="1px solid" borderColor="divider">
              <Avatar src="https://i.pravatar.cc/150?img=5" />
              <Box>
                <Typography fontWeight={700}>Emma Thompson</Typography>
                <Typography variant="body2" color="text.secondary">
                  Customer • Premium Plan
                </Typography>
              </Box>
              <Box flex={1} />
              <Chip label="Online" color="success" size="small" />
            </Stack>

            <Box sx={{ flex: 1, overflowY: "auto", p: 2, backgroundColor: "#f8fafc" }}>
              <Stack spacing={2}>
                {["Hi! I need help with my recent order. The tracking shows it was delivered but I haven't received it.",
                  "Order number is #ORD-78432. Can you please check what happened?"]
                  .map((message, index) => (
                    <Stack direction="row" spacing={2} key={message}>
                      <Avatar src="https://i.pravatar.cc/150?img=5" sx={{ width: 32, height: 32 }} />
                      <Box>
                        <Box sx={{ backgroundColor: "#fff", borderRadius: 2, p: 2, boxShadow: 1, maxWidth: 520 }}>
                          <Typography variant="body2">{message}</Typography>
                        </Box>
                        <Typography variant="caption" color="text.secondary" mt={0.5} display="block">
                          {index === 0 ? "2:34 PM" : "2:35 PM"}
                        </Typography>
                      </Box>
                    </Stack>
                  ))}

                <Stack direction="row" spacing={2} justifyContent="flex-end">
                  <Box sx={{ textAlign: "right" }}>
                    <Box sx={{ backgroundColor: "#3b82f6", borderRadius: 2, p: 2, boxShadow: 1, maxWidth: 520 }}>
                      <Typography variant="body2" color="#fff">
                        Hello Emma! I'd be happy to help you with your order. Let me look that up for you right away.
                      </Typography>
                    </Box>
                    <Typography variant="caption" color="text.secondary" mt={0.5} display="block">
                      Just now
                    </Typography>
                  </Box>
                  <Avatar src="https://i.pravatar.cc/150?img=7" sx={{ width: 32, height: 32 }} />
                </Stack>
              </Stack>
            </Box>

            <Box sx={{ p: 2, borderTop: "1px solid #e5e7eb" }}>
              <Stack direction="row" spacing={2}>
                <TextField fullWidth size="small" placeholder="Type your message..." />
                <Button variant="contained" sx={{ minWidth: 48 }}>
                  <Send size={18} />
                </Button>
              </Stack>
            </Box>
          </Card>
        </Grid>

        <Grid item xs={12} lg={4}>
          <Stack spacing={3}>
            <Card variant="outlined" sx={{ borderRadius: 2 }}>
              <CardContent>
                <Typography fontWeight={700} mb={2}>
                  Customer Information
                </Typography>

                <Stack direction="row" spacing={2} alignItems="center" mb={3}>
                  <Avatar src="https://i.pravatar.cc/150?img=5" sx={{ width: 64, height: 64 }} />
                  <Box>
                    <Typography fontWeight={700}>Emma Thompson</Typography>
                    <Typography variant="body2" color="text.secondary">
                      emma.thompson@email.com
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Premium Customer • ID: CX-2821
                    </Typography>
                  </Box>
                </Stack>

                <Stack spacing={1.5}>
                  {[
                    { label: "Chat Started", value: "2:34 PM" },
                    { label: "Duration", value: "4 min" },
                  ].map((item) => (
                    <Stack direction="row" justifyContent="space-between" key={item.label}>
                      <Typography variant="body2" color="text.secondary">
                        {item.label}:
                      </Typography>
                      <Typography variant="body2" fontWeight={600}>
                        {item.value}
                      </Typography>
                    </Stack>
                  ))}
                  <Stack direction="row" justifyContent="space-between">
                    <Typography variant="body2" color="text.secondary">Status:</Typography>
                    <Chip label="Active" color="success" size="small" />
                  </Stack>
                  <Stack direction="row" justifyContent="space-between">
                    <Typography variant="body2" color="text.secondary">Priority:</Typography>
                    <Chip label="Medium" color="warning" size="small" />
                  </Stack>
                  <Stack direction="row" justifyContent="space-between">
                    <Typography variant="body2" color="text.secondary">Topic:</Typography>
                    <Chip label="Order Issue" color="info" size="small" />
                  </Stack>
                </Stack>
              </CardContent>
            </Card>

            <Card variant="outlined" sx={{ borderRadius: 2 }}>
              <CardContent>
                <Typography fontWeight={700} mb={2}>
                  Quick Actions
                </Typography>
                <Stack spacing={2}>
                  {quickActions.map((action) => {
                    const Icon = action.icon;
                    return (
                      <Box
                        key={action.title}
                        sx={{
                          p: 2,
                          borderRadius: 2,
                          border: `1px solid ${action.color.border}`,
                          backgroundColor: action.color.bg,
                          display: "flex",
                          alignItems: "center",
                          gap: 2,
                        }}
                      >
                        <Icon size={20} />
                        <Box>
                          <Typography variant="body2" fontWeight={600}>
                            {action.title}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            {action.subtitle}
                          </Typography>
                        </Box>
                      </Box>
                    );
                  })}
                </Stack>
              </CardContent>
            </Card>

            <Card variant="outlined" sx={{ borderRadius: 2 }}>
              <CardContent>
                <Typography fontWeight={700} mb={2}>
                  Customer History
                </Typography>
                <Stack spacing={2}>
                  {customerHistory.map((item) => {
                    const Icon = item.icon;
                    return (
                      <Stack direction="row" spacing={2} alignItems="center" key={item.title}>
                        <Box
                          sx={{
                            width: 40,
                            height: 40,
                            borderRadius: "50%",
                            backgroundColor: item.color,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          <Icon size={18} />
                        </Box>
                        <Box>
                          <Typography variant="body2" fontWeight={600}>
                            {item.title}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            {item.subtitle}
                          </Typography>
                        </Box>
                      </Stack>
                    );
                  })}
                </Stack>
              </CardContent>
            </Card>
          </Stack>
        </Grid>
      </Grid>

      <Stack direction={{ xs: "column", md: "row" }} spacing={2} mt={3}>
        <Button variant="contained" color="success" startIcon={<CheckCircle size={16} />}>
          Resolve Chat
        </Button>
        <Button variant="contained" color="warning" startIcon={<RefreshCw size={16} />}>
          Transfer
        </Button>
        <Button variant="contained" startIcon={<Save size={16} />}>
          Save Chat
        </Button>
        <Button variant="contained" color="secondary" startIcon={<Tag size={16} />}>
          Add Tags
        </Button>
        <Button variant="outlined" startIcon={<Clock size={16} />}>
          Snooze
        </Button>
      </Stack>
    </Box>
  );
}
