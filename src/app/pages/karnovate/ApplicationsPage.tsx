import {
  Box,
  Button,
  Chip,
  Grid,
  MenuItem,
  Paper,
  Select,
  Stack,
  TextField,
  Typography,
  IconButton,
} from "@mui/material";
import { Link } from "react-router";
import { Smartphone, CheckCircle2, Wrench, Users, MoreHorizontal } from "lucide-react";

const applications = [
  {
    name: "E-Commerce Dashboard",
    desc: "Customer-facing shopping platform",
    status: "Active",
    users: 1234,
    environment: "Production",
    lastDeployed: "2 hours ago",
    color: "primary.light",
  },
  {
    name: "Internal Admin Portal",
    desc: "Employee management system",
    status: "Active",
    users: 247,
    environment: "Production",
    lastDeployed: "1 day ago",
    color: "secondary.light",
  },
  {
    name: "Analytics Platform",
    desc: "Business intelligence dashboard",
    status: "Development",
    users: 12,
    environment: "Staging",
    lastDeployed: "3 days ago",
    color: "success.light",
  },
  {
    name: "Mobile App API",
    desc: "REST API for mobile applications",
    status: "Active",
    users: 5678,
    environment: "Production",
    lastDeployed: "5 hours ago",
    color: "warning.light",
  },
];

const stats = [
  { label: "Total Applications", value: "24", icon: Smartphone, color: "primary.light" },
  { label: "Active Apps", value: "18", icon: CheckCircle2, color: "success.light" },
  { label: "In Development", value: "6", icon: Wrench, color: "warning.light" },
  { label: "Total Users", value: "7.2K", icon: Users, color: "secondary.light" },
];

export function ApplicationsPage() {
  return (
    <Box sx={{ p: 4 }}>
      <Stack direction={{ xs: "column", md: "row" }} spacing={2} justifyContent="space-between" sx={{ mb: 3 }}>
        <Box>
          <Typography variant="h5" fontWeight={700}>
            Products & Applications
          </Typography>
          <Stack direction="row" spacing={1} sx={{ mt: 1 }} alignItems="center">
            <Typography component={Link} to="/karnovate" style={{ color: "#1976d2", textDecoration: "none" }}>
              Home
            </Typography>
            <Typography color="text.secondary">/</Typography>
            <Typography color="text.primary">Applications</Typography>
          </Stack>
        </Box>
        <Button variant="contained" color="warning" component={Link} to="/karnovate/enable-product">
          + Add Product
        </Button>
      </Stack>

      <Grid container spacing={3} sx={{ mb: 3 }}>
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Grid item xs={12} md={3} key={stat.label}>
              <Paper variant="outlined" sx={{ p: 3, borderRadius: 3 }}>
                <Box
                  sx={{
                    width: 48,
                    height: 48,
                    bgcolor: stat.color,
                    borderRadius: 2,
                    display: "grid",
                    placeItems: "center",
                    mb: 1.5,
                  }}
                >
                  <Icon size={20} />
                </Box>
                <Typography variant="h4" fontWeight={700}>
                  {stat.value}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {stat.label}
                </Typography>
              </Paper>
            </Grid>
          );
        })}
      </Grid>

      <Paper variant="outlined" sx={{ borderRadius: 3 }}>
        <Stack direction={{ xs: "column", md: "row" }} spacing={2} justifyContent="space-between" sx={{ p: 3, borderBottom: "1px solid", borderColor: "grey.200" }}>
          <Box>
            <Typography fontWeight={700}>Applications</Typography>
            <Typography variant="body2" color="text.secondary">
              Manage your OAuth2/OIDC applications
            </Typography>
          </Box>
          <Stack direction={{ xs: "column", md: "row" }} spacing={1.5}>
            <TextField placeholder="Search applications..." size="small" />
            <Select size="small" defaultValue="All Status">
              <MenuItem value="All Status">All Status</MenuItem>
              <MenuItem value="Active">Active</MenuItem>
              <MenuItem value="Development">Development</MenuItem>
            </Select>
          </Stack>
        </Stack>

        <Grid container spacing={3} sx={{ p: 3 }}>
          {applications.map((app, i) => (
            <Grid item xs={12} md={6} key={app.name}>
              <Paper variant="outlined" sx={{ p: 3, borderRadius: 2 }}>
                <Stack direction="row" justifyContent="space-between" sx={{ mb: 2 }}>
                  <Box
                    sx={{
                      width: 48,
                      height: 48,
                      bgcolor: app.color,
                      borderRadius: 2,
                      display: "grid",
                      placeItems: "center",
                    }}
                  >
                    <Smartphone size={20} />
                  </Box>
                  <Chip
                    label={app.status}
                    size="small"
                    color={app.status === "Active" ? "success" : "warning"}
                  />
                </Stack>

                <Typography fontWeight={700} sx={{ mb: 0.5 }}>
                  {app.name}
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                  {app.desc}
                </Typography>

                <Stack spacing={1} sx={{ mb: 2 }}>
                  {[
                    { label: "Users", value: app.users.toLocaleString() },
                    { label: "Environment", value: app.environment },
                    { label: "Last Deployed", value: app.lastDeployed },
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
                </Stack>

                <Stack direction="row" spacing={1}>
                  <Button
                    component={Link}
                    to={`/karnovate/applications/${i + 1}`}
                    variant="contained"
                    fullWidth
                    size="small"
                  >
                    Manage
                  </Button>
                  <IconButton size="small" sx={{ border: "1px solid", borderColor: "grey.300" }}>
                    <MoreHorizontal size={16} />
                  </IconButton>
                </Stack>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Paper>
    </Box>
  );
}
