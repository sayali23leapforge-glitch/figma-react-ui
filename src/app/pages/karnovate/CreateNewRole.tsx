import { useState } from "react";
import { Link } from "react-router";
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Button,
  Checkbox,
  Chip,
  FormControlLabel,
  Grid,
  Paper,
  Stack,
  Switch,
  TextField,
  Typography,
} from "@mui/material";
import { Check, ChevronDown, Eye, Search, Settings, Users } from "lucide-react";

export function CreateNewRole() {
  const [selectedPermissions] = useState({
    createUsers: true,
    editUsers: true,
    viewAnalytics: true,
    exportReports: true,
    manageContent: true,
  });

  const categories = [
    { icon: "👥", name: "User Management", count: 8, expanded: true },
    { icon: "📊", name: "Analytics & Reports", count: 6, expanded: false },
    { icon: "⚙️", name: "System Settings", count: 10, expanded: false },
    { icon: "🔒", name: "Security & Access", count: 10, expanded: false },
  ];

  return (
    <Box sx={{ p: 4 }}>
      <Stack direction={{ xs: "column", md: "row" }} spacing={2} justifyContent="space-between" sx={{ mb: 3 }}>
        <Box>
          <Typography variant="h5" fontWeight={700}>
            Create New Role
          </Typography>
          <Stack direction="row" spacing={1} sx={{ mt: 0.5 }} alignItems="center">
            <Typography component={Link} to="/karnovate" style={{ textDecoration: "none", color: "#1976d2" }}>
              Home
            </Typography>
            <Typography color="text.secondary">/</Typography>
            <Typography component={Link} to="/karnovate/roles" style={{ textDecoration: "none", color: "#1976d2" }}>
              Roles
            </Typography>
            <Typography color="text.secondary">/</Typography>
            <Typography color="text.primary">Create</Typography>
          </Stack>
        </Box>
        <Stack direction="row" spacing={1.5}>
          <Button component={Link} to="/karnovate/roles" variant="outlined">
            Cancel
          </Button>
          <Button variant="contained" color="warning">
            Create Role
          </Button>
        </Stack>
      </Stack>

      <Grid container spacing={3}>
        <Grid item xs={12} md={8}>
          <Stack spacing={3}>
            <Paper variant="outlined" sx={{ p: 3, borderRadius: 3 }}>
              <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
                <Box sx={{ width: 40, height: 40, bgcolor: "primary.light", borderRadius: "50%", display: "grid", placeItems: "center", fontWeight: 700 }}>
                  1
                </Box>
                <Box>
                  <Typography fontWeight={700}>Basic Information</Typography>
                  <Typography variant="body2" color="text.secondary">
                    Define the role name and description
                  </Typography>
                </Box>
              </Stack>

              <Stack spacing={2}>
                <Box>
                  <Typography variant="body2" fontWeight={600} sx={{ mb: 1 }}>
                    Role Name <Typography component="span" color="error.main">*</Typography>
                  </Typography>
                  <TextField fullWidth placeholder="e.g., Content Manager" />
                  <Typography variant="caption" color="text.secondary" sx={{ mt: 0.5, display: "block" }}>
                    Choose a clear, descriptive name for this role
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="body2" fontWeight={600} sx={{ mb: 1 }}>
                    Description
                  </Typography>
                  <TextField fullWidth multiline rows={3} placeholder="Describe the purpose and responsibilities of this role..." />
                </Box>
                <Grid container spacing={2}>
                  <Grid item xs={12} md={6}>
                    <Typography variant="body2" fontWeight={600} sx={{ mb: 1 }}>
                      Role Type <Typography component="span" color="error.main">*</Typography>
                    </Typography>
                    <TextField select fullWidth defaultValue="Select type">
                      <option value="Select type">Select type</option>
                      <option value="System Role">System Role</option>
                      <option value="Custom Role">Custom Role</option>
                    </TextField>
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <Typography variant="body2" fontWeight={600} sx={{ mb: 1 }}>
                      Icon
                    </Typography>
                    <Stack direction="row" spacing={1}>
                      <TextField fullWidth placeholder="fa-user-shield" />
                      <Button variant="outlined" startIcon={<Search size={16} />}>
                        Browse
                      </Button>
                    </Stack>
                  </Grid>
                </Grid>
                <Box>
                  <Typography variant="body2" fontWeight={600} sx={{ mb: 1 }}>
                    Tenant Assignment
                  </Typography>
                  <TextField select fullWidth defaultValue="Global (All Tenants)">
                    <option value="Global (All Tenants)">Global (All Tenants)</option>
                    <option value="Specific Tenants">Specific Tenants</option>
                  </TextField>
                </Box>
              </Stack>
            </Paper>

            <Paper variant="outlined" sx={{ p: 3, borderRadius: 3 }}>
              <Stack direction="row" justifyContent="space-between" sx={{ mb: 2 }}>
                <Stack direction="row" spacing={2} alignItems="center">
                  <Box sx={{ width: 40, height: 40, bgcolor: "secondary.light", borderRadius: "50%", display: "grid", placeItems: "center", fontWeight: 700 }}>
                    2
                  </Box>
                  <Box>
                    <Typography fontWeight={700}>Permissions</Typography>
                    <Typography variant="body2" color="text.secondary">
                      Select permissions for this role
                    </Typography>
                  </Box>
                </Stack>
                <Stack direction="row" spacing={1.5} alignItems="center">
                  <Typography variant="body2" color="text.secondary">
                    24 selected
                  </Typography>
                  <Button size="small">Clear All</Button>
                </Stack>
              </Stack>

              <TextField
                fullWidth
                placeholder="Search permissions..."
                InputProps={{
                  startAdornment: (
                    <Box sx={{ mr: 1 }}>
                      <Search size={16} />
                    </Box>
                  ),
                }}
                sx={{ mb: 2 }}
              />

              <Stack spacing={1.5}>
                {categories.map((category) => (
                  <Accordion key={category.name} defaultExpanded={category.expanded}>
                    <AccordionSummary expandIcon={<ChevronDown size={16} />}>
                      <Stack direction="row" spacing={2} alignItems="center">
                        <Checkbox defaultChecked />
                        <Typography>{category.icon}</Typography>
                        <Box>
                          <Typography fontWeight={600}>{category.name}</Typography>
                          <Typography variant="body2" color="text.secondary">
                            {category.count} permissions
                          </Typography>
                        </Box>
                      </Stack>
                    </AccordionSummary>
                    <AccordionDetails>
                      <Stack spacing={1}>
                        {["View Users", "Create Users", "Edit Users", "Delete Users"].map((perm, index) => (
                          <Stack key={perm} direction="row" spacing={1.5} alignItems="center">
                            <Checkbox defaultChecked={index < 2} />
                            <Typography variant="body2">{perm}</Typography>
                            <Typography variant="caption" color="text.secondary">
                              Can view user list and details
                            </Typography>
                          </Stack>
                        ))}
                      </Stack>
                    </AccordionDetails>
                  </Accordion>
                ))}
              </Stack>

              <Paper variant="outlined" sx={{ mt: 2, p: 2, borderRadius: 2, bgcolor: "info.light" }}>
                <Stack direction="row" spacing={1} alignItems="center">
                  <Typography color="info.main">💡</Typography>
                  <Typography variant="body2">
                    Use templates to quickly assign common permission sets
                    <Button size="small" sx={{ ml: 1 }}>
                      Browse Templates
                    </Button>
                  </Typography>
                </Stack>
              </Paper>
            </Paper>
          </Stack>
        </Grid>

        <Grid item xs={12} md={4}>
          <Stack spacing={3}>
            <Paper variant="outlined" sx={{ p: 3, borderRadius: 3 }}>
              <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
                <Box sx={{ width: 40, height: 40, bgcolor: "success.light", borderRadius: "50%", display: "grid", placeItems: "center" }}>
                  <Eye size={18} />
                </Box>
                <Box>
                  <Typography fontWeight={700}>Preview</Typography>
                  <Typography variant="body2" color="text.secondary">
                    How the role will appear
                  </Typography>
                </Box>
              </Stack>

              <Paper variant="outlined" sx={{ p: 2, borderRadius: 2, bgcolor: "primary.light", mb: 2 }}>
                <Stack direction="row" spacing={2} alignItems="center">
                  <Box sx={{ width: 48, height: 48, bgcolor: "primary.main", color: "common.white", borderRadius: 2, display: "grid", placeItems: "center" }}>
                    <Users size={20} />
                  </Box>
                  <Box>
                    <Typography fontWeight={700}>Content Manager</Typography>
                    <Typography variant="body2" color="text.secondary">
                      Custom Role
                    </Typography>
                  </Box>
                </Stack>
                <Typography variant="body2" sx={{ mt: 1 }}>
                  Manages content creation, editing, and publishing across the platform.
                </Typography>
              </Paper>

              <Typography fontWeight={700} sx={{ mb: 1 }}>
                Selected Permissions
              </Typography>
              <Stack spacing={1}>
                {["Create Users", "Edit Users", "View Analytics", "Export Reports", "Manage Content"].map((perm) => (
                  <Stack key={perm} direction="row" spacing={1} alignItems="center">
                    <Check size={14} color="#16a34a" />
                    <Typography variant="body2">{perm}</Typography>
                  </Stack>
                ))}
              </Stack>
            </Paper>

            <Paper variant="outlined" sx={{ p: 3, borderRadius: 3 }}>
              <Typography fontWeight={700} sx={{ mb: 2 }}>
                Quick Stats
              </Typography>
              <Stack spacing={1.5}>
                <Stack direction="row" justifyContent="space-between">
                  <Typography variant="body2" color="text.secondary">
                    24
                  </Typography>
                  <Typography fontWeight={700} color="primary.main">
                    Permissions
                  </Typography>
                </Stack>
                <Stack direction="row" justifyContent="space-between">
                  <Typography variant="body2" color="text.secondary">
                    5
                  </Typography>
                  <Typography fontWeight={700} color="secondary.main">
                    Categories
                  </Typography>
                </Stack>
              </Stack>
            </Paper>

            <Paper variant="outlined" sx={{ p: 3, borderRadius: 3 }}>
              <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1 }}>
                <Settings size={16} />
                <Typography fontWeight={700}>Advanced Settings</Typography>
              </Stack>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                Configure role behavior
              </Typography>
              <Stack spacing={2}>
                <FormControlLabel
                  control={<Switch defaultChecked />}
                  label={
                    <Box>
                      <Typography fontWeight={600}>Active Role</Typography>
                      <Typography variant="body2" color="text.secondary">
                        Enable this role immediately
                      </Typography>
                    </Box>
                  }
                />
                <FormControlLabel
                  control={<Switch defaultChecked />}
                  label={
                    <Box>
                      <Typography fontWeight={600}>Assignable</Typography>
                      <Typography variant="body2" color="text.secondary">
                        Allow assigning to users
                      </Typography>
                    </Box>
                  }
                />
                <FormControlLabel
                  control={<Switch />}
                  label={
                    <Box>
                      <Typography fontWeight={600}>Protected</Typography>
                      <Typography variant="body2" color="text.secondary">
                        Prevent accidental deletion
                      </Typography>
                    </Box>
                  }
                />
              </Stack>
            </Paper>
          </Stack>
        </Grid>
      </Grid>
    </Box>
  );
}
