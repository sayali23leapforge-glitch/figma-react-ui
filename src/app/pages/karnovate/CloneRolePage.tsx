import { Box, Button, Grid, IconButton, Paper, Stack, TextField, Typography, Chip } from "@mui/material";
import { Briefcase, Monitor, User, Search, Filter, MoreHorizontal, Eye } from "lucide-react";

const roles = [
  { icon: Briefcase, name: "Senior Developer", subtitle: "Development Team Lead", users: 24, permissions: 18, status: "Active", color: "primary.light" },
  { icon: User, name: "Project Manager", subtitle: "Project Oversight", users: 12, permissions: 14, status: "Active", color: "secondary.light" },
  { icon: Monitor, name: "QA Engineer", subtitle: "Quality Assurance", users: 8, permissions: 10, status: "Active", color: "success.light" },
];

export function CloneRolePage() {
  return (
    <Box sx={{ p: 4 }}>
      <Stack direction={{ xs: "column", md: "row" }} spacing={2} justifyContent="space-between" sx={{ mb: 3 }}>
        <Box>
          <Typography variant="h5" fontWeight={700}>
            Role Management
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
            Home / IAM / Roles / Clone Role
          </Typography>
        </Box>
        <Button variant="contained" color="warning">
          + New Role
        </Button>
      </Stack>

      <Paper variant="outlined" sx={{ borderRadius: 3 }}>
        <Stack direction={{ xs: "column", md: "row" }} spacing={2} justifyContent="space-between" sx={{ p: 3, borderBottom: "1px solid", borderColor: "grey.200" }}>
          <Box>
            <Typography fontWeight={700}>All Roles</Typography>
            <Typography variant="body2" color="text.secondary">
              Manage system roles and permissions
            </Typography>
          </Box>
          <Stack direction="row" spacing={1.5}>
            <TextField
              placeholder="Search roles..."
              size="small"
              InputProps={{
                startAdornment: (
                  <Box sx={{ mr: 1 }}>
                    <Search size={16} />
                  </Box>
                ),
              }}
            />
            <Button variant="outlined" startIcon={<Filter size={16} />}>
              Filter
            </Button>
          </Stack>
        </Stack>

        <Box sx={{ p: 3 }}>
          <Grid container spacing={3}>
            {roles.map((role) => {
              const Icon = role.icon;
              return (
                <Grid item xs={12} md={4} key={role.name}>
                  <Paper variant="outlined" sx={{ p: 3, borderRadius: 2 }}>
                    <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
                      <Box
                        sx={{
                          width: 48,
                          height: 48,
                          borderRadius: 2,
                          bgcolor: role.color,
                          display: "grid",
                          placeItems: "center",
                        }}
                      >
                        <Icon size={20} />
                      </Box>
                      <IconButton size="small">
                        <MoreHorizontal size={16} />
                      </IconButton>
                    </Stack>

                    <Typography fontWeight={700}>{role.name}</Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                      {role.subtitle}
                    </Typography>

                    <Stack spacing={1.2} sx={{ mb: 2 }}>
                      {[
                        { label: "Users", value: role.users },
                        { label: "Permissions", value: role.permissions },
                      ].map((row) => (
                        <Stack key={row.label} direction="row" justifyContent="space-between">
                          <Typography variant="body2" color="text.secondary">
                            {row.label}
                          </Typography>
                          <Typography variant="body2" fontWeight={700}>
                            {row.value}
                          </Typography>
                        </Stack>
                      ))}
                      <Stack direction="row" justifyContent="space-between" alignItems="center">
                        <Typography variant="body2" color="text.secondary">
                          Status
                        </Typography>
                        <Chip label={role.status} size="small" color="success" />
                      </Stack>
                    </Stack>

                    <Stack direction="row" spacing={1}>
                      <Button variant="contained" fullWidth size="small">
                        Edit Role
                      </Button>
                      <IconButton size="small" sx={{ border: "1px solid", borderColor: "grey.300" }}>
                        <Eye size={16} />
                      </IconButton>
                    </Stack>
                  </Paper>
                </Grid>
              );
            })}
          </Grid>
        </Box>
      </Paper>
    </Box>
  );
}
