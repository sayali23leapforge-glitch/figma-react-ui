import { Link as RouterLink } from "react-router";
import {
  Box,
  Stack,
  Typography,
  Card,
  Button,
  Chip,
  Link,
} from "@mui/material";
import {
  UserX,
  Edit2,
  Key,
  Lock,
  PauseCircle,
  CheckCircle,
} from "lucide-react";

export function UserProfilePage() {
  return (
    <Box sx={{ p: { xs: 3, md: 6 }, bgcolor: "#f5f7fb", minHeight: "100vh" }}>
      <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ xs: "flex-start", md: "center" }} justifyContent="space-between" sx={{ mb: 4 }}>
        <Box>
          <Typography variant="h5" fontWeight={700} color="text.primary">
            User Profile
          </Typography>
          <Stack direction="row" spacing={1} alignItems="center" sx={{ mt: 1, color: "text.secondary" }}>
            <Link component={RouterLink} to="/karnovate" underline="hover" color="inherit">
              Home
            </Link>
            <Typography variant="body2">/</Typography>
            <Link component={RouterLink} to="/karnovate/users" underline="hover" color="inherit">
              Users
            </Link>
            <Typography variant="body2">/</Typography>
            <Typography variant="body2" color="text.primary">
              Profile
            </Typography>
          </Stack>
        </Box>
        <Button variant="contained" color="error" startIcon={<UserX size={16} />}>
          Deactivate User
        </Button>
      </Stack>

      <Card sx={{ p: 3, mb: 3 }}>
        <Stack direction={{ xs: "column", lg: "row" }} spacing={3} alignItems="center">
          <Box sx={{ position: "relative" }}>
            <Box component="img" src="https://i.pravatar.cc/150?img=5" alt="Sarah Johnson" sx={{ width: 96, height: 96, borderRadius: "50%" }} />
            <Box
              sx={{
                position: "absolute",
                bottom: -4,
                right: -4,
                width: 20,
                height: 20,
                borderRadius: "50%",
                bgcolor: "success.main",
                border: "2px solid",
                borderColor: "common.white",
              }}
            />
          </Box>
          <Box sx={{ flex: 1 }}>
            <Typography variant="h5" fontWeight={700} color="text.primary">
              Sarah Johnson
            </Typography>
            <Typography variant="body2" color="text.secondary">
              sarah.johnson@company.com
            </Typography>
            <Stack direction="row" spacing={1} sx={{ mt: 1 }}>
              <Chip label="Active" size="small" color="success" />
              <Chip label="Marketing Manager" size="small" color="primary" variant="outlined" />
            </Stack>
          </Box>
          <Stack direction="row" spacing={3}>
            {[
              { label: "Login Sessions", value: "156" },
              { label: "Active Devices", value: "24" },
              { label: "Permissions", value: "12" },
              { label: "Uptime", value: "98.5%", highlight: true },
            ].map((stat) => (
              <Box key={stat.label} sx={{ textAlign: "center" }}>
                <Typography variant="h4" fontWeight={700} color={stat.highlight ? "success.main" : "text.primary"}>
                  {stat.value}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {stat.label}
                </Typography>
              </Box>
            ))}
          </Stack>
        </Stack>
      </Card>

      <Stack direction={{ xs: "column", lg: "row" }} spacing={3}>
        <Stack spacing={3} sx={{ flex: 2 }}>
          <Card sx={{ p: 3 }}>
            <Typography variant="h6" fontWeight={700} color="text.primary" sx={{ mb: 2 }}>
              User Details
            </Typography>
            <Stack direction={{ xs: "column", md: "row" }} spacing={3} flexWrap="wrap">
              {[
                { label: "First Name", value: "Sarah" },
                { label: "Last Name", value: "Johnson" },
                { label: "Email", value: "sarah.johnson@company.com" },
                { label: "Phone", value: "+1 (555) 123-4567" },
                { label: "Department", value: "Marketing" },
                { label: "Employee ID", value: "EMP-2024-1247" },
                { label: "Join Date", value: "January 15, 2023" },
                { label: "Last Login", value: "February 21, 2024 14:32" },
              ].map((item) => (
                <Box key={item.label} sx={{ minWidth: "45%" }}>
                  <Typography variant="caption" color="text.secondary">
                    {item.label}
                  </Typography>
                  <Typography variant="body1" fontWeight={600} color="text.primary" sx={{ mt: 0.5 }}>
                    {item.value}
                  </Typography>
                </Box>
              ))}
            </Stack>
          </Card>

          <Card sx={{ p: 0 }}>
            <Box sx={{ p: 3, borderBottom: "1px solid", borderColor: "divider" }}>
              <Typography variant="h6" fontWeight={700} color="text.primary">
                Recent Activity
              </Typography>
            </Box>
            {[
              { event: "Successful Login", time: "February 21, 2024 at 2:32 PM", ip: "10.0.0.45" },
              { event: "Profile Updated", time: "February 20, 2024 at 11:15 AM", ip: "Web App" },
              { event: "Permission Changed", time: "February 19, 2024 at 3:45 PM", ip: "Admin" },
            ].map((activity) => (
              <Box key={activity.event} sx={{ px: 3, py: 2.5, borderBottom: "1px solid", borderColor: "divider" }}>
                <Stack direction="row" spacing={2} alignItems="center">
                  <Box sx={{ width: 40, height: 40, borderRadius: 2, bgcolor: "grey.100" }} />
                  <Box sx={{ flex: 1 }}>
                    <Typography variant="subtitle2" fontWeight={600} color="text.primary">
                      {activity.event}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {activity.time}
                    </Typography>
                  </Box>
                  <Typography variant="caption" color="text.secondary">
                    {activity.ip}
                  </Typography>
                </Stack>
              </Box>
            ))}
          </Card>

          <Card sx={{ p: 0 }}>
            <Box sx={{ p: 3, borderBottom: "1px solid", borderColor: "divider" }}>
              <Typography variant="h6" fontWeight={700} color="text.primary">
                Active Sessions
              </Typography>
            </Box>
            {[
              { device: "Windows Desktop", browser: "Chrome | 10.0.0.45", time: "Active now" },
              { device: "iPhone 13 Pro", browser: "Safari | 192.168.1.105", time: "2 hours ago" },
              { device: "MacBook Pro", browser: "Firefox | 10.0.0.78", time: "1 day ago" },
            ].map((session) => (
              <Box key={session.device} sx={{ px: 3, py: 2.5, borderBottom: "1px solid", borderColor: "divider" }}>
                <Stack direction="row" alignItems="center" justifyContent="space-between">
                  <Box>
                    <Typography variant="subtitle2" fontWeight={600} color="text.primary">
                      {session.device}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {session.browser}
                    </Typography>
                    <Typography variant="caption" color="text.secondary" display="block">
                      {session.time}
                    </Typography>
                  </Box>
                  <Button variant="text" color="error">
                    Revoke
                  </Button>
                </Stack>
              </Box>
            ))}
          </Card>
        </Stack>

        <Stack spacing={3} sx={{ flex: 1 }}>
          <Card sx={{ p: 3 }}>
            <Typography variant="h6" fontWeight={700} color="text.primary" sx={{ mb: 2 }}>
              Quick Actions
            </Typography>
            <Stack spacing={2}>
              <Button component={RouterLink} to="/karnovate/user-management-detail" variant="contained" startIcon={<Edit2 size={16} />}>
                Edit Profile
              </Button>
              <Button variant="contained" color="warning" startIcon={<Key size={16} />}>
                Reset Password
              </Button>
              <Button variant="contained" color="secondary" startIcon={<Lock size={16} />}>
                Manage Permissions
              </Button>
              <Button variant="contained" color="info" startIcon={<PauseCircle size={16} />}>
                Suspend Account
              </Button>
              <Button component={RouterLink} to="/karnovate/user-deactivated-modal" variant="contained" color="error" startIcon={<UserX size={16} />}>
                Deactivate User
              </Button>
            </Stack>
          </Card>

          <Card sx={{ p: 3 }}>
            <Typography variant="h6" fontWeight={700} color="text.primary" sx={{ mb: 2 }}>
              Security Status
            </Typography>
            <Stack spacing={2}>
              {[
                { label: "Two-Factor Auth", value: "Enabled", color: "success" },
                { label: "Password Strength", value: "Strong", color: "success" },
                { label: "Risk Score", value: "Low", color: "success" },
                { label: "Compliance", value: "Compliant", color: "success" },
              ].map((item) => (
                <Stack key={item.label} direction="row" alignItems="center" justifyContent="space-between">
                  <Typography variant="body2" color="text.secondary">
                    {item.label}
                  </Typography>
                  <Chip label={item.value} size="small" color={item.color as any} />
                </Stack>
              ))}
            </Stack>
          </Card>
        </Stack>
      </Stack>
    </Box>
  );
}
