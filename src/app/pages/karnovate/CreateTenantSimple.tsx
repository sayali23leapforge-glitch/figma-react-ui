import { Box, Button, Checkbox, Grid, Paper, Select, MenuItem, Stack, TextField, Typography } from "@mui/material";
import { Link } from "react-router";

export function CreateTenantSimple() {
  return (
    <Box sx={{ p: 4 }}>
      <Stack direction={{ xs: "column", md: "row" }} spacing={2} justifyContent="space-between" sx={{ mb: 3 }}>
        <Box>
          <Typography variant="h5" fontWeight={700}>
            Create Tenant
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
            <Typography component={Link} to="/karnovate/tenants" style={{ textDecoration: "none", color: "#1976d2" }}>
              Tenants
            </Typography>
            <Typography color="text.secondary">/</Typography>
            <Typography color="text.primary">Create</Typography>
          </Stack>
        </Box>
        <Button component={Link} to="/karnovate/tenants" variant="text">
          ← Back
        </Button>
      </Stack>

      <Box sx={{ maxWidth: 1000, mx: "auto" }}>
        <Paper variant="outlined" sx={{ p: 4, borderRadius: 3 }}>
          <Typography variant="h6" fontWeight={700} sx={{ mb: 1 }}>
            Create New Tenant
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
            Set up a new tenant with basic information and configuration settings.
          </Typography>

          <Grid container spacing={3}>
            <Grid item xs={12}>
              <Typography fontWeight={700}>Basic Information</Typography>
            </Grid>
            <Grid item xs={12} md={6}>
              <Typography variant="body2" fontWeight={600} sx={{ mb: 1 }}>
                Tenant Name <Typography component="span" color="error.main">*</Typography>
              </Typography>
              <TextField fullWidth placeholder="Enter tenant name" />
            </Grid>
            <Grid item xs={12} md={6}>
              <Typography variant="body2" fontWeight={600} sx={{ mb: 1 }}>
                Subscription Plan <Typography component="span" color="error.main">*</Typography>
              </Typography>
              <Select fullWidth defaultValue="Select a plan">
                {[
                  "Select a plan",
                  "Free - $0/month",
                  "Starter - $99/month",
                  "Professional - $299/month",
                  "Enterprise - Custom",
                ].map((plan) => (
                  <MenuItem key={plan} value={plan}>
                    {plan}
                  </MenuItem>
                ))}
              </Select>
            </Grid>
            <Grid item xs={12} md={6}>
              <Typography variant="body2" fontWeight={600} sx={{ mb: 1 }}>
                Subdomain <Typography component="span" color="error.main">*</Typography>
              </Typography>
              <Stack direction="row" spacing={1} alignItems="center">
                <TextField fullWidth placeholder="subdomain" />
                <Typography color="text.secondary">.karnovate.com</Typography>
              </Stack>
            </Grid>
            <Grid item xs={12} md={6}>
              <Typography variant="body2" fontWeight={600} sx={{ mb: 1 }}>
                User Limit
              </Typography>
              <TextField fullWidth type="number" placeholder="100" />
            </Grid>
            <Grid item xs={12} md={6}>
              <Typography variant="body2" fontWeight={600} sx={{ mb: 1 }}>
                Contact Email <Typography component="span" color="error.main">*</Typography>
              </Typography>
              <TextField fullWidth type="email" placeholder="admin@company.com" />
            </Grid>
            <Grid item xs={12} md={6}>
              <Typography variant="body2" fontWeight={600} sx={{ mb: 1 }}>
                Time Zone
              </Typography>
              <Select fullWidth defaultValue="UTC (Coordinated Universal Time)">
                {[
                  "UTC (Coordinated Universal Time)",
                  "EST (Eastern Standard Time)",
                  "PST (Pacific Standard Time)",
                  "GMT (Greenwich Mean Time)",
                ].map((tz) => (
                  <MenuItem key={tz} value={tz}>
                    {tz}
                  </MenuItem>
                ))}
              </Select>
            </Grid>
            <Grid item xs={12}>
              <Typography variant="body2" fontWeight={600} sx={{ mb: 1 }}>
                Description
              </Typography>
              <TextField fullWidth multiline rows={3} placeholder="Brief description of the tenant" />
            </Grid>

            <Grid item xs={12} sx={{ pt: 2 }}>
              <Typography fontWeight={700}>Configuration</Typography>
            </Grid>
            <Grid item xs={12}>
              <Typography variant="body2" fontWeight={600} sx={{ mb: 1 }}>
                Features
              </Typography>
              <Stack spacing={1}>
                {[
                  "Multi-factor Authentication",
                  "Single Sign-On (SSO)",
                  "Advanced Analytics",
                  "Custom Branding",
                ].map((feature, index) => (
                  <Stack key={feature} direction="row" spacing={1} alignItems="center">
                    <Checkbox defaultChecked={index < 2} />
                    <Typography variant="body2">{feature}</Typography>
                  </Stack>
                ))}
              </Stack>
            </Grid>

            <Grid item xs={12} sx={{ pt: 2 }}>
              <Typography fontWeight={700}>Admin User Setup</Typography>
            </Grid>
            <Grid item xs={12} md={6}>
              <Typography variant="body2" fontWeight={600} sx={{ mb: 1 }}>
                Admin First Name <Typography component="span" color="error.main">*</Typography>
              </Typography>
              <TextField fullWidth placeholder="John" />
            </Grid>
            <Grid item xs={12} md={6}>
              <Typography variant="body2" fontWeight={600} sx={{ mb: 1 }}>
                Admin Last Name <Typography component="span" color="error.main">*</Typography>
              </Typography>
              <TextField fullWidth placeholder="Doe" />
            </Grid>
            <Grid item xs={12} md={6}>
              <Typography variant="body2" fontWeight={600} sx={{ mb: 1 }}>
                Admin Email <Typography component="span" color="error.main">*</Typography>
              </Typography>
              <TextField fullWidth placeholder="john.doe@company.com" />
            </Grid>
            <Grid item xs={12} md={6}>
              <Typography variant="body2" fontWeight={600} sx={{ mb: 1 }}>
                Admin Phone
              </Typography>
              <TextField fullWidth placeholder="+1 (555) 123-4567" />
            </Grid>

            <Grid item xs={12} sx={{ pt: 2 }}>
              <Typography fontWeight={700} sx={{ mb: 1 }}>
                Summary
              </Typography>
              <Paper variant="outlined" sx={{ p: 2, borderRadius: 2, bgcolor: "grey.50" }}>
                <Grid container spacing={2}>
                  {[
                    { label: "Setup Fee", value: "$0" },
                    { label: "User Limit", value: "100 users" },
                    { label: "Monthly Cost", value: "$190" },
                    { label: "Billing Cycle", value: "Monthly" },
                  ].map((row) => (
                    <Grid item xs={12} md={3} key={row.label}>
                      <Typography variant="body2" color="text.secondary">
                        {row.label}
                      </Typography>
                      <Typography variant="h6" fontWeight={700}>
                        {row.value}
                      </Typography>
                    </Grid>
                  ))}
                </Grid>
              </Paper>
            </Grid>
          </Grid>

          <Stack direction="row" spacing={2} justifyContent="flex-end" sx={{ mt: 3 }}>
            <Button variant="outlined">Save as Draft</Button>
            <Button component={Link} to="/karnovate/create-tenant-filled" variant="contained">
              + Create Tenant
            </Button>
          </Stack>
        </Paper>
      </Box>
    </Box>
  );
}
