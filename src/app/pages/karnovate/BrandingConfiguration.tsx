import { useState } from "react";
import { Link } from "react-router";
import {
  Avatar,
  Box,
  Button,
  Grid,
  IconButton,
  MenuItem,
  Paper,
  Select,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { Settings, Mail, Webhook, Key, Palette, Server, Upload, Eye } from "lucide-react";

export function BrandingConfiguration() {
  const [primaryColor, setPrimaryColor] = useState("#2563eb");
  const [secondaryColor, setSecondaryColor] = useState("#4b5563");
  const [accentColor, setAccentColor] = useState("#10b981");

  return (
    <Box sx={{ display: "flex", minHeight: "100vh", bgcolor: "grey.50" }}>
      <Box sx={{ width: 260, bgcolor: "grey.900", color: "common.white", display: { xs: "none", md: "flex" }, flexDirection: "column" }}>
        <Box sx={{ p: 3, borderBottom: "1px solid", borderColor: "grey.800" }}>
          <Stack direction="row" spacing={1.5} alignItems="center" sx={{ mb: 2 }}>
            <Box sx={{ width: 40, height: 40, bgcolor: "warning.main", borderRadius: 2, display: "grid", placeItems: "center" }}>
              K
            </Box>
            <Box>
              <Typography fontWeight={600}>Karnovate</Typography>
              <Typography variant="caption" color="grey.400">
                Enterprise Suite
              </Typography>
            </Box>
          </Stack>
          <Stack direction="row" spacing={1} alignItems="center" sx={{ bgcolor: "success.dark", px: 1.5, py: 0.8, borderRadius: 2 }}>
            <Box sx={{ width: 8, height: 8, bgcolor: "success.light", borderRadius: "50%" }} />
            <Typography variant="caption" color="success.light">
              Production
            </Typography>
          </Stack>
        </Box>

        <Box sx={{ p: 3, borderBottom: "1px solid", borderColor: "grey.800" }}>
          <Stack direction="row" spacing={1.5} alignItems="center">
            <Box sx={{ width: 36, height: 36, bgcolor: "warning.main", borderRadius: "50%", display: "grid", placeItems: "center" }}>
              IA
            </Box>
            <Box sx={{ flex: 1 }}>
              <Typography variant="body2" fontWeight={600}>
                IAM Admin
              </Typography>
              <Typography variant="caption" color="grey.400">
                Identity & Access
              </Typography>
            </Box>
          </Stack>
        </Box>

        <Box sx={{ px: 2, py: 3, flex: 1 }}>
          <Stack spacing={2}>
            <Button component={Link} to="/karnovate" color="inherit" sx={{ justifyContent: "space-between" }}>
              <Typography variant="body2">Dashboard</Typography>
              <Box sx={{ bgcolor: "grey.800", px: 1, borderRadius: 999, fontSize: 12 }}>12</Box>
            </Button>

            <Box>
              <Typography variant="caption" color="grey.500" sx={{ px: 2, mb: 1, display: "block" }}>
                CORE MANAGEMENT
              </Typography>
              <Stack spacing={0.5}>
                <Button component={Link} to="/karnovate/tenants" color="inherit" sx={{ justifyContent: "space-between" }}>
                  <Typography variant="body2">Tenants</Typography>
                  <Box sx={{ bgcolor: "grey.800", px: 1, borderRadius: 999, fontSize: 12 }}>8</Box>
                </Button>
                <Button component={Link} to="/karnovate/users" color="inherit" sx={{ justifyContent: "space-between" }}>
                  <Typography variant="body2">Users</Typography>
                  <Box sx={{ bgcolor: "grey.800", px: 1, borderRadius: 999, fontSize: 12 }}>247</Box>
                </Button>
              </Stack>
            </Box>

            <Box>
              <Typography variant="caption" color="grey.500" sx={{ px: 2, mb: 1, display: "block" }}>
                SECURITY
              </Typography>
              <Stack spacing={0.5}>
                <Button component={Link} to="/karnovate/security-policies-overview" color="inherit" sx={{ justifyContent: "flex-start" }}>
                  <Typography variant="body2">Security Policies</Typography>
                </Button>
                <Button component={Link} to="/karnovate/audit-history" color="inherit" sx={{ justifyContent: "space-between" }}>
                  <Typography variant="body2">Audit Logs</Typography>
                  <Box sx={{ width: 8, height: 8, bgcolor: "error.main", borderRadius: "50%" }} />
                </Button>
              </Stack>
            </Box>

            <Box>
              <Typography variant="caption" color="grey.500" sx={{ px: 2, mb: 1, display: "block" }}>
                ANALYTICS
              </Typography>
              <Stack spacing={0.5}>
                <Button component={Link} to="/karnovate/reports-analytics" color="inherit" sx={{ justifyContent: "flex-start" }}>
                  <Typography variant="body2">Reports</Typography>
                </Button>
                <Button color="inherit" sx={{ justifyContent: "space-between" }}>
                  <Typography variant="body2">Alerts</Typography>
                  <Box sx={{ bgcolor: "error.main", px: 1, borderRadius: 999, fontSize: 12, color: "common.white" }}>3</Box>
                </Button>
              </Stack>
            </Box>

            <Paper variant="outlined" sx={{ p: 1.5, borderRadius: 2, bgcolor: "grey.800" }}>
              <Button color="inherit" fullWidth sx={{ justifyContent: "flex-start" }}>
                <Settings size={16} />
                <Typography variant="body2" sx={{ ml: 1 }}>
                  Advanced Settings
                </Typography>
              </Button>
            </Paper>
          </Stack>
        </Box>

        <Box sx={{ p: 2, borderTop: "1px solid", borderColor: "grey.800" }}>
          <Stack direction="row" spacing={1.5} alignItems="center">
            <Avatar src="https://i.pravatar.cc/150?img=12" sx={{ width: 32, height: 32 }} />
            <Box sx={{ flex: 1 }}>
              <Typography variant="body2" fontWeight={600}>
                Michael Chen
              </Typography>
              <Typography variant="caption" color="grey.400">
                Super Admin
              </Typography>
            </Box>
          </Stack>
        </Box>
      </Box>

      <Box sx={{ flex: 1 }}>
        <Box sx={{ bgcolor: "common.white", borderBottom: "1px solid", borderColor: "grey.200", px: 4, py: 3 }}>
          <Typography variant="h5" fontWeight={700} sx={{ mb: 1 }}>
            System Settings
          </Typography>
          <Stack direction="row" spacing={1} alignItems="center">
            <Typography component={Link} to="/karnovate" style={{ textDecoration: "none", color: "#64748b" }}>
              Home
            </Typography>
            <Typography color="text.secondary">/</Typography>
            <Typography color="text.secondary">IAM</Typography>
            <Typography color="text.secondary">/</Typography>
            <Typography color="text.primary">System Settings</Typography>
          </Stack>
        </Box>

        <Box sx={{ display: "flex" }}>
          <Box sx={{ width: 320, bgcolor: "common.white", borderRight: "1px solid", borderColor: "grey.200", p: 3 }}>
            <Typography variant="subtitle2" fontWeight={700} sx={{ mb: 1 }}>
              Configuration
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              Manage system-wide settings
            </Typography>

            <Stack spacing={1}>
              <Button component={Link} to="/karnovate/settings-page" color="inherit" sx={{ justifyContent: "flex-start" }}>
                <Settings size={16} />
                <Typography variant="body2" sx={{ ml: 1 }}>
                  General Settings
                </Typography>
              </Button>
              <Button component={Link} to="/karnovate/system-settings-email-configuration" color="inherit" sx={{ justifyContent: "flex-start" }}>
                <Mail size={16} />
                <Typography variant="body2" sx={{ ml: 1 }}>
                  Email Configuration
                </Typography>
              </Button>
              <Button color="inherit" sx={{ justifyContent: "flex-start" }}>
                <Webhook size={16} />
                <Typography variant="body2" sx={{ ml: 1 }}>
                  Webhooks
                </Typography>
              </Button>
              <Button component={Link} to="/karnovate/system-settings-api-keys" color="inherit" sx={{ justifyContent: "flex-start" }}>
                <Key size={16} />
                <Typography variant="body2" sx={{ ml: 1 }}>
                  API Keys
                </Typography>
              </Button>
              <Button
                component={Link}
                to="/karnovate/branding-configuration"
                sx={{ justifyContent: "flex-start", bgcolor: "primary.light", color: "primary.dark" }}
              >
                <Palette size={16} />
                <Typography variant="body2" sx={{ ml: 1, fontWeight: 600 }}>
                  Branding Settings
                </Typography>
              </Button>
              <Button color="inherit" sx={{ justifyContent: "flex-start" }}>
                <Server size={16} />
                <Typography variant="body2" sx={{ ml: 1 }}>
                  Environment
                </Typography>
              </Button>
            </Stack>
          </Box>

          <Box sx={{ flex: 1, p: 4 }}>
            <Stack direction={{ xs: "column", md: "row" }} spacing={2} justifyContent="space-between" sx={{ mb: 2 }}>
              <Box>
                <Typography variant="h6" fontWeight={700}>
                  Branding Configuration
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Customize your organization's brand identity across all applications
                </Typography>
              </Box>
              <Stack direction="row" spacing={1.5}>
                <Button variant="outlined" startIcon={<Eye size={16} />}>
                  Preview
                </Button>
                <Button variant="contained">Save All Changes</Button>
              </Stack>
            </Stack>

            <Typography variant="caption" color="text.secondary" sx={{ mb: 3, display: "block" }}>
              Last updated: Dec 28, 2024 at 4:15 PM
            </Typography>

            <Paper variant="outlined" sx={{ p: 3, borderRadius: 3, mb: 3 }}>
              <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
                Logo & Icons
              </Typography>
              <Grid container spacing={3}>
                {[
                  { label: "Primary Logo", filled: true },
                  { label: "Favicon", filled: false },
                ].map((item) => (
                  <Grid item xs={12} md={6} key={item.label}>
                    <Typography variant="body2" fontWeight={600} sx={{ mb: 1 }}>
                      {item.label}
                    </Typography>
                    <Paper variant="outlined" sx={{ p: 3, borderStyle: "dashed", borderRadius: 2, bgcolor: "grey.50" }}>
                      <Box
                        sx={{
                          width: 64,
                          height: 64,
                          bgcolor: "common.white",
                          borderRadius: 2,
                          border: "1px solid",
                          borderColor: "grey.200",
                          display: "grid",
                          placeItems: "center",
                          mx: "auto",
                        }}
                      >
                        <Upload size={20} />
                      </Box>
                    </Paper>
                    <Stack direction="row" spacing={1.5} sx={{ mt: 2 }}>
                      <Button variant="outlined" fullWidth startIcon={<Upload size={16} />}>
                        Upload New
                      </Button>
                      <Button variant="outlined">Remove</Button>
                    </Stack>
                  </Grid>
                ))}
              </Grid>
            </Paper>

            <Paper variant="outlined" sx={{ p: 3, borderRadius: 3, mb: 3 }}>
              <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
                Brand Colors
              </Typography>
              <Grid container spacing={3}>
                {[
                  { label: "Primary Color", value: primaryColor, set: setPrimaryColor, id: "primary-color" },
                  { label: "Secondary Color", value: secondaryColor, set: setSecondaryColor, id: "secondary-color" },
                  { label: "Accent Color", value: accentColor, set: setAccentColor, id: "accent-color" },
                ].map((item) => (
                  <Grid item xs={12} md={4} key={item.label}>
                    <Typography variant="body2" fontWeight={600} sx={{ mb: 1 }}>
                      {item.label}
                    </Typography>
                    <Stack direction="row" spacing={2} alignItems="center">
                      <Box
                        component="label"
                        htmlFor={item.id}
                        sx={{
                          width: 48,
                          height: 48,
                          borderRadius: 2,
                          border: "1px solid",
                          borderColor: "grey.300",
                          bgcolor: item.value,
                          cursor: "pointer",
                        }}
                      />
                      <input
                        id={item.id}
                        type="color"
                        value={item.value}
                        onChange={(e) => item.set(e.target.value)}
                        style={{ display: "none" }}
                      />
                      <TextField fullWidth value={item.value} onChange={(e) => item.set(e.target.value)} />
                    </Stack>
                  </Grid>
                ))}
              </Grid>
            </Paper>

            <Paper variant="outlined" sx={{ p: 3, borderRadius: 3 }}>
              <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
                Typography
              </Typography>
              <Stack spacing={2}>
                <Box>
                  <Typography variant="body2" fontWeight={600} sx={{ mb: 1 }}>
                    Primary Font Family
                  </Typography>
                  <Select fullWidth defaultValue="Inter">
                    {["Inter", "Roboto", "Open Sans", "Lato", "Poppins"].map((font) => (
                      <MenuItem key={font} value={font}>
                        {font}
                      </MenuItem>
                    ))}
                  </Select>
                </Box>
                <Box>
                  <Typography variant="body2" fontWeight={600} sx={{ mb: 1 }}>
                    Heading Font Family
                  </Typography>
                  <Select fullWidth defaultValue="Inter">
                    {["Inter", "Roboto", "Montserrat", "Playfair Display"].map((font) => (
                      <MenuItem key={font} value={font}>
                        {font}
                      </MenuItem>
                    ))}
                  </Select>
                </Box>
              </Stack>
            </Paper>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
