import {
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Divider,
  Grid,
  IconButton,
  Stack,
  Switch,
  Typography,
} from "@mui/material";
import {
  AlertTriangle,
  Bot,
  Building2,
  Check,
  CheckCircle,
  CircleDot,
  Clipboard,
  Edit,
  Eye,
  Mail,
  MessageSquare,
  Phone,
  Search,
  Share2,
} from "lucide-react";

export function TicketCreatedSuccessfully() {
  const nextSteps = [
    { step: 1, title: "Automatic Assignment", desc: "Your ticket has been assigned to Alex Morgan, our technical support specialist.", color: "#3b82f6" },
    { step: 2, title: "Initial Response", desc: "You will receive an initial response within 2 hours during business hours.", color: "#22c55e" },
    { step: 3, title: "Investigation & Resolution", desc: "Our team will investigate and work towards resolving your issue.", color: "#8b5cf6" },
    { step: 4, title: "Closure & Feedback", desc: "Once resolved, we will close the ticket and request your feedback.", color: "#6b7280" },
  ];

  return (
    <Box sx={{ p: 3 }}>
      <Stack direction={{ xs: "column", md: "row" }} spacing={2} justifyContent="space-between" alignItems={{ xs: "flex-start", md: "center" }} mb={3}>
        <Box>
          <Typography variant="h5" fontWeight={700}>Ticket Created Successfully</Typography>
          <Stack direction="row" spacing={1} mt={1}>
            <Typography variant="body2" color="primary">Home</Typography>
            <Typography variant="body2" color="text.secondary">/</Typography>
            <Typography variant="body2" color="primary">Tickets</Typography>
            <Typography variant="body2" color="text.secondary">/</Typography>
            <Typography variant="body2" color="text.primary">Ticket Created</Typography>
          </Stack>
        </Box>
        <Stack direction="row" spacing={2}>
          <Button variant="outlined">View All Tickets</Button>
          <Button variant="contained">Create Another</Button>
        </Stack>
      </Stack>

      <Card variant="outlined" sx={{ borderRadius: 2, mb: 3, backgroundColor: "#f0fdf4" }}>
        <CardContent sx={{ textAlign: "center", py: 4 }}>
          <Box sx={{ width: 72, height: 72, borderRadius: "50%", backgroundColor: "#22c55e", display: "flex", alignItems: "center", justifyContent: "center", mx: "auto", mb: 2 }}>
            <CheckCircle size={34} color="#fff" />
          </Box>
          <Typography variant="h5" fontWeight={700} mb={1}>Ticket Created Successfully!</Typography>
          <Typography variant="body2" color="text.secondary" mb={2}>Your support ticket has been created and assigned to our team.</Typography>
          <Stack direction="row" spacing={1} alignItems="center" justifyContent="center">
            <Typography variant="body2" color="text.secondary">Ticket ID:</Typography>
            <Typography variant="h6" fontWeight={700}>#TK-2024-001</Typography>
            <IconButton size="small" color="primary">
              <Clipboard size={16} />
            </IconButton>
          </Stack>
        </CardContent>
      </Card>

      <Grid container spacing={3}>
        <Grid item xs={12} lg={8}>
          <Card variant="outlined" sx={{ borderRadius: 2 }}>
            <Box sx={{ p: 3, borderBottom: "1px solid", borderColor: "divider" }}>
              <Typography fontWeight={700}>Ticket Details</Typography>
            </Box>

            <Box sx={{ p: 3 }}>
              <Grid container spacing={3} mb={3}>
                <Grid item xs={12} md={6}>
                  <Typography variant="caption" color="text.secondary">Customer</Typography>
                  <Stack direction="row" spacing={2} alignItems="center" mt={1}>
                    <Avatar src="https://i.pravatar.cc/150?img=7" alt="John Smith" />
                    <Box>
                      <Typography fontWeight={600}>John Smith</Typography>
                      <Typography variant="body2" color="text.secondary">john.smith@company.com</Typography>
                    </Box>
                  </Stack>
                </Grid>
                <Grid item xs={12} md={6}>
                  <Typography variant="caption" color="text.secondary">Priority</Typography>
                  <Box mt={1}>
                    <Chip icon={<AlertTriangle size={14} />} label="High" color="error" variant="outlined" />
                  </Box>
                </Grid>
                <Grid item xs={12} md={6}>
                  <Typography variant="caption" color="text.secondary">Category</Typography>
                  <Typography fontWeight={600} mt={1}>Technical Support</Typography>
                </Grid>
                <Grid item xs={12} md={6}>
                  <Typography variant="caption" color="text.secondary">Assigned To</Typography>
                  <Stack direction="row" spacing={1} alignItems="center" mt={1}>
                    <Avatar src="https://i.pravatar.cc/150?img=5" alt="Alex Morgan" sx={{ width: 24, height: 24 }} />
                    <Typography fontWeight={600}>Alex Morgan</Typography>
                  </Stack>
                </Grid>
              </Grid>

              <Box mb={3}>
                <Typography variant="caption" color="text.secondary">Subject</Typography>
                <Typography fontWeight={600} mt={1}>Login issues with mobile application</Typography>
              </Box>

              <Box mb={3}>
                <Typography variant="caption" color="text.secondary">Description</Typography>
                <Typography variant="body2" color="text.secondary" mt={1}>
                  Customer is experiencing login issues with the mobile application. The app crashes when attempting to sign in with their credentials. This has been happening for the past 2 days across multiple devices.
                </Typography>
              </Box>

              <Box>
                <Typography variant="caption" color="text.secondary">Tags</Typography>
                <Stack direction="row" spacing={1} mt={1}>
                  {"mobile, login, crash".split(", ").map((tag) => (
                    <Chip key={tag} label={tag} color="primary" variant="outlined" size="small" />
                  ))}
                </Stack>
              </Box>
            </Box>

            <Box sx={{ p: 3, borderTop: "1px solid", borderColor: "divider", backgroundColor: "#f8fafc" }}>
              <Typography fontWeight={700} mb={2}>What Happens Next?</Typography>
              <Stack spacing={2}>
                {nextSteps.map((item) => (
                  <Stack key={item.step} direction="row" spacing={2} alignItems="flex-start">
                    <Box sx={{ width: 36, height: 36, borderRadius: "50%", backgroundColor: item.color, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700 }}>
                      {item.step}
                    </Box>
                    <Box>
                      <Typography fontWeight={600}>{item.title}</Typography>
                      <Typography variant="body2" color="text.secondary">{item.desc}</Typography>
                    </Box>
                  </Stack>
                ))}
              </Stack>
            </Box>
          </Card>
        </Grid>

        <Grid item xs={12} lg={4}>
          <Stack spacing={3}>
            <Card variant="outlined" sx={{ borderRadius: 2 }}>
              <CardContent>
                <Typography fontWeight={700} mb={2}>Current Status</Typography>
                <Stack spacing={2}>
                  <Box>
                    <Typography variant="caption" color="text.secondary">Status</Typography>
                    <Box mt={1}>
                      <Chip icon={<CircleDot size={14} />} label="Open" color="info" variant="outlined" />
                    </Box>
                  </Box>
                  <Box>
                    <Typography variant="caption" color="text.secondary">Created</Typography>
                    <Typography fontWeight={600} mt={0.5}>Today, 2:30 PM</Typography>
                  </Box>
                  <Box>
                    <Typography variant="caption" color="text.secondary">Last Updated</Typography>
                    <Typography fontWeight={600} mt={0.5}>Today, 2:30 PM</Typography>
                  </Box>
                  <Box>
                    <Typography variant="caption" color="text.secondary">Expected Resolution</Typography>
                    <Typography fontWeight={600} mt={0.5}>Tomorrow, 4:30 PM</Typography>
                  </Box>
                </Stack>
              </CardContent>
            </Card>

            <Card variant="outlined" sx={{ borderRadius: 2 }}>
              <CardContent>
                <Typography fontWeight={700} mb={2}>Customer Information</Typography>
                <Stack direction="row" spacing={2} alignItems="center" mb={2}>
                  <Avatar src="https://i.pravatar.cc/150?img=7" alt="John Smith" sx={{ width: 48, height: 48 }} />
                  <Box>
                    <Typography fontWeight={600}>John Smith</Typography>
                    <Chip label="Premium Customer" size="small" color="secondary" variant="outlined" />
                  </Box>
                </Stack>
                <Stack spacing={1}>
                  <Stack direction="row" spacing={1.5} alignItems="center">
                    <Mail size={16} />
                    <Typography variant="body2" color="text.secondary">john.smith@company.com</Typography>
                  </Stack>
                  <Stack direction="row" spacing={1.5} alignItems="center">
                    <Phone size={16} />
                    <Typography variant="body2" color="text.secondary">+1 (555) 123-4567</Typography>
                  </Stack>
                  <Stack direction="row" spacing={1.5} alignItems="center">
                    <Building2 size={16} />
                    <Typography variant="body2" color="text.secondary">Acme Corporation</Typography>
                  </Stack>
                </Stack>
              </CardContent>
            </Card>

            <Card variant="outlined" sx={{ borderRadius: 2 }}>
              <CardContent>
                <Typography fontWeight={700} mb={2}>Ticket Actions</Typography>
                <Stack spacing={1}>
                  <Button variant="outlined" fullWidth startIcon={<Eye size={16} />}>View Ticket</Button>
                  <Button variant="outlined" fullWidth startIcon={<Edit size={16} />}>Edit Ticket</Button>
                  <Button variant="outlined" fullWidth startIcon={<MessageSquare size={16} />}>Add Comment</Button>
                  <Button variant="outlined" fullWidth startIcon={<Share2 size={16} />}>Share Ticket</Button>
                </Stack>
              </CardContent>
            </Card>

            <Card variant="outlined" sx={{ borderRadius: 2 }}>
              <CardContent>
                <Typography fontWeight={700} mb={2}>Notifications</Typography>
                <Stack spacing={1.5}>
                  {[
                    { label: "Email updates", checked: true },
                    { label: "SMS notifications", checked: false },
                    { label: "Push notifications", checked: true },
                  ].map((item) => (
                    <Stack key={item.label} direction="row" justifyContent="space-between" alignItems="center">
                      <Typography variant="body2" color="text.secondary">{item.label}</Typography>
                      <Switch size="small" defaultChecked={item.checked} />
                    </Stack>
                  ))}
                </Stack>
              </CardContent>
            </Card>
          </Stack>
        </Grid>
      </Grid>
    </Box>
  );
}
