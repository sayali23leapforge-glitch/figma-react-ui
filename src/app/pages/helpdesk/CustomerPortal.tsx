import {
  Box,
  Breadcrumbs,
  Button,
  Card,
  CardContent,
  Chip,
  Divider,
  Grid,
  MenuItem,
  Select,
  Stack,
  Typography,
  Avatar,
} from "@mui/material";
import {
  MessageSquare,
  Phone,
  Mail,
  Book,
  Bell,
  Ticket,
  Zap,
  CheckCircle,
  Star,
  ArrowRight,
  Calendar,
  Tag,
  AlertTriangle,
  User,
  Sparkles,
  Wrench,
  Smartphone,
} from "lucide-react";

export function CustomerPortal() {
  const myTickets = [
    { id: "#TK-2024-146", title: "Unable to access dashboard features", created: "Jan 15, 2024", category: "Technical Support", priority: "High Priority", status: "In Progress", assignedTo: "Alex Morgan" },
    { id: "#TK-2024-142", title: "Billing inquiry for last month", created: "Jan 12, 2024", category: "Billing", priority: "Medium Priority", status: "Open", assignedTo: "Sarah Williams" },
    { id: "#TK-2024-138", title: "Feature request: Export functionality", created: "Jan 08, 2024", category: "Feature Request", priority: "Low Priority", status: "Resolved", assignedTo: "Mike Johnson" },
    { id: "#TK-2024-129", title: "Login issues on mobile app", created: "Jan 05, 2024", category: "Technical Support", priority: "Critical", status: "Closed", assignedTo: "Alex Morgan" },
  ];

  const recentUpdates = [
    { icon: Sparkles, title: "New feature: Export reports", desc: "You can now export your data in multiple formats", time: "2 hours ago" },
    { icon: Wrench, title: "System maintenance completed", desc: "All systems are running smoothly", time: "Yesterday" },
    { icon: Smartphone, title: "Mobile app update available", desc: "Update to version 2.1.0 for new features", time: "3 days ago" },
  ];

  const statusChip = (status: string) => {
    if (status === "Resolved") return { label: status, color: "success" as const };
    if (status === "In Progress") return { label: status, color: "warning" as const };
    if (status === "Open") return { label: status, color: "info" as const };
    return { label: status, color: "default" as const };
  };

  const priorityChip = (priority: string) => {
    if (priority === "Critical") return { label: priority, color: "error" as const };
    if (priority === "High Priority") return { label: priority, color: "warning" as const };
    if (priority === "Medium Priority") return { label: priority, color: "info" as const };
    return { label: priority, color: "default" as const };
  };

  return (
    <Box sx={{ minHeight: "100vh", backgroundColor: "#f8fafc", p: 3 }}>
      <Box sx={{ maxWidth: 1200, mx: "auto" }}>
        <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ xs: "flex-start", md: "center" }} justifyContent="space-between" mb={4}>
          <Stack direction="row" spacing={2} alignItems="center">
            <Box
              sx={{
                width: 48,
                height: 48,
                borderRadius: 2,
                backgroundColor: "#3b82f6",
                color: "#fff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Ticket size={24} />
            </Box>
            <Box>
              <Typography variant="h6" fontWeight={700}>
                HelpDesk Pro
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Customer Support Portal
              </Typography>
            </Box>
          </Stack>
          <Stack direction="row" spacing={2} alignItems="center">
            <Box sx={{ position: "relative" }}>
              <Button variant="outlined" sx={{ minWidth: 44, width: 44, height: 44, borderRadius: "50%" }}>
                <Bell size={18} />
              </Button>
              <Box
                sx={{
                  position: "absolute",
                  top: -4,
                  right: -4,
                  width: 20,
                  height: 20,
                  borderRadius: "50%",
                  backgroundColor: "#ef4444",
                  color: "#fff",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 12,
                }}
              >
                1
              </Box>
            </Box>
            <Stack direction="row" spacing={1.5} alignItems="center">
              <Avatar src="https://i.pravatar.cc/150?img=7" sx={{ width: 40, height: 40 }} />
              <Box>
                <Typography variant="body2" fontWeight={600}>
                  John Smith
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  Premium Customer
                </Typography>
              </Box>
            </Stack>
          </Stack>
        </Stack>

        <Card variant="outlined" sx={{ borderRadius: 2, p: 3, mb: 3 }}>
          <Typography variant="h4" fontWeight={700} mb={1}>
            Welcome back, John!
          </Typography>
          <Typography color="text.secondary" mb={3}>
            Manage your support tickets and get help from our team.
          </Typography>

          <Grid container spacing={2} mb={3}>
            {[
              { label: "Total Tickets", value: "28", icon: Ticket, color: "#dbeafe" },
              { label: "Open Tickets", value: "5", icon: AlertTriangle, color: "#fef3c7" },
              { label: "Resolved", value: "21", icon: CheckCircle, color: "#dcfce7" },
              { label: "Satisfaction Score", value: "4.8", icon: Star, color: "#ede9fe" },
            ].map((stat) => {
              const Icon = stat.icon;
              return (
                <Grid item xs={12} md={3} key={stat.label}>
                  <Box sx={{ backgroundColor: stat.color, borderRadius: 2, p: 2, textAlign: "center" }}>
                    <Stack direction="row" spacing={1} justifyContent="center" alignItems="center" mb={1}>
                      <Icon size={18} />
                      <Typography variant="body2" color="text.secondary">
                        {stat.label}
                      </Typography>
                    </Stack>
                    <Typography variant="h4" fontWeight={700}>{stat.value}</Typography>
                    <Typography variant="body2" color="text.secondary">{stat.label}</Typography>
                  </Box>
                </Grid>
              );
            })}
          </Grid>

          <Box sx={{ backgroundColor: "#3b82f6", borderRadius: 2, p: 3, color: "#fff" }}>
            <Typography variant="h6" fontWeight={700} mb={1}>
              Need Help?
            </Typography>
            <Typography color="#dbeafe" mb={2}>
              Create a new ticket or browse our knowledge base
            </Typography>
            <Stack direction={{ xs: "column", md: "row" }} spacing={2}>
              <Button variant="contained" sx={{ backgroundColor: "#fff", color: "#2563eb" }} startIcon={<MessageSquare size={16} />}>
                Create New Ticket
              </Button>
              <Button variant="contained" sx={{ backgroundColor: "#2563eb" }} startIcon={<Book size={16} />}>
                Knowledge Base
              </Button>
            </Stack>
          </Box>
        </Card>

        <Grid container spacing={3}>
          <Grid item xs={12} lg={8}>
            <Card variant="outlined" sx={{ borderRadius: 2 }}>
              <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ xs: "flex-start", md: "center" }} justifyContent="space-between" p={3}>
                <Typography variant="h6" fontWeight={700}>
                  My Tickets
                </Typography>
                <Select size="small" defaultValue="All Status">
                  <MenuItem value="All Status">All Status</MenuItem>
                  <MenuItem value="Open">Open</MenuItem>
                  <MenuItem value="In Progress">In Progress</MenuItem>
                  <MenuItem value="Resolved">Resolved</MenuItem>
                </Select>
              </Stack>
              <Divider />
              <Stack divider={<Divider />}>
                {myTickets.map((ticket) => {
                  const status = statusChip(ticket.status);
                  const priority = priorityChip(ticket.priority);
                  return (
                    <Box key={ticket.id} sx={{ p: 3 }}>
                      <Stack direction="row" justifyContent="space-between" alignItems="flex-start" mb={1}>
                        <Box>
                          <Stack direction="row" spacing={1} alignItems="center" mb={0.5}>
                            <Typography fontWeight={600}>{ticket.title}</Typography>
                            <Chip label={status.label} color={status.color} size="small" />
                          </Stack>
                          <Typography variant="body2" color="text.secondary">
                            Ticket {ticket.id}
                          </Typography>
                        </Box>
                      </Stack>
                      <Stack direction={{ xs: "column", md: "row" }} spacing={2} color="text.secondary" mt={2}>
                        <Stack direction="row" spacing={1} alignItems="center">
                          <Calendar size={14} />
                          <Typography variant="body2">Created: {ticket.created}</Typography>
                        </Stack>
                        <Stack direction="row" spacing={1} alignItems="center">
                          <Tag size={14} />
                          <Typography variant="body2">{ticket.category}</Typography>
                        </Stack>
                        <Chip label={priority.label} color={priority.color} size="small" />
                      </Stack>
                      <Stack direction="row" spacing={1} alignItems="center" mt={1} color="text.secondary">
                        <User size={14} />
                        <Typography variant="body2">Assigned to {ticket.assignedTo}</Typography>
                      </Stack>
                    </Box>
                  );
                })}
              </Stack>
              <Box sx={{ p: 2, textAlign: "center" }}>
                <Button variant="text" endIcon={<ArrowRight size={16} />}>
                  View All Tickets
                </Button>
              </Box>
            </Card>
          </Grid>

          <Grid item xs={12} lg={4}>
            <Stack spacing={3}>
              <Card variant="outlined" sx={{ borderRadius: 2 }}>
                <CardContent>
                  <Typography fontWeight={700} mb={2}>
                    Support Hours
                  </Typography>
                  <Stack spacing={1}>
                    {[
                      { label: "Monday - Friday", value: "9:00 AM - 6:00 PM" },
                      { label: "Saturday", value: "10:00 AM - 4:00 PM" },
                      { label: "Sunday", value: "Closed" },
                    ].map((item) => (
                      <Stack direction="row" justifyContent="space-between" key={item.label}>
                        <Typography variant="body2" color="text.secondary">{item.label}</Typography>
                        <Typography variant="body2" fontWeight={600}>{item.value}</Typography>
                      </Stack>
                    ))}
                  </Stack>
                  <Divider sx={{ my: 2 }} />
                  <Stack direction="row" spacing={1} alignItems="center" color="#16a34a">
                    <Box sx={{ width: 8, height: 8, borderRadius: "50%", backgroundColor: "#16a34a" }} />
                    <Typography variant="body2" fontWeight={600}>Currently Online</Typography>
                  </Stack>
                </CardContent>
              </Card>

              <Card variant="outlined" sx={{ borderRadius: 2 }}>
                <CardContent>
                  <Typography fontWeight={700} mb={2}>
                    Contact Options
                  </Typography>
                  <Stack spacing={2}>
                    {[
                      { icon: MessageSquare, title: "Live Chat", detail: "Average wait: 2 min", color: "#dbeafe", text: "#2563eb" },
                      { icon: Phone, title: "Phone Support", detail: "+1 (555) 123-4567", color: "#dcfce7", text: "#16a34a" },
                      { icon: Mail, title: "Email Support", detail: "support@helpdesk.com", color: "#ede9fe", text: "#7c3aed" },
                    ].map((item) => {
                      const Icon = item.icon;
                      return (
                        <Box key={item.title} sx={{ p: 2, borderRadius: 2, backgroundColor: item.color, display: "flex", alignItems: "center", gap: 2 }}>
                          <Icon size={18} color={item.text} />
                          <Box flex={1}>
                            <Typography variant="body2" fontWeight={600}>{item.title}</Typography>
                            <Typography variant="caption" color="text.secondary">{item.detail}</Typography>
                          </Box>
                          <ArrowRight size={16} color={item.text} />
                        </Box>
                      );
                    })}
                  </Stack>
                </CardContent>
              </Card>

              <Box sx={{ backgroundColor: "#7c3aed", borderRadius: 2, p: 3, color: "#fff" }}>
                <Box sx={{ width: 48, height: 48, borderRadius: 2, backgroundColor: "#6d28d9", display: "flex", alignItems: "center", justifyContent: "center", mb: 2 }}>
                  <Book size={22} />
                </Box>
                <Typography variant="h6" fontWeight={700} mb={1}>
                  Knowledge Base
                </Typography>
                <Typography variant="body2" color="#e9d5ff" mb={2}>
                  Find answers to common questions and helpful guides
                </Typography>
                <Button variant="contained" sx={{ backgroundColor: "#fff", color: "#7c3aed" }} fullWidth>
                  Browse Articles
                </Button>
              </Box>

              <Card variant="outlined" sx={{ borderRadius: 2 }}>
                <CardContent>
                  <Typography fontWeight={700} mb={2}>
                    Recent Updates
                  </Typography>
                  <Stack spacing={2}>
                    {recentUpdates.map((update) => {
                      const Icon = update.icon;
                      return (
                        <Stack key={update.title} direction="row" spacing={2} alignItems="flex-start">
                          <Icon size={18} />
                          <Box>
                            <Typography variant="body2" fontWeight={600}>{update.title}</Typography>
                            <Typography variant="caption" color="text.secondary">{update.desc}</Typography>
                            <Typography variant="caption" color="text.secondary" display="block" mt={0.5}>{update.time}</Typography>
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
      </Box>
    </Box>
  );
}
