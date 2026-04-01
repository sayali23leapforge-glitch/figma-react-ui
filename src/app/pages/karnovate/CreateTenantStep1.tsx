import { Box, Button, Grid, Paper, Stack, Step, StepLabel, Stepper, TextField, Typography, Select, MenuItem } from "@mui/material";
import { Link } from "react-router";
import { Info, Lightbulb } from "lucide-react";

export function CreateTenantStep1() {
  return (
    <Box sx={{ p: 4 }}>
      <Stack direction={{ xs: "column", md: "row" }} spacing={2} justifyContent="space-between" sx={{ mb: 3 }}>
        <Box>
          <Typography variant="h5" fontWeight={700}>
            Create New Tenant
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
        <Button variant="text">✖ Cancel</Button>
      </Stack>

      <Paper variant="outlined" sx={{ p: 3, borderRadius: 3, mb: 3 }}>
        <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
          <Typography fontWeight={700}>Setup Progress</Typography>
          <Typography variant="body2" color="text.secondary">
            Step 1 of 4
          </Typography>
        </Stack>
        <Stepper activeStep={0} alternativeLabel>
          {["Organization Details", "Domain Setup", "Subscription Plan", "Review & Create"].map((label) => (
            <Step key={label}>
              <StepLabel>{label}</StepLabel>
            </Step>
          ))}
        </Stepper>
      </Paper>

      <Paper variant="outlined" sx={{ p: 4, borderRadius: 3 }}>
        <Typography variant="h6" fontWeight={700} sx={{ mb: 1 }}>
          Organization Details
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
          Provide basic information about the organization that will use this tenant.
        </Typography>

        <Stack spacing={3}>
          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <Typography variant="body2" fontWeight={600} sx={{ mb: 1 }}>
                Organization Name <Typography component="span" color="error.main">*</Typography>
              </Typography>
              <TextField fullWidth placeholder="Enter organization name" />
              <Typography variant="caption" color="text.secondary" sx={{ mt: 0.5, display: "block" }}>
                This will be displayed as the tenant name
              </Typography>
            </Grid>
            <Grid item xs={12} md={6}>
              <Typography variant="body2" fontWeight={600} sx={{ mb: 1 }}>
                Display Name
              </Typography>
              <TextField fullWidth placeholder="Public display name (optional)" />
              <Typography variant="caption" color="text.secondary" sx={{ mt: 0.5, display: "block" }}>
                Shown to end users if different from org name
              </Typography>
            </Grid>
          </Grid>

          <Box>
            <Typography variant="body2" fontWeight={600} sx={{ mb: 1 }}>
              Description
            </Typography>
            <TextField fullWidth multiline rows={3} placeholder="Brief description of the organization" />
          </Box>

          <Grid container spacing={3}>
            <Grid item xs={12} md={4}>
              <Typography variant="body2" fontWeight={600} sx={{ mb: 1 }}>
                Industry
              </Typography>
              <Select fullWidth defaultValue="Select industry">
                {["Select industry", "Technology", "Healthcare", "Finance", "Education", "Manufacturing"].map((item) => (
                  <MenuItem key={item} value={item}>
                    {item}
                  </MenuItem>
                ))}
              </Select>
            </Grid>
            <Grid item xs={12} md={4}>
              <Typography variant="body2" fontWeight={600} sx={{ mb: 1 }}>
                Organization Size
              </Typography>
              <Select fullWidth defaultValue="Select size">
                {["Select size", "1-10 employees", "11-50 employees", "51-200 employees", "201-500 employees", "500+ employees"].map((item) => (
                  <MenuItem key={item} value={item}>
                    {item}
                  </MenuItem>
                ))}
              </Select>
            </Grid>
            <Grid item xs={12} md={4}>
              <Typography variant="body2" fontWeight={600} sx={{ mb: 1 }}>
                Country/Region
              </Typography>
              <Select fullWidth defaultValue="Select country">
                {["Select country", "United States", "United Kingdom", "Canada", "Australia"].map((item) => (
                  <MenuItem key={item} value={item}>
                    {item}
                  </MenuItem>
                ))}
              </Select>
            </Grid>
          </Grid>

          <Box sx={{ pt: 2, borderTop: "1px solid", borderColor: "grey.200" }}>
            <Typography fontWeight={700} sx={{ mb: 2 }}>
              Primary Administrator
            </Typography>
            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <Typography variant="body2" fontWeight={600} sx={{ mb: 1 }}>
                  Full Name <Typography component="span" color="error.main">*</Typography>
                </Typography>
                <TextField fullWidth placeholder="Enter administrator's full name" />
              </Grid>
              <Grid item xs={12} md={6}>
                <Typography variant="body2" fontWeight={600} sx={{ mb: 1 }}>
                  Email Address <Typography component="span" color="error.main">*</Typography>
                </Typography>
                <TextField fullWidth placeholder="admin@organization.com" />
              </Grid>
              <Grid item xs={12} md={6}>
                <Typography variant="body2" fontWeight={600} sx={{ mb: 1 }}>
                  Job Title
                </Typography>
                <TextField fullWidth placeholder="e.g., IT Administrator, CTO" />
              </Grid>
              <Grid item xs={12} md={6}>
                <Typography variant="body2" fontWeight={600} sx={{ mb: 1 }}>
                  Phone Number
                </Typography>
                <TextField fullWidth placeholder="+1 (555) 123-4567" />
              </Grid>
            </Grid>
          </Box>

          <Paper variant="outlined" sx={{ p: 2, borderRadius: 2, bgcolor: "grey.50" }}>
            <Stack direction="row" spacing={2} alignItems="center">
              <Info size={16} />
              <Typography variant="body2">All fields marked with * are required</Typography>
            </Stack>
          </Paper>

          <Stack direction="row" justifyContent="space-between" sx={{ pt: 2 }}>
            <Button variant="outlined">Save as Draft</Button>
            <Button component={Link} to="/karnovate/create-tenant-step2" variant="contained">
              Continue →
            </Button>
          </Stack>
        </Stack>
      </Paper>

      <Paper variant="outlined" sx={{ mt: 3, p: 2.5, borderRadius: 3, bgcolor: "info.light" }}>
        <Stack direction="row" spacing={2} alignItems="flex-start">
          <Box sx={{ width: 28, height: 28, bgcolor: "primary.main", borderRadius: "50%", display: "grid", placeItems: "center", color: "common.white" }}>
            <Lightbulb size={14} />
          </Box>
          <Box>
            <Typography fontWeight={700} color="primary.dark" sx={{ mb: 1 }}>
              Setup Tips
            </Typography>
            <Stack spacing={0.5}>
              {[
                "Choose a clear, recognizable organization name as it will be visible to all users",
                "The primary administrator will receive setup instructions and have full tenant access",
                "Industry and size information helps optimize default configurations",
                "You can modify most of these settings after tenant creation",
              ].map((tip) => (
                <Typography key={tip} variant="body2" color="text.secondary">
                  • {tip}
                </Typography>
              ))}
            </Stack>
          </Box>
        </Stack>
      </Paper>
    </Box>
  );
}
