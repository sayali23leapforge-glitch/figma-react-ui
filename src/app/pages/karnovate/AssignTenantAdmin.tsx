import {
  Avatar,
  Box,
  Button,
  Chip,
  Grid,
  IconButton,
  Paper,
  Stack,
  Switch,
  TextField,
  Typography,
} from "@mui/material";
import { AlertTriangle, Check, Eye, Mail, Search, UserPlus } from "lucide-react";

const users = [
  { name: "Sarah Johnson", email: "sarah.johnson@acme.com", status: "Active", role: "Manager", avatar: "https://i.pravatar.cc/150?img=5", selected: true },
  { name: "David Wilson", email: "david.wilson@acme.com", status: "Active", role: "Employee", avatar: "https://i.pravatar.cc/150?img=7", selected: false },
  { name: "Emily Chen", email: "emily.chen@acme.com", status: "Active", role: "Lead", avatar: "https://i.pravatar.cc/150?img=9", selected: false },
  { name: "Robert Brown", email: "robert.brown@acme.com", status: "Active", role: "Developer", avatar: "https://i.pravatar.cc/150?img=11", selected: false },
];

const permissions = [
  { name: "User Management", desc: "Create, edit, and delete users", enabled: true },
  { name: "Role Management", desc: "Assign and modify user roles", enabled: true },
  { name: "Security Settings", desc: "Configure security policies", enabled: true },
  { name: "Billing Access", desc: "View and manage billing information", enabled: false },
  { name: "Audit Logs", desc: "Access to audit logs and reports", enabled: true },
  { name: "System Configuration", desc: "Modify system-wide settings", enabled: false },
];

