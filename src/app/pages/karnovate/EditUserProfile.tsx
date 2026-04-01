import {
  Avatar,
  Box,
  Breadcrumbs,
  Button,
  Checkbox,
  FormControl,
  FormControlLabel,
  Grid,
  Link as MuiLink,
  MenuItem,
  Paper,
  Radio,
  RadioGroup,
  Select,
  Stack,
  Switch,
  TextField,
  Typography,
} from "@mui/material";
import { Link as RouterLink } from "react-router";

export function EditUserProfile() {
  return (
    <Box sx={{ p: 3 }}>
      <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }} justifyContent="space-between" sx={{ mb: 3 }}>
        <Box>
          <Typography variant="h5" fontWeight={700} color="text.primary">
            Edit Profile
          </Typography>
          <Breadcrumbs sx={{ mt: 0.5 }}>
            <MuiLink component={RouterLink} to="/karnovate" underline="hover" color="primary">
              Home
            </MuiLink>
            <MuiLink component={RouterLink} to="/karnovate" underline="hover" color="primary">
              IAM
            </MuiLink>
            <MuiLink component={RouterLink} to="/karnovate/users" underline="hover" color="primary">
              Users
            </MuiLink>
            <MuiLink component={RouterLink} to="/karnovate/user-profile-page" underline="hover" color="primary">
              Sarah Johnson
            </MuiLink>
            <Typography color="text.primary">Edit</Typography>
          </Breadcrumbs>
        </Box>
        <Button component={RouterLink} to="/karnovate/user-profile-page" variant="text" color="inherit">
          Back to Profile
        </Button>
      </Stack>

      <Box sx={{ maxWidth: 920 }}>
        <Paper variant="outlined" sx={{ p: 3, borderRadius: 2 }}>
          <Stack spacing={4}>
            <Box>
              <Typography fontWeight={700} color="text.primary" sx={{ mb: 2 }}>
                Profile Photo
              </Typography>
              <Stack direction={{ xs: "column", sm: "row" }} spacing={3} alignItems={{ sm: "center" }}>
                <Avatar src="https://i.pravatar.cc/150?img=5" alt="Sarah Johnson" sx={{ width: 96, height: 96 }} />
                <Box>
                  <Stack direction="row" spacing={1.5} sx={{ mb: 1 }}>
                    <Button variant="contained">Choose File</Button>
                    <Button variant="outlined" color="inherit">
                      Remove
                    </Button>
                  </Stack>
                  <Typography variant="body2" color="text.secondary">
                    JPG, GIF or PNG. Max size of 5MB
                  </Typography>
                </Box>
              </Stack>
            </Box>

            <Box sx={{ borderTop: "1px solid", borderColor: "divider", pt: 3 }}>
              <Typography fontWeight={700} color="text.primary" sx={{ mb: 2 }}>
                Personal Information
              </Typography>
              <Grid container spacing={2}>
                <Grid item xs={12} md={6}>
                  <TextField label="First Name" required defaultValue="Sarah" fullWidth />
                </Grid>
                <Grid item xs={12} md={6}>
                  <TextField label="Last Name" required defaultValue="Johnson" fullWidth />
                </Grid>
                <Grid item xs={12}>
                  <TextField label="Email Address" required type="email" defaultValue="sarah.johnson@company.com" fullWidth />
                </Grid>
                <Grid item xs={12} md={6}>
                  <TextField label="Phone Number" type="tel" defaultValue="+1 (555) 123-4567" fullWidth />
                </Grid>
                <Grid item xs={12} md={6}>
                  <TextField label="Employee ID" defaultValue="EMP-2023-0158" fullWidth />
                </Grid>
                <Grid item xs={12} md={6}>
                  <TextField label="Department" defaultValue="Product Development" fullWidth />
                </Grid>
                <Grid item xs={12} md={6}>
                  <TextField label="Office Location" defaultValue="San Francisco, CA" fullWidth />
                </Grid>
                <Grid item xs={12} md={6}>
                  <TextField label="Reports To" defaultValue="John Doe - VP Product" fullWidth />
                </Grid>
                <Grid item xs={12} md={6}>
                  <TextField label="Start Date" type="date" defaultValue="2023-01-15" fullWidth InputLabelProps={{ shrink: true }} />
                </Grid>
              </Grid>
            </Box>

            <Box sx={{ borderTop: "1px solid", borderColor: "divider", pt: 3 }}>
              <Typography fontWeight={700} color="text.primary" sx={{ mb: 2 }}>
                Role & Access Settings
              </Typography>
              <Stack spacing={3}>
                <FormControl fullWidth>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                    Primary Role
                  </Typography>
                  <Select defaultValue="Manager">
                    <MenuItem value="Manager">Manager</MenuItem>
                    <MenuItem value="Senior Developer">Senior Developer</MenuItem>
                    <MenuItem value="Team Lead">Team Lead</MenuItem>
                    <MenuItem value="Administrator">Administrator</MenuItem>
                  </Select>
                </FormControl>

                <Box>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                    Account Status
                  </Typography>
                  <RadioGroup defaultValue="Active">
                    <FormControlLabel value="Active" control={<Radio />} label="Active" />
                    <FormControlLabel value="Suspended" control={<Radio />} label="Suspended" />
                    <FormControlLabel value="Inactive" control={<Radio />} label="Inactive" />
                  </RadioGroup>
                </Box>

                <Box>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                    Permissions
                  </Typography>
                  <Stack>
                    <FormControlLabel control={<Checkbox defaultChecked />} label="User Management" />
                    <FormControlLabel control={<Checkbox defaultChecked />} label="Product Access" />
                    <FormControlLabel control={<Checkbox defaultChecked />} label="Reports & Analytics" />
                    <FormControlLabel control={<Checkbox />} label="System Administration" />
                  </Stack>
                </Box>
              </Stack>
            </Box>

            <Box sx={{ borderTop: "1px solid", borderColor: "divider", pt: 3 }}>
              <Typography fontWeight={700} color="text.primary" sx={{ mb: 2 }}>
                Security Preferences
              </Typography>
              <Stack spacing={2}>
                <Paper variant="outlined" sx={{ p: 2, borderRadius: 2 }}>
                  <Stack direction="row" alignItems="center" justifyContent="space-between" spacing={2}>
                    <Box>
                      <Typography fontWeight={600} color="text.primary">
                        Require Multi-Factor Authentication
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        User must use MFA to access the system
                      </Typography>
                    </Box>
                    <Switch defaultChecked />
                  </Stack>
                </Paper>

                <TextField label="Session Timeout (hours)" type="number" defaultValue="8" fullWidth />

                <Paper variant="outlined" sx={{ p: 2, borderRadius: 2 }}>
                  <Stack direction="row" alignItems="center" justifyContent="space-between" spacing={2}>
                    <Box>
                      <Typography fontWeight={600} color="text.primary">
                        Force Password Reset
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        User will be required to change password on next login
                      </Typography>
                    </Box>
                    <Switch />
                  </Stack>
                </Paper>
              </Stack>
            </Box>

            <Box sx={{ borderTop: "1px solid", borderColor: "divider", pt: 3 }}>
              <FormControlLabel
                control={<Checkbox />}
                label="Changes will be applied immediately"
                sx={{ mb: 2 }}
              />
              <Stack direction="row" spacing={2} justifyContent="flex-end">
                <Button variant="outlined" color="inherit">
                  Cancel
                </Button>
                <Button variant="contained">Save Changes</Button>
              </Stack>
            </Box>
          </Stack>
        </Paper>
      </Box>
    </Box>
  );
}
