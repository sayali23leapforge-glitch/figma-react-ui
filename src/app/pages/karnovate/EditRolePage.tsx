import {
  Box,
  Breadcrumbs,
  Button,
  Checkbox,
  FormControl,
  FormControlLabel,
  Grid,
  InputAdornment,
  Link,
  MenuItem,
  OutlinedInput,
  Paper,
  Select,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import PeopleIcon from "@mui/icons-material/People";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import UploadFileIcon from "@mui/icons-material/UploadFile";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";

const permissionCategories = [
  {
    name: "User Management",
    desc: "Control user lifecycle and access",
    color: "#e3f2fd",
    permissions: [
      "Create Users",
      "Edit Users",
      "Delete Users",
      "Manage User Roles",
      "Reset Passwords",
      "Impersonate Users",
    ],
    selected: "Select All (6)",
  },
  {
    name: "Role Management",
    desc: "Manage roles and assign permissions",
    color: "#f3e5f5",
    permissions: [
      "Create Roles",
      "Edit Roles",
      "Delete Roles",
      "View Roles",
      "Clone Roles",
      "Role Hierarchy",
      "Assign Roles",
    ],
    selected: "Select All (7)",
  },
  {
    name: "Tenant Management",
    desc: "Manage tenants and organizations",
    color: "#e8f5e9",
    permissions: [
      "Create Tenants",
      "Edit Tenants",
      "View Tenants",
      "Delete Tenants",
      "Manage Tenant Settings",
      "Tenant Billing",
    ],
    selected: "Select All (6)",
  },
  {
    name: "Security & Audit",
    desc: "Security policies and compliance",
    color: "#ffebee",
    permissions: [
      "View Audit Logs",
      "Export Logs",
      "Security Policies",
      "Ticket Management",
      "Compliance Reports",
      "MFA Settings",
    ],
    selected: "Select All (10)",
  },
  {
    name: "System Administration",
    desc: "Core system configuration and settings",
    color: "#fff3e0",
    permissions: [
      "System Settings",
      "Email Templates",
      "Global Templates",
      "Integrations Settings",
      "API Management",
      "Backup & Restore",
      "Database Management",
      "System Monitoring",
    ],
    selected: "Select All (8)",
  },
];

export function EditRolePage() {
  return (
    <Box sx={{ p: 3 }}>
      <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }} justifyContent="space-between" sx={{ mb: 3 }}>
        <Box>
          <Typography variant="h5" fontWeight={700} color="text.primary">
            Edit Role
          </Typography>
          <Breadcrumbs sx={{ mt: 0.5 }}>
            <Link underline="hover" color="primary">
              Home
            </Link>
            <Link underline="hover" color="primary">
              Roles
            </Link>
            <Link underline="hover" color="primary">
              Super Admin
            </Link>
            <Typography color="text.primary">Edit</Typography>
          </Breadcrumbs>
        </Box>
        <Stack direction="row" spacing={1.5}>
          <Button variant="outlined" color="inherit">
            Cancel
          </Button>
          <Button variant="contained" color="warning">
            Save Changes
          </Button>
        </Stack>
      </Stack>

      <Grid container spacing={3}>
        <Grid item xs={12} lg={8}>
          <Stack spacing={3}>
            <Paper variant="outlined" sx={{ p: 3, borderRadius: 2 }}>
              <Typography variant="subtitle1" fontWeight={700} color="text.primary" sx={{ mb: 2 }}>
                Basic Information
              </Typography>
              <Stack spacing={2}>
                <TextField label="Role Name" defaultValue="Super Admin" fullWidth />
                <FormControl fullWidth>
                  <Select defaultValue="System Role">
                    <MenuItem value="System Role">System Role</MenuItem>
                    <MenuItem value="Custom Role">Custom Role</MenuItem>
                  </Select>
                </FormControl>
                <TextField
                  label="Description"
                  defaultValue="Full system access with all permissions for administrative tasks and user management across all tenants."
                  fullWidth
                  multiline
                  minRows={3}
                />
              </Stack>
            </Paper>

            <Paper variant="outlined" sx={{ p: 3, borderRadius: 2 }}>
              <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }} justifyContent="space-between" sx={{ mb: 2 }}>
                <Box>
                  <Typography variant="subtitle1" fontWeight={700} color="text.primary">
                    Permissions Management
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Configure role permissions across all categories
                  </Typography>
                </Box>
                <Stack direction="row" spacing={1}>
                  <Button variant="text">Select All</Button>
                  <Button variant="text">Clear All</Button>
                </Stack>
              </Stack>

              <OutlinedInput
                fullWidth
                placeholder="Search permissions..."
                startAdornment={
                  <InputAdornment position="start">
                    <SearchIcon fontSize="small" />
                  </InputAdornment>
                }
                sx={{ mb: 2 }}
              />

              <FormControl fullWidth sx={{ mb: 2 }}>
                <Select defaultValue="All Categories">
                  <MenuItem value="All Categories">All Categories</MenuItem>
                  <MenuItem value="User Management">User Management</MenuItem>
                  <MenuItem value="Role Management">Role Management</MenuItem>
                  <MenuItem value="Security & Audit">Security & Audit</MenuItem>
                </Select>
              </FormControl>

              <Stack spacing={2}>
                {permissionCategories.map((category) => (
                  <Paper key={category.name} variant="outlined" sx={{ p: 2, borderRadius: 2 }}>
                    <Stack direction={{ xs: "column", sm: "row" }} spacing={2} alignItems={{ sm: "center" }} justifyContent="space-between" sx={{ mb: 2 }}>
                      <Stack direction="row" spacing={2} alignItems="center">
                        <Box
                          sx={{
                            width: 48,
                            height: 48,
                            bgcolor: category.color,
                            borderRadius: 2,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        />
                        <Box>
                          <Typography fontWeight={700} color="text.primary">
                            {category.name}
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            {category.desc}
                          </Typography>
                        </Box>
                      </Stack>
                      <Button variant="contained">{category.selected}</Button>
                    </Stack>

                    <Grid container spacing={2}>
                      {category.permissions.map((perm) => (
                        <Grid item xs={12} sm={6} md={4} key={perm}>
                          <FormControlLabel control={<Checkbox defaultChecked />} label={perm} />
                        </Grid>
                      ))}
                    </Grid>
                  </Paper>
                ))}
              </Stack>
            </Paper>

            <Paper variant="outlined" sx={{ p: 3, borderRadius: 2 }}>
              <Typography variant="subtitle1" fontWeight={700} color="text.primary" sx={{ mb: 2 }}>
                Advanced Settings
              </Typography>
              <Stack spacing={2}>
                <FormControlLabel
                  control={<Checkbox defaultChecked />}
                  label={
                    <Box>
                      <Typography fontWeight={600} color="text.primary">
                        Active Role
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        This role can be assigned to users and is active in the system
                      </Typography>
                    </Box>
                  }
                />
                <FormControlLabel
                  control={<Checkbox />}
                  label={
                    <Box>
                      <Typography fontWeight={600} color="text.primary">
                        System Protected
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Prevent role from being deleted or modified by non-super admins
                      </Typography>
                    </Box>
                  }
                />
                <FormControlLabel
                  control={<Checkbox defaultChecked />}
                  label={
                    <Box>
                      <Typography fontWeight={600} color="text.primary">
                        Inheritable
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Allow this role to be inherited by child tenants
                      </Typography>
                    </Box>
                  }
                />
              </Stack>
            </Paper>
          </Stack>
        </Grid>

        <Grid item xs={12} lg={4}>
          <Stack spacing={3}>
            <Paper variant="outlined" sx={{ p: 3, borderRadius: 2 }}>
              <Typography variant="subtitle1" fontWeight={700} color="text.primary" sx={{ mb: 2 }}>
                Role Statistics
              </Typography>
              <Stack spacing={2}>
                <Box>
                  <Typography variant="caption" color="text.secondary">
                    Assigned Users
                  </Typography>
                  <Typography variant="h4" fontWeight={700} color="text.primary">
                    24
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="caption" color="text.secondary">
                    Permissions
                  </Typography>
                  <Typography variant="h4" fontWeight={700} color="text.primary">
                    18
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="caption" color="text.secondary">
                    Last Modified
                  </Typography>
                  <Typography fontWeight={600} color="text.primary">
                    2 days ago
                  </Typography>
                </Box>
              </Stack>
              <Button variant="contained" fullWidth sx={{ mt: 3 }}>
                Modify Permissions
              </Button>
            </Paper>

            <Paper variant="outlined" sx={{ p: 3, borderRadius: 2 }}>
              <Typography variant="subtitle1" fontWeight={700} color="text.primary" sx={{ mb: 2 }}>
                Quick Actions
              </Typography>
              <Stack spacing={1}>
                <Button variant="outlined" startIcon={<PeopleIcon />} fullWidth>
                  View Assigned Users
                </Button>
                <Button variant="outlined" startIcon={<ContentCopyIcon />} fullWidth>
                  Clone Role
                </Button>
                <Button variant="outlined" startIcon={<UploadFileIcon />} fullWidth>
                  Export Config
                </Button>
                <Button variant="outlined" color="error" startIcon={<DeleteOutlineIcon />} fullWidth>
                  Delete Role
                </Button>
              </Stack>
            </Paper>
          </Stack>
        </Grid>
      </Grid>
    </Box>
  );
}
