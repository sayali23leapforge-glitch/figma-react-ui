import {
  Box,
  Button,
  Card,
  CardContent,
  Grid,
  Stack,
  TextField,
  Typography,
  Select,
  MenuItem,
  Chip,
  Switch,
  FormControlLabel,
} from "@mui/material";
import { Save, Settings, Users, Smartphone, Bot, Bell, Lock, CreditCard, Link as LinkIcon, Building, Clock, Palette, Globe } from "lucide-react";

export function SettingsHelpDesk() {
  const navItems = [
    { icon: Settings, label: "General", active: true },
    { icon: Users, label: "Users & Roles", active: false },
    { icon: Smartphone, label: "Channels", active: false },
    { icon: Bot, label: "Automation", active: false },
    { icon: Bell, label: "Notifications", active: false },
    { icon: Lock, label: "Security", active: false },
    { icon: CreditCard, label: "Billing", active: false },
    { icon: LinkIcon, label: "Integrations", active: false },
  ];

  return (
    <Box sx={{ p: 3 }}>
      <Stack direction={{ xs: "column", md: "row" }} spacing={2} justifyContent="space-between" alignItems={{ xs: "flex-start", md: "center" }} mb={3}>
        <Box>
          <Typography variant="h5" fontWeight={700}>Settings</Typography>
          <Stack direction="row" spacing={1} mt={1}>
            <Typography variant="body2" color="primary">Home</Typography>
            <Typography variant="body2" color="text.secondary">/</Typography>
            <Typography variant="body2" color="primary">Helpdesk</Typography>
            <Typography variant="body2" color="text.secondary">/</Typography>
            <Typography variant="body2" color="text.primary">Settings</Typography>
          </Stack>
        </Box>
        <Button variant="contained" startIcon={<Save size={16} />}>Save Changes</Button>
      </Stack>

      <Grid container spacing={3}>
        <Grid item xs={12} md={3}>
          <Card variant="outlined" sx={{ borderRadius: 2, p: 2 }}>
            <Typography fontWeight={700} mb={2}>Settings</Typography>
            <Stack spacing={1}>
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <Button
                    key={item.label}
                    variant={item.active ? "contained" : "text"}
                    startIcon={<Icon size={16} />}
                    sx={{ justifyContent: "flex-start" }}
                  >
                    {item.label}
                  </Button>
                );
              })}
            </Stack>
          </Card>
        </Grid>

        <Grid item xs={12} md={9}>
          <Stack spacing={3}>
            <Card variant="outlined" sx={{ borderRadius: 2 }}>
              <CardContent>
                <Stack direction="row" spacing={2} alignItems="center" mb={3}>
                  <Box sx={{ width: 48, height: 48, borderRadius: 2, backgroundColor: "#dbeafe", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Building size={20} color="#2563eb" />
                  </Box>
                  <Box>
                    <Typography variant="h6" fontWeight={700}>Company Information</Typography>
                    <Typography variant="body2" color="text.secondary">Update your company details and branding</Typography>
                  </Box>
                </Stack>

                <Grid container spacing={2} mb={3}>
                  <Grid item xs={12} md={6}>
                    <Typography variant="body2" fontWeight={600} mb={1}>Company Name</Typography>
                    <TextField fullWidth size="small" defaultValue="HelpDesk Pro" />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <Typography variant="body2" fontWeight={600} mb={1}>Website</Typography>
                    <TextField fullWidth size="small" defaultValue="https://helpdeskpro.com" />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <Typography variant="body2" fontWeight={600} mb={1}>Support Email</Typography>
                    <TextField fullWidth size="small" defaultValue="support@helpdeskpro.com" />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <Typography variant="body2" fontWeight={600} mb={1}>Phone Number</Typography>
                    <TextField fullWidth size="small" defaultValue="+1 (555) 123-4567" />
                  </Grid>
                </Grid>

                <Box>
                  <Typography variant="body2" fontWeight={600} mb={1}>Company Logo</Typography>
                  <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ xs: "flex-start", md: "center" }}>
                    <Box sx={{ width: 64, height: 64, borderRadius: 2, backgroundColor: "#3b82f6", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      HD
                    </Box>
                    <Button variant="contained">Upload New Logo</Button>
                    <Typography variant="body2" color="text.secondary">PNG, JPG up to 2MB. Recommended size: 200x200px</Typography>
                  </Stack>
                </Box>
              </CardContent>
            </Card>

            <Card variant="outlined" sx={{ borderRadius: 2 }}>
              <CardContent>
                <Stack direction="row" spacing={2} alignItems="center" mb={3}>
                  <Box sx={{ width: 48, height: 48, borderRadius: 2, backgroundColor: "#dcfce7", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Clock size={20} color="#16a34a" />
                  </Box>
                  <Box>
                    <Typography variant="h6" fontWeight={700}>Business Hours</Typography>
                    <Typography variant="body2" color="text.secondary">Set your support team availability</Typography>
                  </Box>
                </Stack>

                <Grid container spacing={2} mb={3}>
                  <Grid item xs={12} md={6}>
                    <Typography variant="body2" fontWeight={600} mb={1}>Timezone</Typography>
                    <Select fullWidth size="small" defaultValue="UTC -05:00 (Eastern Time)">
                      <MenuItem value="UTC -05:00 (Eastern Time)">UTC -05:00 (Eastern Time)</MenuItem>
                      <MenuItem value="UTC -08:00 (Pacific Time)">UTC -08:00 (Pacific Time)</MenuItem>
                      <MenuItem value="UTC +00:00 (GMT)">UTC +00:00 (GMT)</MenuItem>
                    </Select>
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <Typography variant="body2" fontWeight={600} mb={1}>Working Days</Typography>
                    <Stack direction="row" spacing={1} flexWrap="wrap">
                      {"Mon Tue Wed Thu Fri Sat Sun".split(" ").map((day) => (
                        <Chip key={day} label={day} color={day === "Sat" || day === "Sun" ? "default" : "primary"} size="small" />
                      ))}
                    </Stack>
                  </Grid>
                </Grid>

                <Grid container spacing={2}>
                  <Grid item xs={12} md={6}>
                    <Typography variant="body2" fontWeight={600} mb={1}>Start Time</Typography>
                    <TextField type="time" fullWidth size="small" defaultValue="09:00" />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <Typography variant="body2" fontWeight={600} mb={1}>End Time</Typography>
                    <TextField type="time" fullWidth size="small" defaultValue="18:00" />
                  </Grid>
                </Grid>
              </CardContent>
            </Card>

            <Card variant="outlined" sx={{ borderRadius: 2 }}>
              <CardContent>
                <Stack direction="row" spacing={2} alignItems="center" mb={3}>
                  <Box sx={{ width: 48, height: 48, borderRadius: 2, backgroundColor: "#ede9fe", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Palette size={20} color="#7c3aed" />
                  </Box>
                  <Box>
                    <Typography variant="h6" fontWeight={700}>Appearance</Typography>
                    <Typography variant="body2" color="text.secondary">Customize your helpdesk appearance</Typography>
                  </Box>
                </Stack>

                <Grid container spacing={2}>
                  <Grid item xs={12} md={6}>
                    <Typography variant="body2" fontWeight={600} mb={1}>Theme</Typography>
                    <Grid container spacing={2}>
                      {[
                        { label: "Light", selected: true, preview: "#ffffff" },
                        { label: "Dark", selected: false, preview: "#111827" },
                      ].map((theme) => (
                        <Grid item xs={6} key={theme.label}>
                          <Box sx={{ p: 2, borderRadius: 2, border: theme.selected ? "2px solid #3b82f6" : "1px solid #e5e7eb", backgroundColor: theme.selected ? "#eff6ff" : "transparent" }}>
                            <Stack direction="row" spacing={1} alignItems="center" mb={1}>
                              <Box sx={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: theme.selected ? "#3b82f6" : "#e5e7eb" }} />
                              <Typography variant="body2" fontWeight={600}>{theme.label}</Typography>
                            </Stack>
                            <Box sx={{ height: 60, borderRadius: 1, backgroundColor: theme.preview, border: "1px solid #e5e7eb" }} />
                          </Box>
                        </Grid>
                      ))}
                    </Grid>
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <Typography variant="body2" fontWeight={600} mb={1}>Primary Color</Typography>
                    <Stack direction="row" spacing={2} alignItems="center">
                      <Box sx={{ width: 48, height: 48, borderRadius: 2, backgroundColor: "#3b82f6", border: "2px solid #e5e7eb" }} />
                      <TextField fullWidth size="small" defaultValue="#3B82F6" />
                    </Stack>
                  </Grid>
                </Grid>
              </CardContent>
            </Card>

            <Card variant="outlined" sx={{ borderRadius: 2 }}>
              <CardContent>
                <Stack direction="row" spacing={2} alignItems="center" mb={3}>
                  <Box sx={{ width: 48, height: 48, borderRadius: 2, backgroundColor: "#ffedd5", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Globe size={20} color="#f97316" />
                  </Box>
                  <Box>
                    <Typography variant="h6" fontWeight={700}>Localization</Typography>
                    <Typography variant="body2" color="text.secondary">Set language and regional preferences</Typography>
                  </Box>
                </Stack>

                <Grid container spacing={2}>
                  <Grid item xs={12} md={6}>
                    <Typography variant="body2" fontWeight={600} mb={1}>Default Language</Typography>
                    <Select fullWidth size="small" defaultValue="English (US)">
                      <MenuItem value="English (US)">English (US)</MenuItem>
                      <MenuItem value="Spanish (ES)">Spanish (ES)</MenuItem>
                      <MenuItem value="French (FR)">French (FR)</MenuItem>
                      <MenuItem value="German (DE)">German (DE)</MenuItem>
                    </Select>
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <Typography variant="body2" fontWeight={600} mb={1}>Date Format</Typography>
                    <Select fullWidth size="small" defaultValue="MM/DD/YYYY">
                      <MenuItem value="MM/DD/YYYY">MM/DD/YYYY</MenuItem>
                      <MenuItem value="DD/MM/YYYY">DD/MM/YYYY</MenuItem>
                      <MenuItem value="YYYY-MM-DD">YYYY-MM-DD</MenuItem>
                    </Select>
                  </Grid>
                </Grid>
              </CardContent>
            </Card>
          </Stack>
        </Grid>
      </Grid>
    </Box>
  );
}
