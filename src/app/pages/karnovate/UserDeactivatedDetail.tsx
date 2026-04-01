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
import { Users, Monitor, XCircle, RefreshCw, Edit } from "lucide-react";

export function UserDeactivatedDetail() {
  const userData = {
    name: "Sarah Johnson",
    email: "sarah.johnson@company.com",
    avatar: "https://i.pravatar.cc/150?img=5",
    employeeId: "EMP-2024-0156",
    department: "Marketing",
    tenant: "Acme Corp",
    userId: "usr_2024_0156",
    accountCreated: "January 15, 2024",
    lastLogin: "March 14, 2024 at 4:45 PM",
    status: "Deactivated",
    fullName: "Sarah Johnson",
    phoneNumber: "+1 (555) 123-4567",
    jobTitle: "Marketing Manager",
  };

  const assignedRoles = [
    {
      icon: Users,
      name: "Marketing Manager",
      description: "Standard access level",
    },
    {
      icon: Edit,
      name: "Campaign Editor",
      description: "Marketing tools access",
    },
  ];

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#f5f7fb" }}>
      <Box sx={{ bgcolor: "common.white", borderBottom: "1px solid", borderColor: "divider" }}>
        <Stack
          direction={{ xs: "column", md: "row" }}
          spacing={2}
          alignItems={{ xs: "flex-start", md: "center" }}
          justifyContent="space-between"
          sx={{ px: { xs: 3, md: 8 }, py: 3 }}
        >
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
                {userData.name}
              </Typography>
            </Stack>
          </Box>
          <Stack direction="row" spacing={2}>
            <Button variant="outlined" startIcon={<Monitor size={16} />}>
              Notifications
            </Button>
            <Button variant="contained" color="warning">
              New User
            </Button>
          </Stack>
        </Stack>
      </Box>

      <Box sx={{ px: { xs: 3, md: 8 }, py: 4 }}>
        <Card sx={{ p: { xs: 3, md: 4 }, mb: 3 }}>
          <Stack direction={{ xs: "column", md: "row" }} spacing={3} alignItems="center" justifyContent="space-between">
            <Stack direction="row" spacing={2} alignItems="center">
              <Box sx={{ position: "relative" }}>
                <Avatar src={userData.avatar} sx={{ width: 80, height: 80 }} />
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
                  }}
                >
                  <XCircle size={14} color="white" />
                </Box>
              </Box>
              <Box>
                <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1 }}>
                  <Typography variant="h6" fontWeight={700} color="text.primary">
                    {userData.name}
                  </Typography>
                  <Chip label={userData.status} size="small" color="error" icon={<XCircle size={12} />} />
                </Stack>
                <Typography variant="body2" color="text.secondary">
                  {userData.email}
                </Typography>
                <Stack direction="row" spacing={2} sx={{ mt: 1 }}>
                  <Typography variant="caption" color="text.secondary">
                    Employee ID: {userData.employeeId}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Department: {userData.department}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Tenant: {userData.tenant}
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

        <Card sx={{ p: 0, mb: 3 }}>
          <Stack direction="row" spacing={2} sx={{ px: 3, borderBottom: "1px solid", borderColor: "divider" }}>
            {["Account Details", "Roles & Permissions", "Activity History", "Security Settings"].map((label) => (
              <Button key={label} variant={label === "Account Details" ? "contained" : "text"} sx={{ borderRadius: 0 }}>
                {label}
              </Button>
            ))}
          </Stack>
          <Box sx={{ p: 3 }}>
            <Stack direction={{ xs: "column", md: "row" }} spacing={3}>
              <Box sx={{ flex: 1 }}>
                <Typography variant="h6" fontWeight={700} color="text.primary" sx={{ mb: 2 }}>
                  Personal Information
                </Typography>
                <Stack spacing={2}>
                  <TextField label="Full Name" value={userData.fullName} disabled fullWidth />
                  <TextField label="Email Address" value={userData.email} disabled fullWidth />
                  <TextField label="Phone Number" value={userData.phoneNumber} disabled fullWidth />
                  <TextField label="Job Title" value={userData.jobTitle} disabled fullWidth />
                </Stack>
              </Box>
              <Box sx={{ flex: 1 }}>
                <Typography variant="h6" fontWeight={700} color="text.primary" sx={{ mb: 2 }}>
                  Account Information
                </Typography>
                <Stack spacing={2}>
                  <TextField label="User ID" value={userData.userId} disabled fullWidth />
                  <TextField label="Account Created" value={userData.accountCreated} disabled fullWidth />
                  <TextField label="Last Login" value={userData.lastLogin} disabled fullWidth />
                  <Stack direction="row" spacing={1} alignItems="center">
                    <Typography variant="body2" color="text.secondary">
                      Account Status
                    </Typography>
                    <Chip label={userData.status} size="small" color="error" icon={<XCircle size={12} />} />
                  </Stack>
                </Stack>
              </Box>
            </Stack>

            <Box sx={{ mt: 4 }}>
              <Typography variant="h6" fontWeight={700} color="text.primary" sx={{ mb: 2 }}>
                Assigned Roles (Suspended)
              </Typography>
              <Stack direction={{ xs: "column", md: "row" }} spacing={2}>
                {assignedRoles.map((role) => {
                  const Icon = role.icon;
                  return (
                    <Card key={role.name} variant="outlined" sx={{ p: 2, flex: 1, bgcolor: "grey.50" }}>
                      <Stack direction="row" spacing={2} alignItems="center">
                        <Box
                          sx={{
                            width: 40,
                            height: 40,
                            borderRadius: 2,
                            bgcolor: "grey.200",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          <Icon size={18} />
                        </Box>
                        <Box>
                          <Typography variant="subtitle2" fontWeight={600} color="text.primary">
                            {role.name}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            {role.description}
                          </Typography>
                        </Box>
                      </Stack>
                    </Card>
                  );
                })}
              </Stack>
            </Box>
          </Box>
        </Card>
      </Box>
    </Box>
  );
}
