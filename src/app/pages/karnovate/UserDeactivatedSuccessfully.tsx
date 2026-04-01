import { Link as RouterLink } from "react-router";
import {
  Box,
  Stack,
  Typography,
  Card,
  Button,
  Chip,
  TextField,
  Avatar,
  Dialog,
  DialogContent,
  DialogActions,
  Link,
} from "@mui/material";
import { CheckCircle, AlertTriangle, RefreshCw, Edit } from "lucide-react";

export function UserDeactivatedSuccessfully() {
  return (
    <Box sx={{ p: { xs: 3, md: 6 }, bgcolor: "#f5f7fb", minHeight: "100vh" }}>
      <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ xs: "flex-start", md: "center" }} justifyContent="space-between" sx={{ mb: 4 }}>
        <Box>
          <Typography variant="h5" fontWeight={700} color="text.primary">
            User Management
          </Typography>
          <Stack direction="row" spacing={1} alignItems="center" sx={{ mt: 1, color: "text.secondary" }}>
            <Typography variant="body2">Home</Typography>
            <Typography variant="body2">/</Typography>
            <Typography variant="body2">Users</Typography>
            <Typography variant="body2">/</Typography>
            <Typography variant="body2" color="text.primary">
              Sarah Johnson
            </Typography>
          </Stack>
        </Box>
        <Button variant="contained" color="warning">
          New User
        </Button>
      </Stack>

      <Stack direction={{ xs: "column", lg: "row" }} spacing={3}>
        <Box sx={{ flex: 2 }}>
          <Card sx={{ p: 3, mb: 3 }}>
            <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems="center" justifyContent="space-between">
              <Stack direction="row" spacing={2} alignItems="center">
                <Box sx={{ position: "relative" }}>
                  <Avatar src="https://i.pravatar.cc/150?img=5" sx={{ width: 80, height: 80 }} />
                  <Box
                    sx={{
                      position: "absolute",
                      bottom: -4,
                      right: -4,
                      width: 24,
                      height: 24,
                      borderRadius: "50%",
                      bgcolor: "error.main",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      border: "2px solid",
                      borderColor: "common.white",
                    }}
                  >
                    <CheckCircle size={14} color="white" />
                  </Box>
                </Box>
                <Box>
                  <Typography variant="h6" fontWeight={700} color="text.primary">
                    Sarah Johnson
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    sarah.johnson@company.com
                  </Typography>
                  <Stack direction="row" spacing={1} sx={{ mt: 1 }}>
                    <Chip label="Deactivated" size="small" color="error" />
                    <Typography variant="caption" color="text.secondary">
                      Employee ID: 0156
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      Tech Group
                    </Typography>
                  </Stack>
                </Box>
              </Stack>
              <Stack direction="row" spacing={2}>
                <Button variant="contained" color="success" startIcon={<RefreshCw size={16} />}>
                  Reactivate User
                </Button>
                <Button variant="outlined" startIcon={<Edit size={16} />}>
                  Edit Profile
                </Button>
              </Stack>
            </Stack>
          </Card>

          <Card sx={{ p: 0 }}>
            <Stack direction="row" spacing={2} sx={{ px: 3, borderBottom: "1px solid", borderColor: "divider" }}>
              {["Account Details", "Activity Log", "Permissions", "Security"].map((tab, i) => (
                <Button key={tab} variant={i === 0 ? "contained" : "text"} sx={{ borderRadius: 0 }}>
                  {tab}
                </Button>
              ))}
            </Stack>
            <Box sx={{ p: 3 }}>
              <Typography variant="subtitle1" fontWeight={700} color="text.primary" sx={{ mb: 2 }}>
                Personal Information
              </Typography>
              <Stack direction={{ xs: "column", md: "row" }} spacing={2} sx={{ mb: 3 }}>
                <TextField label="Full Name" value="Sarah Johnson" disabled fullWidth />
                <TextField label="Email Address" value="sarah.johnson@company.com" disabled fullWidth />
              </Stack>
              <Stack direction={{ xs: "column", md: "row" }} spacing={2} sx={{ mb: 3 }}>
                <TextField label="Phone Number" value="+1 (555) 123-4567" disabled fullWidth />
                <TextField label="Job Title" value="Marketing Manager" disabled fullWidth />
              </Stack>
              <Typography variant="subtitle1" fontWeight={700} color="text.primary" sx={{ mb: 2 }}>
                Assigned Roles (2)
              </Typography>
              <Stack direction="row" spacing={2}>
                <Chip label="Marketing Manager" color="primary" variant="outlined" />
              </Stack>
            </Box>
          </Card>
        </Box>

        <Box sx={{ flex: 1 }}>
          <Card sx={{ p: 3 }}>
            <Typography variant="subtitle1" fontWeight={700} color="text.primary" sx={{ mb: 2 }}>
              Deactivation Information
            </Typography>
            <Stack spacing={2}>
              {[
                { label: "Employee ID", value: "0156" },
                { label: "Joined Date", value: "April 15, 2024" },
                { label: "Deactivated On", value: "January 12, 2026 at 4:45 PM" },
                { label: "Last Login", value: "January 11, 2026" },
              ].map((item) => (
                <Box key={item.label}>
                  <Typography variant="caption" color="text.secondary">
                    {item.label}
                  </Typography>
                  <Typography variant="subtitle2" fontWeight={600} color="text.primary">
                    {item.value}
                  </Typography>
                </Box>
              ))}
              <Chip label="Deactivated" size="small" color="error" />
            </Stack>
          </Card>
        </Box>
      </Stack>

      <Dialog open maxWidth="sm" fullWidth>
        <DialogContent sx={{ textAlign: "center", py: 4 }}>
          <Box
            sx={{
              width: 64,
              height: 64,
              borderRadius: "50%",
              bgcolor: "success.light",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              mx: "auto",
              mb: 2,
            }}
          >
            <CheckCircle size={28} color="#16a34a" />
          </Box>
          <Typography variant="h6" fontWeight={700} color="text.primary" sx={{ mb: 1 }}>
            User Deactivated Successfully
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
            Sarah Johnson's account has been deactivated. All active sessions have been terminated and access permissions have been revoked.
          </Typography>

          <Card variant="outlined" sx={{ p: 2, mb: 2, textAlign: "left" }}>
            <Stack spacing={1}>
              <Stack direction="row" justifyContent="space-between">
                <Typography variant="caption" color="text.secondary">
                  Deactivated on:
                </Typography>
                <Typography variant="caption" color="text.primary">
                  February 21, 2026 at 07:25 PM
                </Typography>
              </Stack>
              <Stack direction="row" justifyContent="space-between">
                <Typography variant="caption" color="text.secondary">
                  Reason:
                </Typography>
                <Typography variant="caption" color="text.primary">
                  Employee departure
                </Typography>
              </Stack>
              <Stack direction="row" justifyContent="space-between">
                <Typography variant="caption" color="text.secondary">
                  Sessions terminated:
                </Typography>
                <Typography variant="caption" color="error.main">
                  3 active sessions
                </Typography>
              </Stack>
            </Stack>
          </Card>

          <Card variant="outlined" sx={{ p: 2, mb: 2, textAlign: "left", bgcolor: "error.light", borderColor: "error.main" }}>
            <Stack direction="row" spacing={2} alignItems="flex-start">
              <Box
                sx={{
                  width: 32,
                  height: 32,
                  borderRadius: "50%",
                  bgcolor: "error.main",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "common.white",
                }}
              >
                <AlertTriangle size={16} />
              </Box>
              <Box>
                <Typography variant="subtitle2" fontWeight={700} color="error.dark" sx={{ mb: 1 }}>
                  Active Sessions Terminated
                </Typography>
                <Typography variant="caption" color="text.secondary" display="block">
                  Web Browser (Chrome, Windows) Terminated
                </Typography>
                <Typography variant="caption" color="text.secondary" display="block">
                  Mobile App (iOS 17.2) Terminated
                </Typography>
                <Typography variant="caption" color="text.secondary" display="block">
                  Web Browser (Safari, MacOS) Terminated
                </Typography>
              </Box>
            </Stack>
          </Card>

          <Card variant="outlined" sx={{ p: 2, bgcolor: "success.light", borderColor: "success.main", textAlign: "left" }}>
            <Stack direction="row" spacing={1} alignItems="center">
              <CheckCircle size={16} color="#16a34a" />
              <Typography variant="caption" color="text.secondary">
                An audit log entry has been created for this action.
              </Typography>
            </Stack>
          </Card>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 3 }}>
          <Button variant="contained" fullWidth>
            Continue
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
