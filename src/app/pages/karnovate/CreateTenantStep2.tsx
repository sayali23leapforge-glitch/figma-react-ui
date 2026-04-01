import { Box, Button, Paper, Stack, Step, StepLabel, Stepper, TextField, Typography, RadioGroup, FormControlLabel, Radio } from "@mui/material";
import { Link } from "react-router";
import { Info, Lightbulb, Upload } from "lucide-react";

export function CreateTenantStep2() {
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
            Step 2 of 4
          </Typography>
        </Stack>
        <Stepper activeStep={1} alternativeLabel>
          {["Organization Details", "Domain Setup", "Subscription Plan", "Review & Create"].map((label) => (
            <Step key={label}>
              <StepLabel>{label}</StepLabel>
            </Step>
          ))}
        </Stepper>
      </Paper>

      <Paper variant="outlined" sx={{ p: 4, borderRadius: 3 }}>
        <Typography variant="h6" fontWeight={700} sx={{ mb: 1 }}>
          Domain Setup
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
          Configure custom domain and branding for this tenant.
        </Typography>

        <Stack spacing={3}>
          <Box>
            <Typography variant="body2" fontWeight={600} sx={{ mb: 1 }}>
              Subdomain <Typography component="span" color="error.main">*</Typography>
            </Typography>
            <Stack direction="row" spacing={1} alignItems="center">
              <TextField fullWidth placeholder="your-company" />
              <Typography color="text.secondary">.karnovate.com</Typography>
              <Button variant="contained">Check Availability</Button>
            </Stack>
            <Typography variant="caption" color="text.secondary" sx={{ mt: 0.5, display: "block" }}>
              This will be the tenant's access URL (e.g., https://your-company.karnovate.com)
            </Typography>
            <Typography variant="body2" color="success.main" sx={{ mt: 1 }}>
              ✓ Domain is available!
            </Typography>
          </Box>

          <Box>
            <Typography variant="body2" fontWeight={600} sx={{ mb: 1 }}>
              Custom Domain (Optional)
            </Typography>
            <TextField fullWidth placeholder="tenant.yourcompany.com" />
            <Typography variant="caption" color="text.secondary" sx={{ mt: 0.5, display: "block" }}>
              You can configure a custom domain for this tenant. DNS configuration required.
            </Typography>
          </Box>

          <Box sx={{ pt: 2, borderTop: "1px solid", borderColor: "grey.200" }}>
            <Typography fontWeight={700} sx={{ mb: 2 }}>
              SSL/TLS Configuration
            </Typography>
            <RadioGroup defaultValue="auto">
              <Paper variant="outlined" sx={{ p: 2, borderRadius: 2, bgcolor: "primary.light", mb: 1 }}>
                <FormControlLabel
                  value="auto"
                  control={<Radio />}
                  label={
                    <Box>
                      <Typography fontWeight={600}>Automatic SSL (Recommended)</Typography>
                      <Typography variant="body2" color="text.secondary">
                        Karnovate will automatically provision and renew SSL certificates
                      </Typography>
                    </Box>
                  }
                />
              </Paper>
              <Paper variant="outlined" sx={{ p: 2, borderRadius: 2 }}>
                <FormControlLabel
                  value="custom"
                  control={<Radio />}
                  label={
                    <Box>
                      <Typography fontWeight={600}>Custom SSL Certificate</Typography>
                      <Typography variant="body2" color="text.secondary">
                        Upload your own SSL certificate and private key
                      </Typography>
                    </Box>
                  }
                />
              </Paper>
            </RadioGroup>
          </Box>

          <Box sx={{ pt: 2, borderTop: "1px solid", borderColor: "grey.200" }}>
            <Typography fontWeight={700} sx={{ mb: 2 }}>
              Tenant Logo & Branding
            </Typography>
            <Stack direction={{ xs: "column", md: "row" }} spacing={3}>
              <Box sx={{ textAlign: "center" }}>
                <Paper variant="outlined" sx={{ width: 140, height: 140, display: "grid", placeItems: "center", mb: 1 }}>
                  🏢
                </Paper>
                <Button variant="contained" size="small">
                  Upload Logo
                </Button>
                <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: "block" }}>
                  PNG, SVG. Max 2MB
                </Typography>
              </Box>
              <Stack spacing={2} flex={1}>
                <Box>
                  <Typography variant="body2" fontWeight={600} sx={{ mb: 1 }}>
                    Brand Color
                  </Typography>
                  <Stack direction="row" spacing={2} alignItems="center">
                    <input type="color" defaultValue="#3B82F6" />
                    <TextField fullWidth defaultValue="#3B82F6" />
                  </Stack>
                </Box>
                <Box>
                  <Typography variant="body2" fontWeight={600} sx={{ mb: 1 }}>
                    Favicon
                  </Typography>
                  <Button variant="outlined" startIcon={<Upload size={16} />}>
                    Upload Favicon
                  </Button>
                  <Typography variant="caption" color="text.secondary" sx={{ mt: 0.5, display: "block" }}>
                    16x16 or 32x32 pixels. ICO or PNG
                  </Typography>
                </Box>
              </Stack>
            </Stack>
          </Box>

          <Paper variant="outlined" sx={{ p: 2, borderRadius: 2, bgcolor: "grey.50" }}>
            <Stack direction="row" spacing={2} alignItems="center">
              <Info size={16} />
              <Box>
                <Typography fontWeight={600}>Branding Configuration</Typography>
                <Typography variant="body2" color="text.secondary">
                  Logo and brand colors can be updated later in tenant settings
                </Typography>
              </Box>
            </Stack>
          </Paper>

          <Stack direction="row" justifyContent="space-between">
            <Button component={Link} to="/karnovate/create-tenant-step1" variant="outlined">
              ← Back
            </Button>
            <Button component={Link} to="/karnovate/create-tenant-filled" variant="contained">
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
              Domain Setup Tips
            </Typography>
            <Stack spacing={0.5}>
              {[
                "Choose a short, memorable subdomain that represents your organization",
                "For custom domains, you'll need to add DNS records (provided after creation)",
                "Automatic SSL is recommended for most use cases - it's secure and maintenance-free",
                "Logo and branding will appear in login pages, emails, and the tenant portal",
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
