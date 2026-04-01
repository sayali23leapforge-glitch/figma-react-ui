import {
  Box,
  Breadcrumbs,
  Button,
  Checkbox,
  FormControlLabel,
  Grid,
  Link as MuiLink,
  OutlinedInput,
  Paper,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { Link as RouterLink } from "react-router";

const permissionGroups = [
  {
    name: "User Management",
    desc: "Control user lifecycle and user access",
    headerBg: "#e3f2fd",
    badgeBg: "#1976d2",
    badgeText: "Select All (8)",
    permissions: [
      "Create Users",
      "Edit Users",
      "Delete Users",
      "View Users",
      "Manage User Status",
      "Reset Passwords",
      "Assign Roles",
      "Export User Data",
    ],
    checkedCount: 8,
  },
  {
    name: "Role Management",
    desc: "Manage roles and permissions",
    headerBg: "#f3e5f5",
    badgeBg: "#6a1b9a",
    badgeText: "Select All (7)",
    permissions: [
      "Create Roles",
      "Edit Roles",
      "Delete Roles",
      "View Roles",
      "Assign Permissions",
      "Clone Roles",
      "Manage Permissions",
    ],
    checkedCount: 7,
  },
  {
    name: "Tenant Management",
    desc: "Multi-tenant provisioning",
    headerBg: "#e8f5e9",
    badgeBg: "#2e7d32",
    badgeText: "Select All (8)",
    permissions: [
      "Create Tenants",
      "Edit Tenants",
      "Delete Tenants",
      "View Tenants",
      "Manage Subscriptions",
      "Configure Settings",
      "Billing Management",
      "Tenant Analytics",
    ],
    checkedCount: 8,
  },
  {
    name: "Security & Audit",
    desc: "Security monitoring and logs",
    headerBg: "#ffebee",
    badgeBg: "#d32f2f",
    badgeText: "Select All (6)",
    permissions: [
      "View Audit Logs",
      "Export Logs",
      "Security Alerts",
      "Manage Policies",
      "Backup & Restore",
      "Audit Reports",
    ],
    checkedCount: 4,
  },
  {
    name: "System Administration",
    desc: "System-level configuration and management",
    headerBg: "#f5f5f5",
    badgeBg: "#616161",
    badgeText: "Select All (4)",
    permissions: [
      "System Configuration",
      "Database Management",
      "Email Templates",
      "System Monitoring",
      "Notification Settings",
      "Backup & Restore",
    ],
    checkedCount: 3,
  },
];

export function EditRoleSuperAdmin() {
  return (
    <Box sx={{ p: 3 }}>
      <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }} justifyContent="space-between" sx={{ mb: 3 }}>
        <Box>
          <Typography variant="h5" fontWeight={700} color="text.primary">
            Edit Role
          </Typography>
          <Breadcrumbs sx={{ mt: 0.5 }}>
            <MuiLink component={RouterLink} to="/karnovate" underline="hover" color="primary">
              Home
            </MuiLink>
            <MuiLink component={RouterLink} to="/karnovate/roles" underline="hover" color="primary">
              Roles
            </MuiLink>
            <MuiLink component={RouterLink} to="/karnovate/senior-developer-role" underline="hover" color="primary">
              Super Admin
            </MuiLink>
            <Typography color="text.primary">Edit</Typography>
          </Breadcrumbs>
        </Box>
        <Stack direction="row" spacing={1.5}>
          <Button variant="outlined" color="inherit">
            Cancel
          </Button>
          <Button variant="contained" color="info">
            Preview Changes
          </Button>
          <Button variant="contained" color="warning">
            Save Changes
          </Button>
        </Stack>
      </Stack>

      <Paper variant="outlined" sx={{ p: 3, borderRadius: 2 }}>
        <Typography variant="h6" fontWeight={700} color="text.primary" sx={{ mb: 3 }}>
          Basic Information
        </Typography>

        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid item xs={12} md={6}>
            <TextField label="Role Name" required defaultValue="Super Admin" fullWidth />
          </Grid>
          <Grid item xs={12} md={6}>
            <TextField label="Role Type" defaultValue="System Role" disabled fullWidth />
          </Grid>
          <Grid item xs={12}>
            <TextField
              label="Description"
              defaultValue="Full system access with all permissions for administrative tasks and user management across all tenants."
              fullWidth
              multiline
              minRows={2}
            />
          </Grid>
        </Grid>

        <Box sx={{ borderTop: "1px solid", borderColor: "divider", pt: 3 }}>
          <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }} justifyContent="space-between" sx={{ mb: 3 }}>
            <Box>
              <Typography fontWeight={700} color="text.primary">
                Permissions Management
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Configure granular access controls for this role
              </Typography>
            </Box>
            <Stack direction="row" spacing={1} alignItems="center">
              <Typography color="primary" fontWeight={600}>
                42 Selected
              </Typography>
              <Button size="small">Select All</Button>
              <Button size="small" color="inherit">
                Clear All
              </Button>
            </Stack>
          </Stack>

          <Stack direction={{ xs: "column", sm: "row" }} spacing={2} sx={{ mb: 3 }}>
            <OutlinedInput fullWidth placeholder="Search permissions..." />
            <Button variant="outlined" color="inherit" sx={{ whiteSpace: "nowrap" }}>
              All Categories
            </Button>
          </Stack>

          <Stack spacing={3}>
            {permissionGroups.map((group) => (
              <Paper key={group.name} variant="outlined" sx={{ borderRadius: 2 }}>
                <Box sx={{ p: 2, bgcolor: group.headerBg, borderBottom: "1px solid", borderColor: "divider" }}>
                  <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }}>
                    <Box sx={{ width: 40, height: 40, borderRadius: 1, bgcolor: group.badgeBg }} />
                    <Box flex={1}>
                      <Stack direction="row" spacing={1} alignItems="center">
                        <Typography fontWeight={700} color="text.primary">
                          {group.name}
                        </Typography>
                        <Box
                          sx={{
                            px: 1,
                            py: 0.25,
                            borderRadius: 1,
                            bgcolor: group.badgeBg,
                            color: "#fff",
                            fontSize: 12,
                            fontWeight: 600,
                          }}
                        >
                          {group.badgeText}
                        </Box>
                      </Stack>
                      <Typography variant="body2" color="text.secondary">
                        {group.desc}
                      </Typography>
                    </Box>
                  </Stack>
                </Box>
                <Box sx={{ p: 2 }}>
                  <Grid container spacing={2}>
                    {group.permissions.map((perm, index) => (
                      <Grid item xs={12} sm={6} md={4} key={perm}>
                        <FormControlLabel
                          control={<Checkbox defaultChecked={index < group.checkedCount} />}
                          label={perm}
                        />
                      </Grid>
                    ))}
                  </Grid>
                </Box>
              </Paper>
            ))}
          </Stack>
        </Box>
      </Paper>
    </Box>
  );
}
