import { useState } from "react";
import { Link as RouterLink } from "react-router";
import {
  Box,
  Stack,
  Typography,
  Button,
  Card,
  TextField,
  MenuItem,
  Switch,
  Divider,
  Link,
} from "@mui/material";
import {
  RotateCw,
  Settings,
  Mail,
  Webhook,
  Key,
  Palette,
  Server,
  Zap,
} from "lucide-react";

const settingsMenu = [
  { label: "General Settings", icon: Settings, to: "/karnovate/settings/general", active: true },
  { label: "Email Configuration", icon: Mail, to: "/karnovate/settings/email" },
  { label: "Webhooks", icon: Webhook, to: "/karnovate/settings/webhooks" },
  { label: "API Keys", icon: Key, to: "/karnovate/settings/api-keys" },
  { label: "Branding Settings", icon: Palette, to: "/karnovate/settings/branding" },
  { label: "Environment", icon: Server, to: "/karnovate/settings/environment" },
];

export function SystemSettingsDesktop() {
  const [systemName, setSystemName] = useState("Karnovate IAM Enterprise");
  const [systemUrl, setSystemUrl] = useState("https://iam.karnovate.com");
  const [timezone, setTimezone] = useState("UTC (Coordinated Universal Time)");
  const [dateFormat, setDateFormat] = useState("MM/DD/YYYY");
  const [sessionTimeout, setSessionTimeout] = useState(30);
  const [maintenanceMode, setMaintenanceMode] = useState(false);

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#f5f7fb" }}>
      <Box sx={{ borderBottom: "1px solid", borderColor: "divider", bgcolor: "common.white" }}>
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
              <Link component={RouterLink} to="/" color="inherit" underline="hover">
                Home
              </Link>
              <Typography variant="body2">/</Typography>
              <Link component={RouterLink} to="/karnovate" color="inherit" underline="hover">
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
            {settingsMenu.map((item) => {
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
            <Stack
              direction={{ xs: "column", md: "row" }}
              spacing={2}
              alignItems={{ xs: "flex-start", md: "center" }}
              justifyContent="space-between"
              sx={{ mb: 3 }}
            >
              <Box>
                <Typography variant="h6" fontWeight={700} color="text.primary">
                  General System Settings
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Configure basic system parameters and behaviors
                </Typography>
              </Box>
              <Typography variant="caption" color="text.secondary">
                Last updated: Dec 28, 2024 at 3:42 PM
              </Typography>
            </Stack>

            <Stack spacing={3}>
              <Stack direction={{ xs: "column", md: "row" }} spacing={3}>
                <TextField
                  label="System Name"
                  value={systemName}
                  onChange={(e) => setSystemName(e.target.value)}
                  fullWidth
                />
                <TextField
                  label="System URL"
                  value={systemUrl}
                  onChange={(e) => setSystemUrl(e.target.value)}
                  fullWidth
                />
              </Stack>

              <Stack direction={{ xs: "column", md: "row" }} spacing={3}>
                <TextField
                  label="Default Timezone"
                  select
                  value={timezone}
                  onChange={(e) => setTimezone(e.target.value)}
                  fullWidth
                >
                  {[
                    "UTC (Coordinated Universal Time)",
                    "EST (Eastern Standard Time)",
                    "PST (Pacific Standard Time)",
                    "GMT (Greenwich Mean Time)",
                  ].map((option) => (
                    <MenuItem key={option} value={option}>
                      {option}
                    </MenuItem>
                  ))}
                </TextField>
                <TextField
                  label="Date Format"
                  select
                  value={dateFormat}
                  onChange={(e) => setDateFormat(e.target.value)}
                  fullWidth
                >
                  {["MM/DD/YYYY", "DD/MM/YYYY", "YYYY-MM-DD"].map((option) => (
                    <MenuItem key={option} value={option}>
                      {option}
                    </MenuItem>
                  ))}
                </TextField>
              </Stack>

              <Box>
                <TextField
                  label="Session Timeout (minutes)"
                  type="number"
                  value={sessionTimeout}
                  onChange={(e) => setSessionTimeout(Number(e.target.value))}
                  fullWidth
                />
                <Typography variant="caption" color="text.secondary" sx={{ mt: 0.5, display: "block" }}>
                  Idle sessions will automatically logout after this duration
                </Typography>
              </Box>

              <Divider />

              <Stack direction="row" alignItems="center" justifyContent="space-between">
                <Box>
                  <Typography variant="subtitle2" fontWeight={600} color="text.primary">
                    Maintenance Mode
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Enable to restrict access during system maintenance
                  </Typography>
                </Box>
                <Switch checked={maintenanceMode} onChange={(e) => setMaintenanceMode(e.target.checked)} />
              </Stack>

              <Box>
                <Button variant="outlined" startIcon={<Zap size={16} />}>
                  Test Configuration
                </Button>
              </Box>

              <Divider />

              <Stack direction="row" justifyContent="flex-end" spacing={2}>
                <Button variant="text">Cancel</Button>
                <Button variant="contained">Save General Settings</Button>
              </Stack>
            </Stack>
          </Card>
        </Box>
      </Stack>
    </Box>
  );
}
