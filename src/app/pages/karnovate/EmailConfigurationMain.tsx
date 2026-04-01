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
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import HelpOutlineIcon from "@mui/icons-material/HelpOutline";
import DescriptionIcon from "@mui/icons-material/Description";
import HeadsetMicIcon from "@mui/icons-material/HeadsetMic";
import RefreshIcon from "@mui/icons-material/Refresh";
import SendIcon from "@mui/icons-material/Send";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";

export function EmailConfigurationMain() {
  const [sslEnabled, setSslEnabled] = useState(true);
  const [smtpHost, setSmtpHost] = useState("smtp.gmail.com");
  const [smtpPort, setSmtpPort] = useState("587");
  const [smtpUsername, setSmtpUsername] = useState("noreply@karnovate.com");
  const [smtpPassword, setSmtpPassword] = useState("************");
  const [fromEmail, setFromEmail] = useState("noreply@karnovate.com");
  const [fromName, setFromName] = useState("Karnovate System");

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
          <Stack direction="row" spacing={1} alignItems="center" sx={{ px: 1.5, py: 1, bgcolor: "rgba(34,197,94,0.2)", borderRadius: 1 }}>
            <Box sx={{ width: 8, height: 8, bgcolor: "#22c55e", borderRadius: "50%" }} />
            <Typography variant="body2" sx={{ color: "#86efac" }}>
              Production
            </Typography>
          </Stack>
        </Box>

        <Box sx={{ p: 2, borderBottom: "1px solid #334155" }}>
          <Stack direction="row" spacing={1.5} alignItems="center" justifyContent="space-between">
            <Stack direction="row" spacing={1.5} alignItems="center">
              <Avatar sx={{ bgcolor: "#f97316", width: 32, height: 32 }}>IA</Avatar>
              <Box>
                <Typography variant="body2" fontWeight={600}>
                  IAM Admin
                </Typography>
                <Typography variant="caption" sx={{ color: "#94a3b8" }}>
                  Identity & Access
                </Typography>
              </Box>
            </Stack>
            <ExpandMoreIcon sx={{ color: "#94a3b8", fontSize: 18 }} />
          </Stack>
        </Box>

        <Box sx={{ flex: 1, py: 2 }}>
          <Stack spacing={0.5}>
            <Button component={RouterLink} to="/karnovate" startIcon={<SettingsIcon />} sx={{ justifyContent: "space-between", color: "#cbd5f5", px: 2 }}>
              <span>Dashboard</span>
              <Chip label="12" size="small" sx={{ bgcolor: "#2563eb", color: "#fff" }} />
            </Button>

            <Typography variant="caption" sx={{ color: "#94a3b8", px: 2, pt: 2 }}>
              CORE MANAGEMENT
            </Typography>

            <Button component={RouterLink} to="/karnovate/tenants" startIcon={<StorageIcon />} sx={{ justifyContent: "space-between", color: "#cbd5f5", px: 2 }}>
              <span>Tenants</span>
              <Chip label="8" size="small" sx={{ bgcolor: "#334155", color: "#e2e8f0" }} />
            </Button>
            <Button component={RouterLink} to="/karnovate/users" startIcon={<SettingsIcon />} sx={{ justifyContent: "space-between", color: "#cbd5f5", px: 2 }}>
              <span>Users</span>
              <Chip label="247" size="small" sx={{ bgcolor: "#334155", color: "#e2e8f0" }} />
            </Button>

            <Typography variant="caption" sx={{ color: "#94a3b8", px: 2, pt: 2 }}>
              SECURITY
            </Typography>
            <Button component={RouterLink} to="/karnovate/security/policies" startIcon={<SettingsIcon />} sx={{ justifyContent: "flex-start", color: "#cbd5f5", px: 2 }}>
              Security Policies
            </Button>
            <Button component={RouterLink} to="/karnovate/security/sessions" startIcon={<SettingsIcon />} sx={{ justifyContent: "flex-start", color: "#cbd5f5", px: 2 }}>
              Sessions & Tokens
            </Button>
            <Button component={RouterLink} to="/karnovate/audit-logs" startIcon={<SettingsIcon />} sx={{ justifyContent: "space-between", color: "#cbd5f5", px: 2 }}>
              <span>Audit Logs</span>
              <Box sx={{ width: 8, height: 8, bgcolor: "#ef4444", borderRadius: "50%" }} />
            </Button>

            <Typography variant="caption" sx={{ color: "#94a3b8", px: 2, pt: 2 }}>
              ANALYTICS
            </Typography>
            <Button component={RouterLink} to="/karnovate/reports" startIcon={<SettingsIcon />} sx={{ justifyContent: "flex-start", color: "#cbd5f5", px: 2 }}>
              Reports
            </Button>
            <Button component={RouterLink} to="/karnovate/alerts" startIcon={<SettingsIcon />} sx={{ justifyContent: "space-between", color: "#cbd5f5", px: 2 }}>
              <span>Alerts</span>
              <Chip label="3" size="small" sx={{ bgcolor: "#dc2626", color: "#fff" }} />
            </Button>

            <Button component={RouterLink} to="/karnovate/settings" startIcon={<SettingsIcon />} sx={{ justifyContent: "flex-start", color: "#fff", px: 2, bgcolor: "#334155", borderLeft: "4px solid #f97316" }}>
              Advanced Settings
            </Button>
          </Stack>
        </Box>

        <Divider sx={{ borderColor: "#334155" }} />
        <Box sx={{ py: 1 }}>
          <Button component={RouterLink} to="/help" startIcon={<HelpOutlineIcon />} sx={{ justifyContent: "flex-start", color: "#cbd5f5", px: 2 }}>
            Help Center
          </Button>
          <Button component={RouterLink} to="/docs" startIcon={<DescriptionIcon />} sx={{ justifyContent: "flex-start", color: "#cbd5f5", px: 2 }}>
            Documentation
          </Button>
          <Button component={RouterLink} to="/support" startIcon={<HeadsetMicIcon />} sx={{ justifyContent: "flex-start", color: "#cbd5f5", px: 2 }}>
            Support
          </Button>
        </Box>

        <Divider sx={{ borderColor: "#334155" }} />
        <Box sx={{ p: 2 }}>
          <Stack direction="row" spacing={1.5} alignItems="center" justifyContent="space-between">
            <Stack direction="row" spacing={1.5} alignItems="center">
              <Avatar src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop" />
              <Box>
                <Typography variant="body2" fontWeight={600}>
                  Michael Chen
                </Typography>
                <Typography variant="caption" sx={{ color: "#94a3b8" }}>
                  Super Admin
                </Typography>
              </Box>
            </Stack>
            <SettingsIcon sx={{ color: "#94a3b8", fontSize: 18 }} />
          </Stack>
        </Box>
      </Box>

      <Box sx={{ flex: 1, display: "flex", flexDirection: "column" }}>
        <Box sx={{ bgcolor: "#fff", borderBottom: "1px solid", borderColor: "divider", px: 4, py: 3, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <Box>
            <Typography variant="h5" fontWeight={600} color="text.primary">
              System Settings
            </Typography>
            <Breadcrumbs sx={{ mt: 0.5 }}>
              <MuiLink component={RouterLink} to="/karnovate" underline="hover" color="text.secondary">
                Home
              </MuiLink>
              <MuiLink component={RouterLink} to="/karnovate/settings" underline="hover" color="text.secondary">
                IAM
              </MuiLink>
              <Typography color="text.primary">System Settings</Typography>
            </Breadcrumbs>
          </Box>
          <Stack direction="row" spacing={1.5}>
            <Button variant="outlined" startIcon={<RefreshIcon />}>Change History</Button>
            <Button variant="contained">Save All Changes</Button>
          </Stack>
        </Box>

        <Box sx={{ display: "flex", flex: 1 }}>
          <Box sx={{ width: 300, bgcolor: "#fff", borderRight: "1px solid", borderColor: "divider", p: 3 }}>
            <Box sx={{ mb: 3 }}>
              <Typography variant="subtitle2" fontWeight={700} color="text.primary">
                Configuration
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Manage system-wide settings
              </Typography>
            </Box>
            <Stack spacing={1}>
              <Button component={RouterLink} to="/karnovate/settings/general" startIcon={<SettingsIcon />} sx={{ justifyContent: "flex-start" }}>
                General Settings
              </Button>
              <Button component={RouterLink} to="/karnovate/settings/email" startIcon={<EmailIcon />} variant="contained" sx={{ justifyContent: "flex-start" }}>
                Email Configuration
              </Button>
              <Button component={RouterLink} to="/karnovate/settings/webhooks" startIcon={<WebhookIcon />} sx={{ justifyContent: "flex-start" }}>
                Webhooks
              </Button>
              <Button component={RouterLink} to="/karnovate/settings/api-keys" startIcon={<VpnKeyIcon />} sx={{ justifyContent: "flex-start" }}>
                API Keys
              </Button>
              <Button component={RouterLink} to="/karnovate/settings/branding" startIcon={<PaletteIcon />} sx={{ justifyContent: "flex-start" }}>
                Branding Settings
              </Button>
              <Button component={RouterLink} to="/karnovate/settings/environment" startIcon={<StorageIcon />} sx={{ justifyContent: "flex-start" }}>
                Environment
              </Button>
            </Stack>
          </Box>

          <Box sx={{ flex: 1, p: 4 }}>
            <Box sx={{ maxWidth: 720 }}>
              <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }} justifyContent="space-between" sx={{ mb: 3 }}>
                <Box>
                  <Typography variant="h6" fontWeight={600} color="text.primary">
                    Email Configuration
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Configure email server settings and templates
                  </Typography>
                </Box>
                <Typography variant="caption" color="text.secondary">
                  Last updated: Dec 28, 2024 at 3:42 PM
                </Typography>
              </Stack>

              <Paper variant="outlined" sx={{ p: 3, borderRadius: 2, mb: 3 }}>
                <Typography fontWeight={600} color="text.primary" sx={{ mb: 3 }}>
                  SMTP Server Settings
                </Typography>
                <Grid container spacing={2}>
                  <Grid item xs={12} md={6}>
                    <TextField label="SMTP Host" value={smtpHost} onChange={(e) => setSmtpHost(e.target.value)} fullWidth />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <TextField label="SMTP Port" value={smtpPort} onChange={(e) => setSmtpPort(e.target.value)} fullWidth />
                  </Grid>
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
                  <Grid item xs={12} md={6}>
                    <TextField label="From Email Address" type="email" value={fromEmail} onChange={(e) => setFromEmail(e.target.value)} fullWidth />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <TextField label="From Display Name" value={fromName} onChange={(e) => setFromName(e.target.value)} fullWidth />
                  </Grid>
                </Grid>

                <Stack direction="row" spacing={2} alignItems="center" justifyContent="space-between" sx={{ mt: 3 }}>
                  <Box>
                    <Typography fontWeight={600} color="text.primary">
                      Enable SSL/TLS
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Use secure connection for email delivery
                    </Typography>
                  </Box>
                  <Switch checked={sslEnabled} onChange={(e) => setSslEnabled(e.target.checked)} />
                </Stack>
              </Paper>

              <Paper variant="outlined" sx={{ p: 3, borderRadius: 2, mb: 3 }}>
                <Typography fontWeight={600} color="text.primary" sx={{ mb: 2 }}>
                  Test Connection
                </Typography>
                <Button variant="outlined" startIcon={<SendIcon />}>
                  Send Test Email
                </Button>
              </Paper>

              <Paper variant="outlined" sx={{ p: 2, borderRadius: 2, bgcolor: "#f0fdf4", borderColor: "#bbf7d0" }}>
                <Stack direction="row" spacing={2} alignItems="center">
                  <Box sx={{ width: 40, height: 40, borderRadius: 2, bgcolor: "#dcfce7", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <CheckCircleIcon sx={{ color: "#16a34a" }} />
                  </Box>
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
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
