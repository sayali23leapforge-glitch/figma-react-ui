import { Box, Button, Checkbox, Grid, Paper, Select, MenuItem, Stack, TextField, Typography } from "@mui/material";
import { Link } from "react-router";
import { Info } from "lucide-react";

export function CreateTenantFilled() {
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
              <TextField fullWidth defaultValue="Acme Corporation" />
            </Grid>
            <Grid item xs={12} md={6}>
              <Typography variant="body2" fontWeight={600} sx={{ mb: 1 }}>
                Subscription Plan <Typography component="span" color="error.main">*</Typography>
              </Typography>
              <Select fullWidth defaultValue="professional">
                <MenuItem value="Select a plan">Select a plan</MenuItem>
                <MenuItem value="Free - $0/month">Free - $0/month</MenuItem>
                <MenuItem value="Starter - $99/month">Starter - $99/month</MenuItem>
                <MenuItem value="professional">Professional - $1,290/month</MenuItem>
                <MenuItem value="Enterprise - Custom">Enterprise - Custom</MenuItem>
              </Select>
            </Grid>
            <Grid item xs={12} md={6}>
              <Typography variant="body2" fontWeight={600} sx={{ mb: 1 }}>
                Subdomain <Typography component="span" color="error.main">*</Typography>
              </Typography>
              <Stack direction="row" spacing={1} alignItems="center">
                <TextField fullWidth defaultValue="acme-corp" />
                <Typography color="text.secondary">.karnovate.com</Typography>
              </Stack>
            </Grid>
            <Grid item xs={12} md={6}>
              <Typography variant="body2" fontWeight={600} sx={{ mb: 1 }}>
                User Limit
              </Typography>
              <TextField fullWidth type="number" defaultValue="250" />
            </Grid>
            <Grid item xs={12} md={6}>
              <Typography variant="body2" fontWeight={600} sx={{ mb: 1 }}>
                Contact Email <Typography component="span" color="error.main">*</Typography>
              </Typography>
              <TextField fullWidth type="email" defaultValue="admin@acmecorp.com" />
            </Grid>
            <Grid item xs={12} md={6}>
              <Typography variant="body2" fontWeight={600} sx={{ mb: 1 }}>
                Time Zone
              </Typography>
              <Select fullWidth defaultValue="est">
                <MenuItem value="UTC (Coordinated Universal Time)">UTC (Coordinated Universal Time)</MenuItem>
                <MenuItem value="est">EST (Eastern Standard Time)</MenuItem>
                <MenuItem value="PST (Pacific Standard Time)">PST (Pacific Standard Time)</MenuItem>
                <MenuItem value="GMT (Greenwich Mean Time)">GMT (Greenwich Mean Time)</MenuItem>
              </Select>
            </Grid>
            <Grid item xs={12}>
              <Typography variant="body2" fontWeight={600} sx={{ mb: 1 }}>
                Description
              </Typography>
              <TextField
                fullWidth
                multiline
                rows={3}
                defaultValue="Leading provider of enterprise solutions for global manufacturing and supply chain management."
              />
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
                ].map((feature) => (
                  <Stack key={feature} direction="row" spacing={1} alignItems="center">
                    <Checkbox defaultChecked />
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
              <TextField fullWidth defaultValue="Sarah" />
            </Grid>
            <Grid item xs={12} md={6}>
              <Typography variant="body2" fontWeight={600} sx={{ mb: 1 }}>
                Admin Last Name <Typography component="span" color="error.main">*</Typography>
              </Typography>
              <TextField fullWidth defaultValue="Johnson" />
            </Grid>
            <Grid item xs={12} md={6}>
              <Typography variant="body2" fontWeight={600} sx={{ mb: 1 }}>
                Admin Email <Typography component="span" color="error.main">*</Typography>
              </Typography>
              <TextField fullWidth defaultValue="sarah.johnson@acmecorp.com" />
            </Grid>
            <Grid item xs={12} md={6}>
              <Typography variant="body2" fontWeight={600} sx={{ mb: 1 }}>
                Admin Phone
              </Typography>
              <TextField fullWidth defaultValue="+1 (555) 987-6543" />
            </Grid>

            <Grid item xs={12} sx={{ pt: 2 }}>
              <Paper variant="outlined" sx={{ p: 3, borderRadius: 3, bgcolor: "info.light" }}>
                <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
                  <Box sx={{ width: 28, height: 28, bgcolor: "primary.main", borderRadius: "50%", display: "grid", placeItems: "center", color: "common.white" }}>
                    <Info size={14} />
                  </Box>
                  <Typography fontWeight={700}>Summary</Typography>
                </Stack>
                <Grid container spacing={2} sx={{ mb: 2 }}>
                  {[
                    { label: "Setup Fee", value: "$0" },
                    { label: "User Limit", value: "250 users" },
                    { label: "Monthly Cost", value: "$1,290" },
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
                <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ pt: 2, borderTop: "1px solid", borderColor: "info.main" }}>
                  <Typography fontWeight={700}>Total First Month:</Typography>
                  <Typography variant="h4" fontWeight={700} color="primary.main">
                    $1,290
                  </Typography>
                </Stack>
              </Paper>
            </Grid>
          </Grid>

          <Stack direction="row" spacing={2} justifyContent="flex-end" sx={{ mt: 3 }}>
            <Button variant="outlined">Save as Draft</Button>
            <Button variant="contained">+ Create Tenant</Button>
          </Stack>
        </Paper>
      </Box>
    </Box>
  );
}
