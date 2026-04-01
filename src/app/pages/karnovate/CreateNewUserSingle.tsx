import {
  Box,
  Button,
  Checkbox,
  FormControlLabel,
  Grid,
  Paper,
  Radio,
  RadioGroup,
  Select,
  MenuItem,
  Stack,
  Step,
  StepLabel,
  Stepper,
  TextField,
  Typography,
} from "@mui/material";
import { Link } from "react-router";
import { Mail, Phone, Shield } from "lucide-react";

export function CreateNewUserSingle() {
  return (
    <Box sx={{ p: 4 }}>
      <Stack direction={{ xs: "column", md: "row" }} spacing={2} justifyContent="space-between" sx={{ mb: 3 }}>
        <Box>
          <Typography variant="h5" fontWeight={700}>
            Create New User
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
            <Typography component={Link} to="/karnovate/users" style={{ textDecoration: "none", color: "#1976d2" }}>
              Users
            </Typography>
            <Typography color="text.secondary">/</Typography>
            <Typography color="text.primary">Create</Typography>
          </Stack>
        </Box>
        <Button component={Link} to="/karnovate/users" variant="text">
          ← Back to Users
        </Button>
      </Stack>

      <Paper variant="outlined" sx={{ p: 3, borderRadius: 3, mb: 3 }}>
        <Stepper activeStep={0} alternativeLabel>
          {["Basic Info", "Permissions", "Review"].map((label) => (
            <Step key={label}>
              <StepLabel>{label}</StepLabel>
            </Step>
          ))}
        </Stepper>
      </Paper>

      <Box sx={{ maxWidth: 1000, mx: "auto" }}>
        <Paper variant="outlined" sx={{ p: 4, borderRadius: 3 }}>
          <Box sx={{ mb: 4 }}>
            <Typography variant="h6" fontWeight={700} sx={{ mb: 1 }}>
              Basic Information
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Enter the user's personal and contact details
            </Typography>
          </Box>

          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <Typography variant="body2" fontWeight={600} sx={{ mb: 1 }}>
                First Name <Typography component="span" color="error.main">*</Typography>
              </Typography>
              <TextField fullWidth placeholder="Enter first name" />
            </Grid>
            <Grid item xs={12} md={6}>
              <Typography variant="body2" fontWeight={600} sx={{ mb: 1 }}>
                Last Name <Typography component="span" color="error.main">*</Typography>
              </Typography>
              <TextField fullWidth placeholder="Enter last name" />
            </Grid>
            <Grid item xs={12}>
              <Typography variant="body2" fontWeight={600} sx={{ mb: 1 }}>
                Email Address <Typography component="span" color="error.main">*</Typography>
              </Typography>
              <TextField fullWidth placeholder="user@company.com" InputProps={{ startAdornment: <Mail size={16} /> }} />
            </Grid>
            <Grid item xs={12} md={6}>
              <Typography variant="body2" fontWeight={600} sx={{ mb: 1 }}>
                Phone Number
              </Typography>
              <TextField fullWidth placeholder="+1 (555) 000-0000" InputProps={{ startAdornment: <Phone size={16} /> }} />
            </Grid>
            <Grid item xs={12} md={6}>
              <Typography variant="body2" fontWeight={600} sx={{ mb: 1 }}>
                Department
              </Typography>
              <Select fullWidth defaultValue="Select department">
                {["Select department", "Engineering", "Product", "Design", "Sales", "Marketing"].map((dept) => (
                  <MenuItem key={dept} value={dept}>
                    {dept}
                  </MenuItem>
                ))}
              </Select>
            </Grid>
            <Grid item xs={12} md={6}>
              <Typography variant="body2" fontWeight={600} sx={{ mb: 1 }}>
                Job Title
              </Typography>
              <TextField fullWidth placeholder="e.g. Software Engineer" />
            </Grid>
            <Grid item xs={12} md={6}>
              <Typography variant="body2" fontWeight={600} sx={{ mb: 1 }}>
                Employee ID
              </Typography>
              <TextField fullWidth placeholder="e.g. EMP-12345" />
            </Grid>
          </Grid>

          <Box sx={{ my: 4, pt: 3, borderTop: "1px solid", borderColor: "grey.200" }}>
            <Typography variant="h6" fontWeight={700} sx={{ mb: 1 }}>
              Tenant & Role Assignment
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              Assign tenant and define user role
            </Typography>

            <Grid container spacing={3} sx={{ mb: 2 }}>
              <Grid item xs={12} md={6}>
                <Typography variant="body2" fontWeight={600} sx={{ mb: 1 }}>
                  Tenant <Typography component="span" color="error.main">*</Typography>
                </Typography>
                <Select fullWidth defaultValue="Select tenant">
                  {["Select tenant", "Acme Corporation", "TechCorp Global", "Innovation Labs"].map((tenant) => (
                    <MenuItem key={tenant} value={tenant}>
                      {tenant}
                    </MenuItem>
                  ))}
                </Select>
              </Grid>
              <Grid item xs={12} md={6}>
                <Typography variant="body2" fontWeight={600} sx={{ mb: 1 }}>
                  Primary Role <Typography component="span" color="error.main">*</Typography>
                </Typography>
                <Select fullWidth defaultValue="Select role">
                  {["Select role", "Administrator", "Manager", "Developer", "Viewer"].map((role) => (
                    <MenuItem key={role} value={role}>
                      {role}
                    </MenuItem>
                  ))}
                </Select>
              </Grid>
            </Grid>

            <Typography variant="body2" fontWeight={600} sx={{ mb: 1 }}>
              Additional Roles
            </Typography>
            <Grid container spacing={2}>
              {["Content Manager", "Data Analyst", "Report Viewer", "API Access"].map((role) => (
                <Grid item xs={12} md={6} key={role}>
                  <FormControlLabel control={<Checkbox />} label={role} />
                </Grid>
              ))}
            </Grid>
          </Box>

          <Box sx={{ my: 4, pt: 3, borderTop: "1px solid", borderColor: "grey.200" }}>
            <Typography variant="h6" fontWeight={700} sx={{ mb: 1 }}>
              Access & Security
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              Configure authentication and access settings
            </Typography>

            <Typography variant="body2" fontWeight={600} sx={{ mb: 1 }}>
              Account Status <Typography component="span" color="error.main">*</Typography>
            </Typography>
            <RadioGroup defaultValue="active">
              <Grid container spacing={2} sx={{ mb: 2 }}>
                {[
                  { value: "active", label: "Active", desc: "User can login immediately" },
                  { value: "pending", label: "Pending", desc: "Awaiting verification" },
                  { value: "inactive", label: "Inactive", desc: "Account disabled" },
                ].map((opt) => (
                  <Grid item xs={12} md={4} key={opt.value}>
                    <Paper variant="outlined" sx={{ p: 2, borderRadius: 2 }}>
                      <FormControlLabel
                        value={opt.value}
                        control={<Radio />}
                        label={
                          <Box>
                            <Typography fontWeight={700}>{opt.label}</Typography>
                            <Typography variant="body2" color="text.secondary">
                              {opt.desc}
                            </Typography>
                          </Box>
                        }
                      />
                    </Paper>
                  </Grid>
                ))}
              </Grid>
            </RadioGroup>

            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <Typography variant="body2" fontWeight={600} sx={{ mb: 1 }}>
                  Temporary Password
                </Typography>
                <Stack direction="row" spacing={1}>
                  <TextField fullWidth value="Auto-generated" disabled />
                  <Button variant="contained">Generate</Button>
                </Stack>
                <Typography variant="caption" color="text.secondary" sx={{ mt: 0.5, display: "block" }}>
                  User will be prompted to change on first login
                </Typography>
              </Grid>
              <Grid item xs={12} md={6}>
                <Typography variant="body2" fontWeight={600} sx={{ mb: 1 }}>
                  Session Timeout (minutes)
                </Typography>
                <TextField fullWidth type="number" defaultValue="30" />
              </Grid>
            </Grid>

            <Paper variant="outlined" sx={{ p: 2, borderRadius: 2, bgcolor: "info.light", mt: 2 }}>
              <Stack spacing={1}>
                {[
                  "Send Welcome Email",
                  "Require Two-Factor Authentication",
                  "Force Password Change on First Login",
                ].map((label, index) => (
                  <FormControlLabel key={label} control={<Checkbox defaultChecked={index === 0} />} label={label} />
                ))}
              </Stack>
            </Paper>
          </Box>

          <Box sx={{ pt: 3, borderTop: "1px solid", borderColor: "grey.200" }}>
            <Typography variant="h6" fontWeight={700} sx={{ mb: 1 }}>
              Additional Notes
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              Optional information about this user
            </Typography>
            <TextField fullWidth multiline rows={4} placeholder="Add any additional notes about this user..." />
          </Box>

          <Stack direction={{ xs: "column", md: "row" }} spacing={2} sx={{ mt: 3, pt: 2, borderTop: "1px solid", borderColor: "grey.200" }}>
            <Button component={Link} to="/karnovate/users" variant="outlined" fullWidth>
              Cancel
            </Button>
            <Button variant="contained" color="inherit" fullWidth>
              Save as Draft
            </Button>
            <Button component={Link} to="/karnovate/users" variant="contained" color="warning" fullWidth>
              Create User
            </Button>
          </Stack>
        </Paper>
      </Box>
    </Box>
  );
}
