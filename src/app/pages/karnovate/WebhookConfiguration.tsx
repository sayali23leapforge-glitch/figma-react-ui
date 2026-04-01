import { Link as RouterLink } from "react-router";
import {
  Box,
  Stack,
  Typography,
  Card,
  Button,
  Chip,
  IconButton,
  Divider,
  Link,
} from "@mui/material";
import { RotateCw, Settings, Mail, Webhook, Key, Palette, Server, Edit, Trash2 } from "lucide-react";

export function WebhookConfiguration() {
  const webhooks = [
    {
      id: "1",
      name: "User Registration",
      status: "Active",
      endpoint: "https://api.example.com/webhooks/users",
      events: ["user.created", "user.updated"],
      lastTriggered: "Dec 28, 2024 at 2:15 PM",
      successRate: "98.5%",
      testStatus: "Pass",
    },
    {
      id: "2",
      name: "Payment Processing",
      status: "Warning",
      endpoint: "https://payments.example.com/notify",
      events: ["payment.completed", "payment.failed"],
      lastTriggered: "Dec 28, 2024 at 1:45 PM",
      successRate: "85.2%",
      testStatus: "Pass",
    },
    {
      id: "3",
      name: "Security Alerts",
      status: "Active",
      endpoint: "https://security.example.com/alerts",
      events: ["security.breach", "login.failed"],
      lastTriggered: "Dec 27, 2024 at 11:30 AM",
      successRate: "99.1%",
      testStatus: "Pass",
    },
  ];

  const menuItems = [
    { label: "General Settings", icon: Settings, to: "/karnovate/settings/general" },
    { label: "Email Configuration", icon: Mail, to: "/karnovate/settings/email" },
    { label: "Webhooks", icon: Webhook, to: "/karnovate/settings/webhooks", active: true },
    { label: "API Keys", icon: Key, to: "/karnovate/settings/api-keys" },
    { label: "Branding Settings", icon: Palette, to: "/karnovate/settings/branding" },
    { label: "Environment", icon: Server, to: "/karnovate/settings/environment" },
  ];

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#f5f7fb" }}>
      <Box sx={{ bgcolor: "common.white", borderBottom: "1px solid", borderColor: "divider" }}>
        <Stack
          direction={{ xs: "column", md: "row" }}
          spacing={2}
          alignItems={{ xs: "flex-start", md: "center" }}
          justifyContent="space-between"
          sx={{ px: { xs: 3, md: 8 }, py: 3 }}
        >
          <Box>
            <Typography variant="h5" fontWeight={700} color="text.primary">
              System Settings
            </Typography>
            <Stack direction="row" spacing={1} alignItems="center" sx={{ mt: 1, color: "text.secondary" }}>
              <Link component={RouterLink} to="/" underline="hover" color="inherit">
                Home
              </Link>
              <Typography variant="body2">/</Typography>
              <Link component={RouterLink} to="/karnovate" underline="hover" color="inherit">
                IAM
              </Link>
              <Typography variant="body2">/</Typography>
              <Typography variant="body2" color="text.primary">
                System Settings
              </Typography>
            </Stack>
          </Box>
          <Stack direction="row" spacing={2}>
            <Button variant="outlined" startIcon={<RotateCw size={16} />}>
              Change History
            </Button>
            <Button variant="contained">Save All Changes</Button>
          </Stack>
        </Stack>
      </Box>

      <Stack direction={{ xs: "column", lg: "row" }} spacing={3} sx={{ px: { xs: 3, md: 8 }, py: 4 }}>
        <Card sx={{ width: { xs: "100%", lg: 320 }, p: 3 }}>
          <Typography variant="subtitle2" fontWeight={700} color="text.primary">
            Configuration
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5, mb: 2 }}>
            Manage system-wide settings
          </Typography>
          <Stack spacing={1}>
            {menuItems.map((item) => {
              const Icon = item.icon;
              return (
                <Box
                  key={item.label}
                  component={RouterLink}
                  to={item.to}
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1.5,
                    px: 2,
                    py: 1.5,
                    borderRadius: 2,
                    textDecoration: "none",
                    color: item.active ? "primary.main" : "text.secondary",
                    bgcolor: item.active ? "primary.50" : "transparent",
                    borderLeft: item.active ? "3px solid" : "3px solid transparent",
                    borderLeftColor: item.active ? "primary.main" : "transparent",
                    "&:hover": { bgcolor: "action.hover" },
                  }}
                >
                  <Icon size={18} />
                  <Typography variant="body2" fontWeight={item.active ? 600 : 500} color="inherit">
                    {item.label}
                  </Typography>
                </Box>
              );
            })}
          </Stack>
        </Card>

        <Box sx={{ flex: 1 }}>
          <Card sx={{ p: { xs: 3, md: 4 } }}>
            <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ xs: "flex-start", md: "center" }} justifyContent="space-between" sx={{ mb: 3 }}>
              <Box>
                <Typography variant="h6" fontWeight={700} color="text.primary">
                  Webhook Configuration
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Configure webhooks for real-time notifications
                </Typography>
              </Box>
              <Typography variant="caption" color="text.secondary">
                Last updated: Dec 28, 2024 at 3:42 PM
              </Typography>
            </Stack>

            <Stack spacing={3}>
              {webhooks.map((webhook) => (
                <Card key={webhook.id} variant="outlined" sx={{ p: 3 }}>
                  <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ xs: "flex-start", md: "center" }} justifyContent="space-between">
                    <Stack direction="row" spacing={2} alignItems="center">
                      <Box
                        sx={{
                          width: 10,
                          height: 10,
                          borderRadius: "50%",
                          bgcolor: webhook.status === "Active" ? "success.main" : "warning.main",
                        }}
                      />
                      <Box>
                        <Typography variant="subtitle1" fontWeight={700} color="text.primary">
                          {webhook.name}
                        </Typography>
                        <Chip
                          label={webhook.status}
                          size="small"
                          color={webhook.status === "Active" ? "success" : "warning"}
                          sx={{ mt: 1 }}
                        />
                      </Box>
                    </Stack>
                    <Stack direction="row" spacing={1}>
                      <IconButton size="small">
                        <Edit size={16} />
                      </IconButton>
                      <IconButton size="small" color="error">
                        <Trash2 size={16} />
                      </IconButton>
                    </Stack>
                  </Stack>

                  <Box sx={{ mt: 3 }}>
                    <Typography variant="caption" color="text.secondary" display="block" gutterBottom>
                      Endpoint URL
                    </Typography>
                    <Box
                      sx={{
                        bgcolor: "grey.50",
                        borderRadius: 2,
                        border: "1px solid",
                        borderColor: "divider",
                        px: 2,
                        py: 1.5,
                        fontFamily: "'JetBrains Mono', monospace",
                        fontSize: 13,
                        wordBreak: "break-all",
                      }}
                    >
                      {webhook.endpoint}
                    </Box>
                  </Box>

                  <Box sx={{ mt: 3 }}>
                    <Typography variant="caption" color="text.secondary" display="block" gutterBottom>
                      Events
                    </Typography>
                    <Stack direction="row" spacing={1} flexWrap="wrap">
                      {webhook.events.map((event) => (
                        <Chip key={event} label={event} size="small" color="primary" variant="outlined" />
                      ))}
                    </Stack>
                  </Box>

                  <Divider sx={{ my: 2 }} />
                  <Stack direction={{ xs: "column", sm: "row" }} spacing={2} alignItems={{ xs: "flex-start", sm: "center" }} justifyContent="space-between">
                    <Typography variant="caption" color="text.secondary">
                      Last triggered: {webhook.lastTriggered}
                    </Typography>
                    <Stack direction="row" spacing={2}>
                      <Typography variant="caption" color="success.main">
                        Success Rate: {webhook.successRate}
                      </Typography>
                      <Typography variant="caption" color="primary.main">
                        Test: {webhook.testStatus}
                      </Typography>
                    </Stack>
                  </Stack>
                </Card>
              ))}
            </Stack>
          </Card>
        </Box>
      </Stack>
    </Box>
  );
}
