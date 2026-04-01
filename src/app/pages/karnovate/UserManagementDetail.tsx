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
  Link,
} from "@mui/material";
import { UserX, Edit } from "lucide-react";

export function UserManagementDetail() {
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

      <Card sx={{ p: 3, mb: 3 }}>
        <Stack direction={{ xs: "column", md: "row" }} spacing={3} alignItems="center" justifyContent="space-between">
          <Stack direction="row" spacing={2} alignItems="center">
            <Box sx={{ position: "relative" }}>
              <Avatar src="https://i.pravatar.cc/150?img=5" sx={{ width: 64, height: 64 }} />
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
            <Box>
              <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1 }}>
                <Typography variant="h6" fontWeight={700} color="text.primary">
                  Sarah Johnson
                </Typography>
                <Chip label="Active" size="small" color="success" />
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
            <Button component={RouterLink} to="/karnovate/user-deactivated-modal" variant="contained" color="error" startIcon={<UserX size={16} />}>
              Deactivate User
            </Button>
            <Button variant="outlined" startIcon={<Edit size={16} />}>
              Edit Profile
            </Button>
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
          <Stack direction={{ xs: "column", md: "row" }} spacing={3}>
            <Box sx={{ flex: 1 }}>
              <Typography variant="subtitle1" fontWeight={700} color="text.primary" sx={{ mb: 2 }}>
                Personal Information
              </Typography>
              <Stack spacing={2}>
                <TextField label="Full Name" defaultValue="Sarah Johnson" fullWidth />
                <TextField label="Email Address" defaultValue="sarah.johnson@company.com" fullWidth />
                <TextField label="Phone Number" defaultValue="+1 (555) 123-4567" fullWidth />
                <TextField label="Job Title" defaultValue="Marketing Manager" fullWidth />
              </Stack>
            </Box>
            <Box sx={{ flex: 1 }}>
              <Typography variant="subtitle1" fontWeight={700} color="text.primary" sx={{ mb: 2 }}>
                Account Information
              </Typography>
              <Stack spacing={2}>
                <TextField label="User ID" defaultValue="usr_2024_0156" fullWidth disabled />
                <TextField label="Account Created" defaultValue="January 15, 2024" fullWidth disabled />
                <TextField label="Last Login" defaultValue="March 14, 2024 at 4:45 PM" fullWidth disabled />
                <Stack direction="row" spacing={1} alignItems="center">
                  <Typography variant="body2" color="text.secondary">
                    Account Status
                  </Typography>
                  <Chip label="Active" size="small" color="success" />
                </Stack>
              </Stack>
            </Box>
          </Stack>

          <Box sx={{ mt: 4 }}>
            <Typography variant="subtitle1" fontWeight={700} color="text.primary" sx={{ mb: 2 }}>
              Assigned Roles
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

          <Stack direction="row" spacing={2} justifyContent="flex-end" sx={{ mt: 3 }}>
            <Button variant="outlined">Cancel</Button>
            <Button variant="contained">Save Changes</Button>
          </Stack>
        </Box>
      </Card>
    </Box>
  );
}