export function AssignTenantAdmin() {
  const selectedUser = users[0];
  const enabledPermissions = permissions.filter((p) => p.enabled);
  const disabledPermissions = permissions.filter((p) => !p.enabled);

  return (
    <Box sx={{ p: 4 }}>
      <Stack direction={{ xs: "column", md: "row" }} spacing={2} justifyContent="space-between" sx={{ mb: 3 }}>
        <Box>
          <Typography variant="h5" fontWeight={700}>
            Assign Tenant Admin
          </Typography>
          <Stack direction="row" spacing={1} sx={{ mt: 1 }} alignItems="center">
            {["Home", "IAM", "Tenants", "Acme Corporation", "Assign Admin"].map((crumb, index) => (
              <Stack key={crumb} direction="row" spacing={1} alignItems="center">
                <Typography color={index === 4 ? "text.primary" : "primary.main"} variant="body2">
                  {crumb}
                </Typography>
                {index < 4 && <Typography color="text.secondary">/</Typography>}
              </Stack>
            ))}
          </Stack>
        </Box>
        <Button variant="outlined">Cancel</Button>
      </Stack>

      <Paper variant="outlined" sx={{ p: 3, borderRadius: 3, mb: 3 }}>
        <Stack direction="row" spacing={2} alignItems="center">
          <Box
            sx={{
              width: 64,
              height: 64,
              bgcolor: "secondary.main",
              color: "common.white",
              borderRadius: 3,
              display: "grid",
              placeItems: "center",
              fontWeight: 700,
              fontSize: 20,
            }}
          >
            AC
          </Box>
          <Box>
            <Typography variant="h6" fontWeight={700}>
              Acme Corporation
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Assigning administrator privileges
            </Typography>
          </Box>
        </Stack>
      </Paper>

      <Grid container spacing={3}>
        <Grid item xs={12} md={4}>
          <Paper variant="outlined" sx={{ borderRadius: 3 }}>
            <Box sx={{ p: 3, borderBottom: "1px solid", borderColor: "grey.200" }}>
              <Typography fontWeight={700}>Select User</Typography>
            </Box>
            <Box sx={{ p: 3 }}>
              <TextField
                fullWidth
                placeholder="Search users by name or email..."
                InputProps={{
                  startAdornment: (
                    <IconButton size="small" sx={{ mr: 1 }}>
                      <Search size={16} />
                    </IconButton>
                  ),
                }}
              />
              <Stack spacing={1.5} sx={{ mt: 2 }}>
                {users.map((user) => (
                  <Paper
                    key={user.email}
                    variant="outlined"
                    sx={{
                      p: 1.5,
                      borderRadius: 2,
                      borderColor: user.selected ? "primary.main" : "grey.300",
                      bgcolor: user.selected ? "primary.light" : "transparent",
                      cursor: "pointer",
                    }}
                  >
                    <Stack direction="row" spacing={1.5} alignItems="center">
                      <Avatar src={user.avatar} sx={{ width: 40, height: 40 }} />
                      <Box sx={{ flex: 1 }}>
                        <Typography variant="body2" fontWeight={600}>
                          {user.name}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {user.email}
                        </Typography>
                      </Box>
                      {user.selected && (
                        <Box
                          sx={{
                            width: 24,
                            height: 24,
                            bgcolor: "primary.main",
                            color: "common.white",
                            borderRadius: "50%",
                            display: "grid",
                            placeItems: "center",
                          }}
                        >
                          <Check size={14} />
                        </Box>
                      )}
                    </Stack>
                  </Paper>
                ))}
              </Stack>
            </Box>
          </Paper>
        </Grid>

        <Grid item xs={12} md={4}>
          <Paper variant="outlined" sx={{ borderRadius: 3 }}>
            <Box sx={{ p: 3, borderBottom: "1px solid", borderColor: "grey.200" }}>
              <Typography fontWeight={700}>Admin Permissions</Typography>
            </Box>
            <Box sx={{ p: 3 }}>
              <Stack spacing={2}>
                {permissions.map((permission) => (
                  <Stack key={permission.name} direction="row" justifyContent="space-between" spacing={2}>
                    <Box>
                      <Typography variant="body2" fontWeight={600}>
                        {permission.name}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {permission.desc}
                      </Typography>
                    </Box>
                    <Switch defaultChecked={permission.enabled} />
                  </Stack>
                ))}
              </Stack>
              <Box sx={{ mt: 3, pt: 2, borderTop: "1px solid", borderColor: "grey.200" }}>
                <Typography variant="body2" color="success.main" fontWeight={600}>
                  {enabledPermissions.length} permissions will be granted
                </Typography>
              </Box>
            </Box>
          </Paper>
        </Grid>

        <Grid item xs={12} md={4}>
          <Stack spacing={3}>
            <Paper variant="outlined" sx={{ p: 3, borderRadius: 3 }}>
              <Typography fontWeight={700} sx={{ mb: 2 }}>
                Selected User
              </Typography>
              <Stack alignItems="center" spacing={1.5} sx={{ mb: 3 }}>
                <Avatar src={selectedUser.avatar} sx={{ width: 80, height: 80 }} />
                <Typography variant="h6" fontWeight={700}>
                  {selectedUser.name}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {selectedUser.email}
                </Typography>
                <Stack direction="row" spacing={1}>
                  <Chip label="Active" size="small" color="success" />
                  <Chip label={selectedUser.role} size="small" color="info" />
                </Stack>
              </Stack>

              <Stack spacing={2} sx={{ mb: 3 }}>
                {[
                  { label: "Joined", value: "Jan 20, 2024" },
                  { label: "Last Login", value: "2 hours ago" },
                  { label: "Department", value: "Operations" },
                ].map((row) => (
                  <Box key={row.label}>
                    <Typography variant="caption" color="text.secondary">
                      {row.label}
                    </Typography>
                    <Typography variant="body2" fontWeight={600}>
                      {row.value}
                    </Typography>
                  </Box>
                ))}
              </Stack>

              <Box sx={{ bgcolor: "primary.light", borderRadius: 2, p: 2 }}>
                <Typography variant="body2" fontWeight={700} sx={{ mb: 1 }}>
                  Permission Summary
                </Typography>
                <Stack spacing={1}>
                  {enabledPermissions.map((permission) => (
                    <Stack key={permission.name} direction="row" spacing={1} alignItems="center">
                      <Check size={14} color="#16a34a" />
                      <Typography variant="body2">{permission.name}</Typography>
                    </Stack>
                  ))}
                  {disabledPermissions.map((permission) => (
                    <Stack key={permission.name} direction="row" spacing={1} alignItems="center" sx={{ opacity: 0.5 }}>
                      <Typography variant="body2">○</Typography>
                      <Typography variant="body2">{permission.name}</Typography>
                    </Stack>
                  ))}
                </Stack>
              </Box>
            </Paper>

            <Paper variant="outlined" sx={{ p: 3, borderRadius: 3 }}>
              <Typography fontWeight={700} sx={{ mb: 2 }}>
                Actions
              </Typography>
              <Stack spacing={1.5}>
                <Button variant="contained" startIcon={<UserPlus size={16} />}>
                  Assign Admin Role
                </Button>
                <Button variant="outlined" startIcon={<Mail size={16} />}>
                  Send Notification
                </Button>
                <Button variant="outlined" startIcon={<Eye size={16} />}>
                  Preview Changes
                </Button>
              </Stack>
              <Box sx={{ bgcolor: "warning.light", borderRadius: 2, p: 2, mt: 2 }}>
                <Stack direction="row" spacing={1.5}>
                  <AlertTriangle size={16} color="#b45309" />
                  <Box>
                    <Typography variant="caption" fontWeight={700} color="warning.dark">
                      Important
                    </Typography>
                    <Typography variant="caption" color="text.secondary" sx={{ display: "block", mt: 0.5 }}>
                      Admin privileges will be effective immediately. The user will receive an email notification.
                    </Typography>
                  </Box>
                </Stack>
              </Box>
            </Paper>
          </Stack>
        </Grid>
      </Grid>
    </Box>
  );
}
