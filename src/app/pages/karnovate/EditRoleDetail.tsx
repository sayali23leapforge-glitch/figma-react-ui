import { Link } from "react-router";
import { Box, Button, Chip, Divider, Grid, Paper, Stack, Typography, Avatar, TextField } from "@mui/material";
import { AlertTriangle, Trash2 } from "lucide-react";

export function EditRoleDetail() {
  return (
    <Box sx={{ p: 4 }}>
      <Stack direction={{ xs: "column", md: "row" }} spacing={2} justifyContent="space-between" sx={{ mb: 3 }}>
        <Box>
          <Typography variant="h5" fontWeight={700}>
            Edit Role
          </Typography>
          <Stack direction="row" spacing={1} sx={{ mt: 0.5 }} alignItems="center">
            <Typography component={Link} to="/karnovate" style={{ textDecoration: "none", color: "#1976d2" }}>
              Home
            </Typography>
            <Typography color="text.secondary">/</Typography>
            <Typography component={Link} to="/karnovate" style={{ textDecoration: "none", color: "#1976d2" }}>
              IAM
            </Typography>
            <Typography color="text.secondary">/</Typography>
            <Typography component={Link} to="/karnovate/roles" style={{ textDecoration: "none", color: "#1976d2" }}>
              Roles
            </Typography>
            <Typography color="text.secondary">/</Typography>
            <Typography color="text.primary">Edit Role</Typography>
          </Stack>
        </Box>
        <Stack direction="row" spacing={1.5}>
          <Button variant="text">View History</Button>
          <Button component={Link} to="/karnovate/roles" variant="outlined">
            ← Back to Roles
          </Button>
        </Stack>
      </Stack>

      <Grid container spacing={3}>
        <Grid item xs={12} md={8}>
          <Paper variant="outlined" sx={{ p: 3, borderRadius: 3 }}>
            <Typography variant="h6" fontWeight={700} sx={{ mb: 1 }}>
              Role Details
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
              Editing: Senior Developer
            </Typography>

            <Stack spacing={3}>
              <TextField
                label="Role Name"
                required
                defaultValue="Senior Developer"
                fullWidth
              />
              <TextField
                label="Description"
                multiline
                rows={3}
                fullWidth
                defaultValue="Elevated permissions for code review, deployment, and team leadership responsibilities. Manages development workflows and code quality standards."
              />
              <Grid container spacing={2}>
                <Grid item xs={12} md={6}>
                  <TextField label="Department" defaultValue="Engineering" fullWidth />
                </Grid>
                <Grid item xs={12} md={6}>
                  <TextField label="Status" defaultValue="Active" fullWidth />
                </Grid>
              </Grid>

              <Divider />
              <Stack direction="row" justifyContent="space-between" alignItems="center">
                <Typography fontWeight={700}>Permissions</Typography>
                <Button variant="contained" size="small">
                  Modify Permissions
                </Button>
              </Stack>

              {[
                {
                  title: "User Management",
                  count: "3 of 4 permissions",
                  items: [
                    { label: "View Users", active: true },
                    { label: "Create Users", active: true },
                    { label: "Edit Users", active: true },
                    { label: "Delete Users", active: false },
                  ],
                },
                {
                  title: "Repository Access",
                  count: "4 of 4 permissions",
                  items: [
                    { label: "Read Repository", active: true },
                    { label: "Write Repository", active: true },
                    { label: "Code Review", active: true },
                    { label: "Merge to Main", active: true, tag: "Elevated" },
                  ],
                },
                {
                  title: "Deployment",
                  count: "2 of 4 permissions",
                  items: [
                    { label: "View Deployments", active: true },
                    { label: "Deploy to Staging", active: false },
                    { label: "Deploy to Production", active: false },
                    { label: "Rollback", active: true },
                  ],
                },
              ].map((section) => (
                <Box key={section.title}>
                  <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                    <Typography fontWeight={600}>{section.title}</Typography>
                    <Typography variant="body2" color="text.secondary">
                      {section.count}
                    </Typography>
                  </Stack>
                  <Grid container spacing={1}>
                    {section.items.map((item) => (
                      <Grid item xs={12} md={6} key={item.label}>
                        <Stack direction="row" spacing={1} alignItems="center">
                          <Typography color={item.active ? "success.main" : "text.disabled"}>{item.active ? "✓" : "○"}</Typography>
                          <Typography variant="body2" color={item.active ? "text.primary" : "text.disabled"}>
                            {item.label}
                          </Typography>
                          {item.tag && <Chip label={item.tag} size="small" color="warning" />}
                        </Stack>
                      </Grid>
                    ))}
                  </Grid>
                </Box>
              ))}

              <Divider />
              <Button variant="contained" color="error" startIcon={<Trash2 size={16} />}>
                Delete Role
              </Button>
            </Stack>
          </Paper>
        </Grid>

        <Grid item xs={12} md={4}>
          <Stack spacing={3}>
            <Paper variant="outlined" sx={{ p: 3, borderRadius: 3 }}>
              <Typography fontWeight={700} sx={{ mb: 2 }}>
                Current Status
              </Typography>
              <Stack spacing={1.5}>
                {[
                  { label: "Assigned Users", value: "24", color: "primary.main" },
                  { label: "Total Permissions", value: "18", color: "secondary.main" },
                  { label: "Created", value: "Jan 15, 2024" },
                  { label: "Last Modified", value: "Mar 8, 2024" },
                ].map((row) => (
                  <Stack key={row.label} direction="row" justifyContent="space-between">
                    <Typography variant="body2" color="text.secondary">
                      {row.label}
                    </Typography>
                    <Typography variant="body2" fontWeight={700} color={row.color || "text.primary"}>
                      {row.value}
                    </Typography>
                  </Stack>
                ))}
              </Stack>
            </Paper>

            <Paper variant="outlined" sx={{ p: 3, borderRadius: 3 }}>
              <Typography fontWeight={700} sx={{ mb: 2 }}>
                Assigned Users
              </Typography>
              <Stack spacing={2} sx={{ mb: 2 }}>
                {[
                  { name: "John Smith", email: "john.smith@company.com", avatar: 12 },
                  { name: "Sarah Johnson", email: "sarah.johnson@company.com", avatar: 5 },
                  { name: "Mike Chen", email: "mike.chen@company.com", avatar: 7 },
                ].map((user) => (
                  <Stack key={user.email} direction="row" spacing={1.5} alignItems="center">
                    <Avatar src={`https://i.pravatar.cc/150?img=${user.avatar}`} />
                    <Box sx={{ flex: 1 }}>
                      <Typography variant="body2" fontWeight={600}>
                        {user.name}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {user.email}
                      </Typography>
                    </Box>
                  </Stack>
                ))}
              </Stack>
              <Button component={Link} to="/karnovate/users" size="small">
                View All 24 Users →
              </Button>
            </Paper>

            <Paper variant="outlined" sx={{ p: 2.5, borderRadius: 3, bgcolor: "warning.light" }}>
              <Stack direction="row" spacing={1.5} alignItems="flex-start">
                <AlertTriangle size={18} />
                <Box>
                  <Typography fontWeight={700}>Warning</Typography>
                  <Typography variant="body2" color="text.secondary">
                    Modifying this role will affect 24 users. Changes will be logged in the audit trail.
                  </Typography>
                </Box>
              </Stack>
            </Paper>
          </Stack>
        </Grid>
      </Grid>

      <Stack direction="row" spacing={2} justifyContent="flex-end" sx={{ mt: 3 }}>
        <Button variant="outlined">Cancel</Button>
        <Button variant="contained">Save Changes</Button>
      </Stack>
    </Box>
  );
}
