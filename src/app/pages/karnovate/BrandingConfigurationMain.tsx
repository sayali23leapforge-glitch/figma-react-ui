import { useState } from "react";
import { Link } from "react-router";
import {
  Avatar,
  Box,
  Button,
  Dialog,
  DialogContent,
  DialogTitle,
  Grid,
  IconButton,
  MenuItem,
  Paper,
  Select,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import {
  Settings,
  Mail,
  Webhook,
  Key,
  Palette,
  Server,
  ChevronDown,
  HelpCircle,
  FileText,
  Headphones,
  Upload,
  Eye,
  RotateCw,
  X,
} from "lucide-react";

export function BrandingConfigurationMain() {
  const [primaryColor, setPrimaryColor] = useState("#2563eb");
  const [secondaryColor, setSecondaryColor] = useState("#4b5563");
  const [accentColor, setAccentColor] = useState("#10b981");
  const [showPreview, setShowPreview] = useState(false);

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
            <Box sx={{ width: 32, height: 32, bgcolor: "warning.main", borderRadius: "50%", display: "grid", placeItems: "center" }}>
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
            <ChevronDown size={16} />
          </Stack>
        </Box>

        <Box sx={{ px: 2, py: 3, flex: 1 }}>
          <Stack spacing={1}>
            <Button component={Link} to="/karnovate" color="inherit" sx={{ justifyContent: "space-between" }}>
              <Stack direction="row" spacing={1} alignItems="center">
                <Settings size={16} />
                <Typography variant="body2">Dashboard</Typography>
              </Stack>
              <Box sx={{ bgcolor: "primary.main", px: 1, borderRadius: 999, fontSize: 12, color: "common.white" }}>12</Box>
            </Button>

            <Typography variant="caption" color="grey.500" sx={{ px: 2, pt: 2 }}>
              CORE MANAGEMENT
            </Typography>

            <Button component={Link} to="/karnovate/tenants" color="inherit" sx={{ justifyContent: "space-between" }}>
              <Stack direction="row" spacing={1} alignItems="center">
                <Server size={16} />
                <Typography variant="body2">Tenants</Typography>
              </Stack>
              <Box sx={{ bgcolor: "grey.800", px: 1, borderRadius: 999, fontSize: 12 }}>8</Box>
            </Button>
            <Button component={Link} to="/karnovate/users" color="inherit" sx={{ justifyContent: "space-between" }}>
              <Stack direction="row" spacing={1} alignItems="center">
                <Settings size={16} />
                <Typography variant="body2">Users</Typography>
              </Stack>
              <Box sx={{ bgcolor: "grey.800", px: 1, borderRadius: 999, fontSize: 12 }}>247</Box>
            </Button>

            <Typography variant="caption" color="grey.500" sx={{ px: 2, pt: 2 }}>
              SECURITY
            </Typography>

            <Button component={Link} to="/karnovate/security/policies" color="inherit" sx={{ justifyContent: "flex-start" }}>
              <Settings size={16} />
              <Typography variant="body2" sx={{ ml: 1 }}>
                Security Policies
              </Typography>
            </Button>
            <Button component={Link} to="/karnovate/security/sessions" color="inherit" sx={{ justifyContent: "flex-start" }}>
              <Settings size={16} />
              <Typography variant="body2" sx={{ ml: 1 }}>
                Sessions & Tokens
              </Typography>
            </Button>
            <Button component={Link} to="/karnovate/audit-logs" color="inherit" sx={{ justifyContent: "space-between" }}>
              <Stack direction="row" spacing={1} alignItems="center">
                <Settings size={16} />
                <Typography variant="body2">Audit Logs</Typography>
              </Stack>
              <Box sx={{ width: 8, height: 8, bgcolor: "error.main", borderRadius: "50%" }} />
            </Button>

            <Typography variant="caption" color="grey.500" sx={{ px: 2, pt: 2 }}>
              ANALYTICS
            </Typography>

            <Button component={Link} to="/karnovate/reports" color="inherit" sx={{ justifyContent: "flex-start" }}>
              <Settings size={16} />
              <Typography variant="body2" sx={{ ml: 1 }}>
                Reports
              </Typography>
            </Button>
            <Button component={Link} to="/karnovate/alerts" color="inherit" sx={{ justifyContent: "space-between" }}>
              <Stack direction="row" spacing={1} alignItems="center">
                <Settings size={16} />
                <Typography variant="body2">Alerts</Typography>
              </Stack>
              <Box sx={{ bgcolor: "error.main", px: 1, borderRadius: 999, fontSize: 12, color: "common.white" }}>3</Box>
            </Button>
            <Button component={Link} to="/karnovate/settings" color="inherit" sx={{ justifyContent: "flex-start", bgcolor: "grey.800" }}>
              <Settings size={16} />
              <Typography variant="body2" sx={{ ml: 1 }}>
                Advanced Settings
              </Typography>
            </Button>
          </Stack>
        </Box>

        <Box sx={{ borderTop: "1px solid", borderColor: "grey.800", py: 2 }}>
          <Button component={Link} to="/help" color="inherit" sx={{ justifyContent: "flex-start", px: 2 }}>
            <HelpCircle size={16} />
            <Typography variant="body2" sx={{ ml: 1 }}>
              Help Center
            </Typography>
          </Button>
          <Button component={Link} to="/docs" color="inherit" sx={{ justifyContent: "flex-start", px: 2 }}>
            <FileText size={16} />
            <Typography variant="body2" sx={{ ml: 1 }}>
              Documentation
            </Typography>
          </Button>
          <Button component={Link} to="/support" color="inherit" sx={{ justifyContent: "flex-start", px: 2 }}>
            <Headphones size={16} />
            <Typography variant="body2" sx={{ ml: 1 }}>
              Support
            </Typography>
          </Button>
        </Box>

        <Box sx={{ p: 2, borderTop: "1px solid", borderColor: "grey.800" }}>
          <Stack direction="row" spacing={1.5} alignItems="center">
            <Avatar src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop" sx={{ width: 40, height: 40 }} />
            <Box sx={{ flex: 1 }}>
              <Typography variant="body2" fontWeight={600}>
                Michael Chen
              </Typography>
              <Typography variant="caption" color="grey.400">
                Super Admin
              </Typography>
            </Box>
            <IconButton size="small" sx={{ color: "grey.400" }}>
              <Settings size={14} />
            </IconButton>
          </Stack>
        </Box>
      </Box>

      <Box sx={{ flex: 1, display: "flex", flexDirection: "column" }}>
        <Box sx={{ bgcolor: "common.white", borderBottom: "1px solid", borderColor: "grey.200", px: 4, py: 2.5 }}>
          <Stack direction="row" justifyContent="space-between" alignItems="center">
            <Box>
              <Typography variant="h5" fontWeight={700}>
                System Settings
              </Typography>
              <Stack direction="row" spacing={1} sx={{ mt: 0.5 }} alignItems="center">
                <Typography component={Link} to="/karnovate" style={{ textDecoration: "none", color: "#64748b" }}>
                  Home
                </Typography>
                <Typography color="text.secondary">/</Typography>
                <Typography component={Link} to="/karnovate/settings" style={{ textDecoration: "none", color: "#64748b" }}>
                  IAM
                </Typography>
                <Typography color="text.secondary">/</Typography>
                <Typography color="text.primary">System Settings</Typography>
              </Stack>
            </Box>
            <Stack direction="row" spacing={1.5}>
              <Button variant="outlined" startIcon={<RotateCw size={16} />}>
                Change History
              </Button>
              <Button variant="contained">Save All Changes</Button>
            </Stack>
          </Stack>
        </Box>

        <Box sx={{ display: "flex", flex: 1 }}>
          <Box sx={{ width: 320, bgcolor: "common.white", borderRight: "1px solid", borderColor: "grey.200", p: 3 }}>
            <Typography variant="subtitle2" fontWeight={700}>
              Configuration
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              Manage system-wide settings
            </Typography>

            <Stack spacing={1}>
              <Button component={Link} to="/karnovate/settings/general" color="inherit" sx={{ justifyContent: "flex-start" }}>
                <Settings size={16} />
                <Typography variant="body2" sx={{ ml: 1 }}>
                  General Settings
                </Typography>
              </Button>
              <Button component={Link} to="/karnovate/settings/email" color="inherit" sx={{ justifyContent: "flex-start" }}>
                <Mail size={16} />
                <Typography variant="body2" sx={{ ml: 1 }}>
                  Email Configuration
                </Typography>
              </Button>
              <Button component={Link} to="/karnovate/settings/webhooks" color="inherit" sx={{ justifyContent: "flex-start" }}>
                <Webhook size={16} />
                <Typography variant="body2" sx={{ ml: 1 }}>
                  Webhooks
                </Typography>
              </Button>
              <Button component={Link} to="/karnovate/settings/api-keys" color="inherit" sx={{ justifyContent: "flex-start" }}>
                <Key size={16} />
                <Typography variant="body2" sx={{ ml: 1 }}>
                  API Keys
                </Typography>
              </Button>
              <Button component={Link} to="/karnovate/settings/branding" sx={{ justifyContent: "flex-start", bgcolor: "primary.light", color: "primary.dark" }}>
                <Palette size={16} />
                <Typography variant="body2" sx={{ ml: 1, fontWeight: 600 }}>
                  Branding Settings
                </Typography>
              </Button>
              <Button component={Link} to="/karnovate/settings/environment" color="inherit" sx={{ justifyContent: "flex-start" }}>
                <Server size={16} />
                <Typography variant="body2" sx={{ ml: 1 }}>
                  Environment
                </Typography>
              </Button>
            </Stack>
          </Box>

          <Box sx={{ flex: 1, p: 4 }}>
            <Box sx={{ maxWidth: 980 }}>
              <Stack direction={{ xs: "column", md: "row" }} spacing={2} justifyContent="space-between" sx={{ mb: 2 }}>
                <Box>
                  <Typography variant="h6" fontWeight={700}>
                    Branding <Typography component="span" fontWeight={400}>Configuration</Typography>
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Customize your organization's brand identity across all applications
                  </Typography>
                </Box>
                <Typography variant="caption" color="text.secondary">
                  Last updated: Dec 28, 2024 at 4:15 PM
                </Typography>
              </Stack>

              <Box sx={{ display: "flex", justifyContent: "flex-end", mb: 3 }}>
                <Button variant="outlined" startIcon={<Eye size={16} />} onClick={() => setShowPreview(true)}>
                  Preview
                </Button>
              </Box>

              <Paper variant="outlined" sx={{ p: 3, borderRadius: 3, mb: 3 }}>
                <Typography fontWeight={700} sx={{ mb: 2 }}>
                  Logo & Icons
                </Typography>
                <Grid container spacing={3}>
                  {["Primary Logo", "Favicon"].map((label) => (
                    <Grid item xs={12} md={6} key={label}>
                      <Typography variant="body2" fontWeight={600} sx={{ mb: 1 }}>
                        {label}
                      </Typography>
                      <Paper variant="outlined" sx={{ p: 3, borderStyle: "dashed", borderRadius: 2, bgcolor: "grey.50" }}>
                        <Box sx={{ width: 48, height: 48, bgcolor: "grey.200", borderRadius: 2, display: "grid", placeItems: "center", mx: "auto", mb: 2 }}>
                          <Upload size={20} />
                        </Box>
                        <Stack direction="row" spacing={1.5} justifyContent="center">
                          <Button variant="outlined" size="small">
                            Upload New
                          </Button>
                          <Button variant="text" size="small">
                            Remove
                          </Button>
                        </Stack>
                      </Paper>
                    </Grid>
                  ))}
                </Grid>
              </Paper>

              <Paper variant="outlined" sx={{ p: 3, borderRadius: 3, mb: 3 }}>
                <Typography fontWeight={700} sx={{ mb: 2 }}>
                  Brand Colors
                </Typography>
                <Grid container spacing={3}>
                  {[
                    { label: "Primary Color", value: primaryColor, set: setPrimaryColor, id: "primary-color-input" },
                    { label: "Secondary Color", value: secondaryColor, set: setSecondaryColor, id: "secondary-color-input" },
                    { label: "Accent Color", value: accentColor, set: setAccentColor, id: "accent-color-input" },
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
                            width: 56,
                            height: 56,
                            borderRadius: 2,
                            border: "1px solid",
                            borderColor: "grey.300",
                            bgcolor: item.value,
                            cursor: "pointer",
                          }}
                        />
                        <input id={item.id} type="color" value={item.value} onChange={(e) => item.set(e.target.value)} style={{ display: "none" }} />
                        <TextField fullWidth value={item.value} onChange={(e) => item.set(e.target.value)} />
                      </Stack>
                    </Grid>
                  ))}
                </Grid>
              </Paper>

              <Paper variant="outlined" sx={{ p: 3, borderRadius: 3 }}>
                <Typography fontWeight={700} sx={{ mb: 2 }}>
                  Typography
                </Typography>
                <Grid container spacing={3}>
                  <Grid item xs={12} md={6}>
                    <Typography variant="body2" fontWeight={600} sx={{ mb: 1 }}>
                      Primary Font
                    </Typography>
                    <Select fullWidth defaultValue="Inter">
                      {["Inter", "Roboto", "Open Sans", "Lato", "Montserrat"].map((font) => (
                        <MenuItem key={font} value={font}>
                          {font}
                        </MenuItem>
                      ))}
                    </Select>
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <Typography variant="body2" fontWeight={600} sx={{ mb: 1 }}>
                      Secondary Font
                    </Typography>
                    <Select fullWidth defaultValue="System UI">
                      {["System UI", "Inter", "Roboto", "Open Sans"].map((font) => (
                        <MenuItem key={font} value={font}>
                          {font}
                        </MenuItem>
                      ))}
                    </Select>
                  </Grid>
                </Grid>
              </Paper>
            </Box>
          </Box>
        </Box>
      </Box>

      <Dialog open={showPreview} onClose={() => setShowPreview(false)} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          Preview
          <IconButton onClick={() => setShowPreview(false)}>
            <X size={16} />
          </IconButton>
        </DialogTitle>
        <DialogContent>
          <Paper variant="outlined" sx={{ p: 3, borderRadius: 3 }}>
            <Typography variant="h6" fontWeight={700} sx={{ mb: 1 }}>
              Brand Preview
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              Sample UI using selected colors and typography.
            </Typography>
            <Stack direction="row" spacing={1}>
              <Box sx={{ width: 32, height: 32, bgcolor: primaryColor, borderRadius: 1 }} />
              <Box sx={{ width: 32, height: 32, bgcolor: secondaryColor, borderRadius: 1 }} />
              <Box sx={{ width: 32, height: 32, bgcolor: accentColor, borderRadius: 1 }} />
            </Stack>
          </Paper>
        </DialogContent>
      </Dialog>
    </Box>
  );
}
