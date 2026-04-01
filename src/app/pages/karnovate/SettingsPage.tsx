import { CheckCircle, Lock, Bell, Sliders } from "lucide-react";
import {
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Divider,
  FormControlLabel,
  Stack,
  Switch,
  TextField,
  Typography,
} from "@mui/material";

export function SettingsPage() {
  return (
    <Box sx={{ p: 3, bgcolor: "#F8FAFC", minHeight: "100vh" }}>
      <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }} justifyContent="space-between" sx={{ mb: 3 }}>
        <Box>
          <Typography variant="h5" fontWeight={700} color="#111827">Settings</Typography>
          <Typography variant="body2" color="#6B7280" sx={{ mt: 0.5 }}>Home / HRM / Settings</Typography>
        </Box>
        <Button variant="contained" sx={{ bgcolor: "#F97316", "&:hover": { bgcolor: "#EA580C" } }}>
          Save Changes
        </Button>
      </Stack>

      <Stack direction={{ xs: "column", lg: "row" }} spacing={3}>
        <Card sx={{ width: 280, borderRadius: 3, border: "1px solid #E5E7EB" }}>
          <CardContent>
            <Typography fontWeight={700} color="#111827" sx={{ mb: 2 }}>Settings Menu</Typography>
            <Stack spacing={1}>
              {[
                { label: "Profile", active: true },
                { label: "Account Security" },
                { label: "Notifications" },
                { label: "Privacy" },
                { label: "Preferences" },
                { label: "Integrations" },
                { label: "Billing" },
              ].map((item) => (
                <Button
                  key={item.label}
                  variant={item.active ? "contained" : "text"}
                  sx={{ justifyContent: "flex-start", bgcolor: item.active ? "#EFF6FF" : "transparent", color: item.active ? "#2563EB" : "#374151" }}
                >
                  {item.label}
                </Button>
              ))}
            </Stack>
          </CardContent>
        </Card>

        <Card sx={{ flex: 1, borderRadius: 3, border: "1px solid #E5E7EB" }}>
          <CardContent>
            <Stack direction="row" spacing={1} sx={{ mb: 2 }}>
              <Chip label="Verified" size="small" sx={{ bgcolor: "#DCFCE7", color: "#166534", fontWeight: 600 }} />
            </Stack>

            <Typography variant="h6" fontWeight={700} color="#111827" sx={{ mb: 2 }}>Profile Information</Typography>
            <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }} sx={{ mb: 3 }}>
              <Avatar src="https://i.pravatar.cc/150?img=7" sx={{ width: 80, height: 80 }} />
              <Box>
                <Typography fontWeight={700} color="#111827">Michael Chen</Typography>
                <Typography variant="body2" color="#6B7280">HR Manager - Human Resources Department</Typography>
                <Stack direction="row" spacing={1} sx={{ mt: 1 }}>
                  <Chip label="Admin" size="small" sx={{ bgcolor: "#DBEAFE", color: "#1D4ED8" }} />
                  <Chip label="Full Access" size="small" sx={{ bgcolor: "#DCFCE7", color: "#166534" }} />
                  <Chip label="Active" size="small" sx={{ bgcolor: "#EDE9FE", color: "#6D28D9" }} />
                </Stack>
              </Box>
            </Stack>

            <Stack direction={{ xs: "column", md: "row" }} spacing={2} sx={{ mb: 2 }}>
              <TextField label="First Name" defaultValue="Michael" fullWidth />
              <TextField label="Last Name" defaultValue="Chen" fullWidth />
            </Stack>
            <Stack direction={{ xs: "column", md: "row" }} spacing={2} sx={{ mb: 2 }}>
              <TextField label="Email Address" defaultValue="michael.chen@karnovate.com" fullWidth />
              <TextField label="Phone Number" defaultValue="+1 (555) 123-4567" fullWidth />
            </Stack>
            <Stack direction={{ xs: "column", md: "row" }} spacing={2} sx={{ mb: 2 }}>
              <TextField label="Job Title" defaultValue="HR Manager" fullWidth />
              <TextField label="Department" defaultValue="Human Resources" fullWidth />
            </Stack>
            <TextField label="Bio" defaultValue="Experienced HR professional with 10+ years in talent management and organizational development." fullWidth multiline rows={3} sx={{ mb: 3 }} />

            <Typography variant="h6" fontWeight={700} color="#111827" sx={{ mb: 2 }}>Account Security</Typography>
            <Stack spacing={2} sx={{ mb: 3 }}>
              <Card variant="outlined" sx={{ borderRadius: 2 }}>
                <CardContent>
                  <Stack direction="row" spacing={2} alignItems="center" justifyContent="space-between">
                    <Stack direction="row" spacing={2} alignItems="center">
                      <Box sx={{ width: 40, height: 40, bgcolor: "#22C55E", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <CheckCircle size={18} color="#FFFFFF" />
                      </Box>
                      <Box>
                        <Typography fontWeight={700} color="#111827">Two-Factor Authentication</Typography>
                        <Typography variant="body2" color="#6B7280">Enabled via SMS</Typography>
                      </Box>
                    </Stack>
                    <Button variant="text">Manage</Button>
                  </Stack>
                </CardContent>
              </Card>
              <Card variant="outlined" sx={{ borderRadius: 2 }}>
                <CardContent>
                  <Stack direction="row" spacing={2} alignItems="center" justifyContent="space-between">
                    <Stack direction="row" spacing={2} alignItems="center">
                      <Box sx={{ width: 40, height: 40, bgcolor: "#E5E7EB", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <Lock size={18} color="#6B7280" />
                      </Box>
                      <Box>
                        <Typography fontWeight={700} color="#111827">Password</Typography>
                        <Typography variant="body2" color="#6B7280">Last changed 45 days ago</Typography>
                      </Box>
                    </Stack>
                    <Button variant="text">Change</Button>
                  </Stack>
                </CardContent>
              </Card>
            </Stack>

            <Typography variant="h6" fontWeight={700} color="#111827" sx={{ mb: 2 }}>Notification Preferences</Typography>
            <Stack spacing={2}>
              {[
                { label: "Email Notifications", desc: "Receive updates via email", checked: true },
                { label: "Push Notifications", desc: "Receive push notifications on your devices", checked: true },
                { label: "SMS Notifications", desc: "Receive text messages for important updates", checked: false },
                { label: "Weekly Reports", desc: "Get weekly summary reports", checked: true },
              ].map((item) => (
                <Card key={item.label} variant="outlined" sx={{ borderRadius: 2 }}>
                  <CardContent>
                    <Stack direction="row" spacing={2} alignItems="center" justifyContent="space-between">
                      <Box>
                        <Typography fontWeight={700} color="#111827">{item.label}</Typography>
                        <Typography variant="body2" color="#6B7280">{item.desc}</Typography>
                      </Box>
                      <FormControlLabel control={<Switch defaultChecked={item.checked} />} label="" />
                    </Stack>
                  </CardContent>
                </Card>
              ))}
            </Stack>
          </CardContent>
        </Card>
      </Stack>
    </Box>
  );
}
