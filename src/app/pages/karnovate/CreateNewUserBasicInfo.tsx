import { Box, Button, Grid, Paper, Radio, RadioGroup, FormControlLabel, Stack, Step, StepLabel, Stepper, TextField, Typography, Select, MenuItem, Avatar } from "@mui/material";
import { Link } from "react-router";
import { Camera, Mail, Phone, Lightbulb } from "lucide-react";

export function CreateNewUserBasicInfo() {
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

      <Grid container spacing={3}>
        <Grid item xs={12} md={8}>
          <Stack spacing={3}>
            <Paper variant="outlined" sx={{ p: 3, borderRadius: 3 }}>
              <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
                <Box sx={{ width: 40, height: 40, bgcolor: "primary.light", borderRadius: 2, display: "grid", placeItems: "center" }}>
                  <Camera size={18} />
                </Box>
                <Box>
                  <Typography fontWeight={700}>Profile Picture & Display</Typography>
                  <Typography variant="body2" color="text.secondary">
                    Set user avatar and display preferences
                  </Typography>
                </Box>
              </Stack>

              <Stack direction={{ xs: "column", md: "row" }} spacing={3}>
                <Stack spacing={1.5} alignItems="center">
                  <Avatar sx={{ width: 120, height: 120, bgcolor: "grey.200", color: "grey.500", fontSize: 36 }}>
                    U
                  </Avatar>
                  <Button variant="contained">Upload Photo</Button>
                  <Button variant="text">Remove Photo</Button>
                  <Typography variant="caption" color="text.secondary" align="center">
                    JPG, PNG or GIF. Max size 2MB
                  </Typography>
                </Stack>

                <Stack spacing={2} flex={1}>
                  <Box>
                    <Typography variant="body2" fontWeight={600} sx={{ mb: 1 }}>
                      Display Name
                    </Typography>
                    <TextField fullWidth placeholder="How this user's name appears to others" />
                    <Typography variant="caption" color="text.secondary" sx={{ mt: 0.5, display: "block" }}>
                      This will be shown in user lists and notifications
                    </Typography>
                  </Box>

                  <Box>
                    <Typography variant="body2" fontWeight={600} sx={{ mb: 1 }}>
                      Bio/Description
                    </Typography>
                    <TextField fullWidth multiline rows={3} placeholder="Brief description about the user (optional)" />
                    <Typography variant="caption" color="text.secondary" sx={{ mt: 0.5, display: "block" }}>
                      Maximum 200 characters
                    </Typography>
                  </Box>

                  <Grid container spacing={2}>
                    <Grid item xs={12} md={6}>
                      <Typography variant="body2" fontWeight={600} sx={{ mb: 1 }}>
                        Time Zone
                      </Typography>
                      <Select fullWidth defaultValue="UTC (GMT+0:00)">
                        {["UTC (GMT+0:00)", "EST (GMT-5:00)", "PST (GMT-8:00)"].map((tz) => (
                          <MenuItem key={tz} value={tz}>
                            {tz}
                          </MenuItem>
                        ))}
                      </Select>
                    </Grid>
                    <Grid item xs={12} md={6}>
                      <Typography variant="body2" fontWeight={600} sx={{ mb: 1 }}>
                        Language
                      </Typography>
                      <Select fullWidth defaultValue="English (US)">
                        {["English (US)", "English (UK)", "Spanish"].map((lang) => (
                          <MenuItem key={lang} value={lang}>
                            {lang}
                          </MenuItem>
                        ))}
                      </Select>
                    </Grid>
                  </Grid>

                  <Box>
                    <Typography variant="body2" fontWeight={600} sx={{ mb: 1 }}>
                      Profile Visibility
                    </Typography>
                    <RadioGroup defaultValue="public">
                      {[
                        { value: "public", label: "Public", desc: "Profile visible to all users in the organization" },
                        { value: "team", label: "Team Only", desc: "Profile visible only to team members and managers" },
                        { value: "private", label: "Private", desc: "Profile visible only to administrators" },
                      ].map((opt) => (
                        <Paper key={opt.value} variant="outlined" sx={{ p: 2, borderRadius: 2, mb: 1 }}>
                          <FormControlLabel
                            value={opt.value}
                            control={<Radio />}
                            label={
                              <Box>
                                <Typography fontWeight={600}>{opt.label}</Typography>
                                <Typography variant="body2" color="text.secondary">
                                  {opt.desc}
                                </Typography>
                              </Box>
                            }
                          />
                        </Paper>
                      ))}
                    </RadioGroup>
                  </Box>
                </Stack>
              </Stack>
            </Paper>

            <Paper variant="outlined" sx={{ p: 3, borderRadius: 3 }}>
              <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
                <Box sx={{ width: 40, height: 40, bgcolor: "primary.light", borderRadius: 2, display: "grid", placeItems: "center" }}>
                  U
                </Box>
                <Box>
                  <Typography fontWeight={700}>Basic Information</Typography>
                  <Typography variant="body2" color="text.secondary">
                    Enter the user's personal and contact details
                  </Typography>
                </Box>
              </Stack>

              <Grid container spacing={2}>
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
                    {["Select department", "Engineering", "Marketing", "Sales", "HR"].map((dept) => (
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
                  <TextField fullWidth placeholder="e.g., Software Engineer" />
                </Grid>
                <Grid item xs={12} md={6}>
                  <Typography variant="body2" fontWeight={600} sx={{ mb: 1 }}>
                    Employee ID
                  </Typography>
                  <TextField fullWidth placeholder="e.g., EMP-12345" />
                </Grid>
              </Grid>
            </Paper>
          </Stack>
        </Grid>

        <Grid item xs={12} md={4}>
          <Paper variant="outlined" sx={{ p: 3, borderRadius: 3, bgcolor: "info.light" }}>
            <Stack direction="row" spacing={2} alignItems="flex-start">
              <Box sx={{ width: 32, height: 32, bgcolor: "primary.main", borderRadius: "50%", display: "grid", placeItems: "center", color: "common.white" }}>
                <Lightbulb size={16} />
              </Box>
              <Box>
                <Typography fontWeight={700} color="primary.dark">
                  Setup Guide
                </Typography>
                <Stack spacing={1} sx={{ mt: 1 }}>
                  {["Upload a profile picture", "Enter basic information", "Assign permissions", "Review and create"].map((step, index) => (
                    <Typography key={step} variant="body2" color={index < 2 ? "text.primary" : "text.secondary"}>
                      {index < 2 ? "✓" : "○"} {step}
                    </Typography>
                  ))}
                </Stack>
              </Box>
            </Stack>
          </Paper>
        </Grid>
      </Grid>

      <Stack direction="row" justifyContent="space-between" sx={{ mt: 3 }}>
        <Button component={Link} to="/karnovate/users" variant="outlined">
          Save as Draft
        </Button>
        <Button component={Link} to="/karnovate/create-new-user-product-access" variant="contained">
          Continue to Permissions
        </Button>
      </Stack>
    </Box>
  );
}
