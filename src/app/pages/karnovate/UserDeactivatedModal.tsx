import { useState } from "react";
import { Link as RouterLink } from "react-router";
import {
  Box,
  Stack,
  Typography,
  Card,
  Button,
  Chip,
  TextField,
  Dialog,
  DialogContent,
  DialogActions,
  Avatar,
  Link,
} from "@mui/material";
import { CheckCircle, AlertTriangle } from "lucide-react";

export function UserDeactivatedModal() {
  const [showModal, setShowModal] = useState(true);

  return (
    <Box sx={{ p: { xs: 3, md: 6 }, bgcolor: "#f5f7fb", minHeight: "100vh" }}>
      <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ xs: "flex-start", md: "center" }} justifyContent="space-between" sx={{ mb: 4 }}>
        <Box>
          <Typography variant="h5" fontWeight={700} color="text.primary">
            User Management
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
              Sarah Johnson
            </Typography>
          </Stack>
        </Box>
        <Button variant="contained" color="warning">
          New User
        </Button>
      </Stack>

      <Box sx={{ opacity: showModal ? 0.5 : 1, pointerEvents: showModal ? "none" : "auto" }}>
        <Card sx={{ p: 3, mb: 3 }}>
          <Stack direction={{ xs: "column", md: "row" }} spacing={3} alignItems="center" justifyContent="space-between">
            <Stack direction="row" spacing={2} alignItems="center">
              <Avatar src="https://i.pravatar.cc/150?img=5" sx={{ width: 64, height: 64 }} />
              <Box>
                <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1 }}>
                  <Typography variant="h6" fontWeight={700} color="text.primary">
                    Sarah Johnson
                  </Typography>
                  <Chip label="Deactivated" size="small" color="error" />
                </Stack>
                <Typography variant="body2" color="text.secondary">
                  sarah.johnson@company.com
                </Typography>
                <Stack direction="row" spacing={2} sx={{ mt: 1 }}>
                  <Typography variant="caption" color="text.secondary">
                    Employee ID: EMP-2024-0156
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Department: Marketing
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Tenant: Acme Corp
                  </Typography>
                </Stack>
              </Box>
            </Stack>
            <Stack direction="row" spacing={2}>
              <Button variant="contained" color="success">
                Reactivate User
              </Button>
              <Button variant="outlined">Edit Profile</Button>
            </Stack>
          </Stack>
        </Card>

        <Card sx={{ p: 0 }}>
          <Stack direction="row" spacing={2} sx={{ px: 3, borderBottom: "1px solid", borderColor: "divider" }}>
            {["Account Details", "Roles & Permissions", "Activity History", "Security Settings"].map((tab, i) => (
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
            <Typography variant="subtitle1" fontWeight={700} color="text.primary" sx={{ mb: 2 }}>
              Assigned Roles (Suspended)
            </Typography>
            <Stack direction={{ xs: "column", md: "row" }} spacing={2}>
              {[
                { title: "Marketing Manager", description: "Standard access level" },
                { title: "Campaign Editor", description: "Marketing tools access" },
              ].map((role) => (
                <Card key={role.title} variant="outlined" sx={{ p: 2, flex: 1, bgcolor: "grey.50" }}>
                  <Typography variant="subtitle2" fontWeight={600} color="text.primary">
                    {role.title}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {role.description}
                  </Typography>
                </Card>
              ))}
            </Stack>
          </Box>
        </Card>
      </Box>

      <Dialog open={showModal} onClose={() => setShowModal(false)} maxWidth="sm" fullWidth>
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
                  flexShrink: 0,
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
          <Button variant="contained" fullWidth component={RouterLink} to="/karnovate/users" onClick={() => setShowModal(false)}>
            Continue
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
