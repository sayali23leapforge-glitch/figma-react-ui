import { Plus, Building, Users, Shield } from "lucide-react";
import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Grid,
  Stack,
  Typography,
} from "@mui/material";
import { Link as RouterLink } from "react-router";

export function Tenants() {
  const tenants = [
    {
      name: "Acme Corporation",
      status: "Active",
      users: 1250,
      plan: "Enterprise",
      badge: "success",
    },
    {
      name: "TechStart Inc",
      status: "Active",
      users: 450,
      plan: "Business",
      badge: "success",
    },
    {
      name: "GlobalCo Ltd",
      status: "Trial",
      users: 85,
      plan: "Trial",
      badge: "warning",
    },
  ];

  return (
    <Box sx={{ p: 3 }}>
      <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 3 }}>
        <Box>
          <Typography variant="h4" fontWeight={700}>
            Tenants
          </Typography>
          <Stack direction="row" spacing={1} color="text.secondary" sx={{ mt: 1 }}>
            <Typography variant="body2">Home</Typography>
            <Typography variant="body2">/</Typography>
            <Typography variant="body2">IAM</Typography>
            <Typography variant="body2">/</Typography>
            <Typography variant="body2" color="text.primary">
              Tenants
            </Typography>
          </Stack>
        </Box>
        <Button
          component={RouterLink}
          to="/karnovate/create-tenant-simple"
          variant="contained"
          color="warning"
          startIcon={<Plus size={16} />}
        >
          Add Tenant
        </Button>
      </Stack>

      <Grid container spacing={2} sx={{ mb: 3 }}>
        {[
          { label: "Active Tenants", value: "24", icon: Building, chip: "Total", color: "info.main" },
          { label: "Total Users", value: "3,247", icon: Users, chip: "+12%", color: "success.main" },
          { label: "Security Score", value: "98%", icon: Shield, chip: "Active", color: "secondary.main" },
          { label: "Avg Uptime", value: "99.95%", icon: Shield, chip: "SLA", color: "warning.main" },
        ].map((stat) => (
          <Grid item xs={12} md={6} lg={3} key={stat.label}>
            <Card variant="outlined" sx={{ borderRadius: 3 }}>
              <CardContent>
                <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 1 }}>
                  <Box
                    sx={{
                      width: 48,
                      height: 48,
                      borderRadius: 2,
                      bgcolor: stat.color,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <stat.icon size={20} color="#fff" />
                  </Box>
                  <Chip label={stat.chip} size="small" />
                </Stack>
                <Typography variant="h5" fontWeight={700}>
                  {stat.value}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {stat.label}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Grid container spacing={2}>
        {tenants.map((tenant) => (
          <Grid item xs={12} md={6} lg={4} key={tenant.name}>
            <Card variant="outlined" sx={{ borderRadius: 3 }}>
              <CardContent>
                <Stack spacing={1}>
                  <Typography fontWeight={700}>{tenant.name}</Typography>
                  <Typography variant="body2" color="text.secondary">
                    {tenant.plan} · {tenant.users} users
                  </Typography>
                  <Chip label={tenant.status} color={tenant.badge as any} size="small" />
                </Stack>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
