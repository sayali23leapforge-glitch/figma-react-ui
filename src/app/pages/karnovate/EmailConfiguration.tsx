import { useState } from "react";
import { Link as RouterLink } from "react-router";
import {
  Avatar,
  Box,
  Breadcrumbs,
  Button,
  Chip,
  Divider,
  Grid,
  Link as MuiLink,
  Paper,
  Stack,
  Switch,
  TextField,
  Typography,
} from "@mui/material";
import SettingsIcon from "@mui/icons-material/Settings";
import EmailIcon from "@mui/icons-material/Email";
import WebhookIcon from "@mui/icons-material/Webhook";
import VpnKeyIcon from "@mui/icons-material/VpnKey";
import PaletteIcon from "@mui/icons-material/Palette";
import StorageIcon from "@mui/icons-material/Storage";
import RefreshIcon from "@mui/icons-material/Refresh";
import SendIcon from "@mui/icons-material/Send";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";

export function EmailConfiguration() {
  const [smtpHost, setSmtpHost] = useState("smtp.gmail.com");
  const [smtpPort, setSmtpPort] = useState("587");
  const [smtpUsername, setSmtpUsername] = useState("noreply@karnovate.com");
  const [smtpPassword, setSmtpPassword] = useState("************");
  const [fromEmail, setFromEmail] = useState("noreply@karnovate.com");
  const [fromName, setFromName] = useState("Karnovate System");
  const [sslEnabled, setSslEnabled] = useState(true);
  const [connectionSuccess] = useState(true);

  return (
    <Box sx={{ display: "flex", minHeight: "100vh", bgcolor: "#f8fafc" }}>
      <Box sx={{ width: 260, bgcolor: "#1e293b", color: "#fff", display: "flex", flexDirection: "column" }}>
        <Box sx={{ p: 2, borderBottom: "1px solid #334155" }}>
          <Stack direction="row" spacing={1.5} alignItems="center" sx={{ mb: 2 }}>
            <Box sx={{ width: 40, height: 40, bgcolor: "#f97316", borderRadius: 2, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Typography fontWeight={700}>K</Typography>
            </Box>
            <Box>
              <Typography fontWeight={600}>Karnovate</Typography>
              <Typography variant="caption" sx={{ color: "#94a3b8" }}>
                Enterprise Suite
              </Typography>
            </Box>
          </Stack>
          <Stack direction="row" spacing={1} alignItems="center" sx={{ px: 1.5, py: 0.5, bgcolor: "#14532d", borderRadius: 1, fontSize: 12 }}>
            <Box sx={{ width: 8, height: 8, bgcolor: "#22c55e", borderRadius: "50%" }} />
            <Typography variant="caption" sx={{ color: "#dcfce7" }}>
              Production
            </Typography>
          </Stack>
        </Box>

        <Box sx={{ p: 2, borderBottom: "1px solid #334155" }}>
          <Stack direction="row" spacing={1.5} alignItems="center">
            <Avatar sx={{ bgcolor: "#f97316", width: 40, height: 40 }}>IA</Avatar>
            <Box>
              <Typography variant="body2" fontWeight={600}>
                IAM Admin
              </Typography>
              <Typography variant="caption" sx={{ color: "#94a3b8" }}>
                Identity & Access
              </Typography>
            </Box>
          </Stack>
        </Box>

        <Box sx={{ p: 2, flex: 1 }}>
          <Stack spacing={2}>
            <Button component={RouterLink} to="/karnovate" sx={{ justifyContent: "space-between", color: "#cbd5f5" }}>
              <Typography variant="body2">Dashboard</Typography>
              <Chip label="12" size="small" sx={{ bgcolor: "#334155", color: "#e2e8f0" }} />
            </Button>

            <Box>
              <Typography variant="caption" sx={{ color: "#94a3b8", px: 1, display: "block", mb: 1 }}>
                CORE MANAGEMENT
              </Typography>
              <Stack spacing={0.5}>
                <Button component={RouterLink} to="/karnovate/tenants" sx={{ justifyContent: "space-between", color: "#cbd5f5" }}>
                  <Typography variant="body2">Tenants</Typography>
                  <Chip label="8" size="small" sx={{ bgcolor: "#334155", color: "#e2e8f0" }} />
                </Button>
                <Button component={RouterLink} to="/karnovate/users" sx={{ justifyContent: "space-between", color: "#cbd5f5" }}>
                  <Typography variant="body2">Users</Typography>
                  <Chip label="247" size="small" sx={{ bgcolor: "#334155", color: "#e2e8f0" }} />
                </Button>
              </Stack>
            </Box>

            <Box>
              <Typography variant="caption" sx={{ color: "#94a3b8", px: 1, display: "block", mb: 1 }}>
                SECURITY
              </Typography>
              <Stack spacing={0.5}>
                <Button component={RouterLink} to="/karnovate/security-policies-overview" sx={{ justifyContent: "flex-start", color: "#cbd5f5" }}>
                  <Typography variant="body2">Security Policies</Typography>
                </Button>
                <Button component={RouterLink} to="/karnovate/audit-history" sx={{ justifyContent: "space-between", color: "#cbd5f5" }}>
                  <Typography variant="body2">Audit Logs</Typography>
                  <Box sx={{ width: 8, height: 8, bgcolor: "#ef4444", borderRadius: "50%" }} />
                </Button>
              </Stack>
            </Box>

            <Box>
              <Typography variant="caption" sx={{ color: "#94a3b8", px: 1, display: "block", mb: 1 }}>
                ANALYTICS
              </Typography>
              <Stack spacing={0.5}>
                <Button component={RouterLink} to="/karnovate/reports-analytics" sx={{ justifyContent: "flex-start", color: "#cbd5f5" }}>
                  <Typography variant="body2">Reports</Typography>
                </Button>
                <Button sx={{ justifyContent: "space-between", color: "#cbd5f5" }}>
                  <Typography variant="body2">Alerts</Typography>
                  <Chip label="3" size="small" sx={{ bgcolor: "#dc2626", color: "#fff" }} />
                </Button>
              </Stack>
            </Box>

            <Button sx={{ justifyContent: "flex-start", color: "#cbd5f5", bgcolor: "#334155" }}>
              <SettingsIcon sx={{ fontSize: 18, mr: 1 }} />
              <Typography variant="body2">Advanced Settings</Typography>
            </Button>
          </Stack>
        </Box>

        <Box sx={{ p: 2, borderTop: "1px solid #334155" }}>
          <Stack direction="row" spacing={1.5} alignItems="center">
            <Avatar src="https://i.pravatar.cc/150?img=12" sx={{ width: 32, height: 32 }} />
            <Box>
              <Typography variant="body2" fontWeight={600}>
                Michael Chen
              </Typography>
              <Typography variant="caption" sx={{ color: "#94a3b8" }}>
                Super Admin
              </Typography>
            </Box>
          </Stack>
        </Box>
      </Box>

      <Box sx={{ flex: 1 }}>
        <Box sx={{ bgcolor: "#fff", borderBottom: "1px solid", borderColor: "divider", px: 4, py: 3 }}>
          <Typography variant="h5" fontWeight={600} color="text.primary" sx={{ mb: 1 }}>
            System Settings
          </Typography>
          <Breadcrumbs sx={{ color: "text.secondary" }}>
            <MuiLink component={RouterLink} to="/karnovate" underline="hover" color="inherit">
              Home
            </MuiLink>
            <Typography color="text.secondary">IAM</Typography>
            <Typography color="text.primary">System Settings</Typography>
          </Breadcrumbs>
        </Box>

        <Box sx={{ display: "flex" }}>
          <Box sx={{ width: 300, bgcolor: "#fff", borderRight: "1px solid", borderColor: "divider", p: 3 }}>
            <Box sx={{ mb: 3 }}>
              <Typography variant="subtitle2" fontWeight={700} color="text.primary" sx={{ mb: 1 }}>
                Configuration
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Manage system-wide settings
              </Typography>
            </Box>

            <Stack spacing={1}>
              <Button component={RouterLink} to="/karnovate/settings-page" startIcon={<SettingsIcon />} sx={{ justifyContent: "flex-start" }}>
                General Settings
              </Button>
              <Button
                component={RouterLink}
                to="/karnovate/email-configuration"
                startIcon={<EmailIcon />}
                variant="contained"
                sx={{ justifyContent: "flex-start" }}
              >
                Email Configuration
              </Button>
              <Button startIcon={<WebhookIcon />} sx={{ justifyContent: "flex-start" }}>
                Webhooks
              </Button>
              <Button component={RouterLink} to="/karnovate/system-settings-api-keys" startIcon={<VpnKeyIcon />} sx={{ justifyContent: "flex-start" }}>
                API Keys
              </Button>
              <Button component={RouterLink} to="/karnovate/branding-configuration" startIcon={<PaletteIcon />} sx={{ justifyContent: "flex-start" }}>
                Branding Settings
              </Button>
              <Button startIcon={<StorageIcon />} sx={{ justifyContent: "flex-start" }}>
                Environment
              </Button>
            </Stack>
          </Box>

          <Box sx={{ flex: 1, p: 4 }}>
            <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }} justifyContent="space-between" sx={{ mb: 2 }}>
              <Box>
                <Typography variant="h6" fontWeight={600} color="text.primary">
                  Email Configuration
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Configure email server settings and templates
                </Typography>
              </Box>
              <Stack direction="row" spacing={1.5}>
                <Button startIcon={<RefreshIcon />} color="inherit">
                  Change History
                </Button>
                <Button variant="contained">Save All Changes</Button>
              </Stack>
            </Stack>

            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
              Last updated: Dec 28, 2024 at 3:42 PM
            </Typography>

            <Paper variant="outlined" sx={{ p: 3, borderRadius: 2 }}>
              <Grid container spacing={2} sx={{ mb: 2 }}>
                <Grid item xs={12} md={6}>
                  <TextField label="SMTP Host" value={smtpHost} onChange={(e) => setSmtpHost(e.target.value)} fullWidth />
                </Grid>
                <Grid item xs={12} md={6}>
                  <TextField label="SMTP Port" value={smtpPort} onChange={(e) => setSmtpPort(e.target.value)} fullWidth />
                </Grid>
              </Grid>
              <Grid container spacing={2} sx={{ mb: 2 }}>
                <Grid item xs={12} md={6}>
                  <TextField label="SMTP Username" value={smtpUsername} onChange={(e) => setSmtpUsername(e.target.value)} fullWidth />
                </Grid>
                <Grid item xs={12} md={6}>
                  <TextField
                    label="SMTP Password"
                    type="password"
                    value={smtpPassword}
                    onChange={(e) => setSmtpPassword(e.target.value)}
                    fullWidth
                  />
                </Grid>
              </Grid>
              <Grid container spacing={2} sx={{ mb: 2 }}>
                <Grid item xs={12} md={6}>
                  <TextField label="From Email Address" type="email" value={fromEmail} onChange={(e) => setFromEmail(e.target.value)} fullWidth />
                </Grid>
                <Grid item xs={12} md={6}>
                  <TextField label="From Display Name" value={fromName} onChange={(e) => setFromName(e.target.value)} fullWidth />
                </Grid>
              </Grid>

              <Box sx={{ mb: 2 }}>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                  Enable SSL/TLS
                </Typography>
                <Switch checked={sslEnabled} onChange={(e) => setSslEnabled(e.target.checked)} />
              </Box>

              <Box sx={{ mb: 3 }}>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                  Test Connection
                </Typography>
                <Button variant="contained" startIcon={<SendIcon />}>
                  Send Test Email
                </Button>
              </Box>

              {connectionSuccess && (
                <Paper variant="outlined" sx={{ p: 2, borderRadius: 2, bgcolor: "#f0fdf4", borderColor: "#bbf7d0" }}>
                  <Stack direction="row" spacing={1.5} alignItems="center">
                    <CheckCircleIcon sx={{ color: "#16a34a" }} />
                    <Box>
                      <Typography fontWeight={600} sx={{ color: "#166534" }}>
                        Connected Successfully
                      </Typography>
                      <Typography variant="body2" sx={{ color: "#15803d" }}>
                        Last test: Dec 28, 2024 at 3:35 PM
                      </Typography>
                    </Box>
                  </Stack>
                </Paper>
              )}
            </Paper>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
