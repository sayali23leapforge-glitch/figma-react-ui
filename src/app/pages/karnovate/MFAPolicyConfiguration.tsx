import {
  Box,
  Breadcrumbs,
  Button,
  Chip,
  FormControl,
  FormControlLabel,
  Grid,
  Link as MuiLink,
  Paper,
  Radio,
  RadioGroup,
  Stack,
  Switch,
  TextField,
  Typography,
  Checkbox,
} from "@mui/material";
import { Link as RouterLink } from "react-router";
import SecurityIcon from "@mui/icons-material/Security";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";
import VisibilityIcon from "@mui/icons-material/Visibility";
import PeopleIcon from "@mui/icons-material/People";
import EmailIcon from "@mui/icons-material/Email";
import PhoneIphoneIcon from "@mui/icons-material/PhoneIphone";
import VpnKeyIcon from "@mui/icons-material/VpnKey";

export function MFAPolicyConfiguration() {
  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#f8fafc" }}>
      <Box sx={{ bgcolor: "#fff", borderBottom: "1px solid", borderColor: "divider", px: 4, py: 3 }}>
        <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }} justifyContent="space-between">
          <Box>
            <Typography variant="h4" fontWeight={700} color="text.primary">
              Multi-Factor Authentication Policy
            </Typography>
            <Breadcrumbs sx={{ mt: 1 }}>
              <MuiLink component={RouterLink} to="/karnovate/security-policies" underline="hover" color="primary">
                Security Policies
              </MuiLink>
              <Typography color="text.primary">MFA Policy</Typography>
            </Breadcrumbs>
          </Box>
          <Stack direction="row" spacing={2}>
            <Button variant="outlined" color="inherit">
              Back to Policies
            </Button>
            <Button variant="contained">Save Changes</Button>
          </Stack>
        </Stack>
      </Box>

      <Box sx={{ maxWidth: 1200, mx: "auto", p: 4 }}>
        <Paper variant="outlined" sx={{ p: 2, borderRadius: 2, bgcolor: "#fefce8", borderColor: "#fde68a", mb: 3 }}>
          <Stack direction="row" spacing={2} alignItems="flex-start">
            <WarningAmberIcon sx={{ color: "#ca8a04" }} />
            <Box>
              <Typography fontWeight={700} color="text.primary">
                MFA Policy Configuration
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Enabling MFA enforcement will require all users to configure multi-factor authentication on their next login.
              </Typography>
            </Box>
          </Stack>
        </Paper>

        <Paper variant="outlined" sx={{ p: 3, borderRadius: 3, mb: 3 }}>
          <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }} justifyContent="space-between" sx={{ mb: 3 }}>
            <Box>
              <Typography fontWeight={700} color="text.primary">
                MFA Enforcement Settings
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Configure multi-factor authentication requirements for your organization
              </Typography>
            </Box>
            <Stack direction="row" spacing={1} alignItems="center">
              <Typography variant="body2" color="text.secondary">
                Enabled
              </Typography>
              <Switch defaultChecked />
            </Stack>
          </Stack>

          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <Paper variant="outlined" sx={{ p: 3, borderRadius: 3 }}>
                <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
                  <SecurityIcon sx={{ color: "#2563eb" }} />
                  <Typography fontWeight={700} color="text.primary">
                    Enforcement Level
                  </Typography>
                </Stack>
                <FormControl component="fieldset">
                  <RadioGroup defaultValue="mandatory">
                    {[
                      { value: "mandatory", title: "Mandatory for All Users", desc: "All users must enable MFA" },
                      { value: "role-based", title: "Role-Based Enforcement", desc: "MFA required for specific roles only" },
                      { value: "optional", title: "Optional", desc: "Users can enable MFA voluntarily" },
                    ].map((option) => (
                      <Paper key={option.value} variant="outlined" sx={{ p: 2, borderRadius: 2, mb: 1 }}>
                        <FormControlLabel
                          value={option.value}
                          control={<Radio />}
                          label={
                            <Box>
                              <Typography fontWeight={600} color="text.primary">
                                {option.title}
                              </Typography>
                              <Typography variant="body2" color="text.secondary">
                                {option.desc}
                              </Typography>
                            </Box>
                          }
                        />
                      </Paper>
                    ))}
                  </RadioGroup>
                </FormControl>
              </Paper>
            </Grid>

            <Grid item xs={12} md={6}>
              <Paper variant="outlined" sx={{ p: 3, borderRadius: 3, bgcolor: "#fefce8", borderColor: "#fde68a" }}>
                <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
                  <WarningAmberIcon sx={{ color: "#ca8a04" }} />
                  <Typography fontWeight={700} color="text.primary">
                    Grace Period Settings
                  </Typography>
                </Stack>
                <Stack spacing={2}>
                  <TextField label="Setup Grace Period" defaultValue="7 days" />
                  <TextField label="Backup Codes" defaultValue="Generate automatically" />
                </Stack>
              </Paper>
            </Grid>
          </Grid>
        </Paper>

        <Grid container spacing={3} sx={{ mb: 3 }}>
          <Grid item xs={12} md={6}>
            <Paper variant="outlined" sx={{ p: 3, borderRadius: 3 }}>
              <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
                <SecurityIcon sx={{ color: "#7c3aed" }} />
                <Typography fontWeight={700} color="text.primary">
                  Allowed MFA Methods
                </Typography>
              </Stack>
              <Stack spacing={2}>
                {[
                  { id: "auth-apps", title: "Authenticator Apps", desc: "Google Auth, Authy, Microsoft Auth", checked: true },
                  { id: "sms", title: "SMS Verification", desc: "Text message codes", checked: true },
                  { id: "email", title: "Email Verification", desc: "Email-based codes", checked: false },
                  { id: "hardware", title: "Hardware Tokens", desc: "FIDO2, YubiKey", checked: true },
                ].map((method) => (
                  <Paper key={method.id} variant="outlined" sx={{ p: 2, borderRadius: 2, bgcolor: method.checked ? "#fff" : "#f8fafc" }}>
                    <FormControlLabel
                      control={<Checkbox defaultChecked={method.checked} />}
                      label={
                        <Box>
                          <Typography fontWeight={600} color="text.primary">
                            {method.title}
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            {method.desc}
                          </Typography>
                        </Box>
                      }
                    />
                  </Paper>
                ))}
              </Stack>
            </Paper>
          </Grid>

          <Grid item xs={12} md={6}>
            <Paper variant="outlined" sx={{ p: 3, borderRadius: 3, bgcolor: "#ecfdf3", borderColor: "#bbf7d0" }}>
              <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
                <CheckCircleIcon sx={{ color: "#16a34a" }} />
                <Typography fontWeight={700} color="text.primary">
                  Trusted Devices
                </Typography>
              </Stack>
              <Stack spacing={2}>
                <Paper variant="outlined" sx={{ p: 2, borderRadius: 2, bgcolor: "#fff" }}>
                  <FormControlLabel
                    control={<Checkbox defaultChecked />}
                    label={
                      <Box>
                        <Typography fontWeight={600} color="text.primary">
                          Allow Device Trust
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          Users can mark devices as trusted
                        </Typography>
                      </Box>
                    }
                  />
                </Paper>
                <TextField label="Trust Duration" defaultValue="30 days" />
              </Stack>
            </Paper>
          </Grid>
        </Grid>

        <Paper variant="outlined" sx={{ p: 3, borderRadius: 3, bgcolor: "#eff6ff", borderColor: "#bfdbfe", mb: 3 }}>
          <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
            <VisibilityIcon sx={{ color: "#2563eb" }} />
            <Typography fontWeight={700} color="text.primary">
              Impact Preview
            </Typography>
          </Stack>
          <Grid container spacing={2}>
            {[
              { label: "Total Users", value: "247", icon: <PeopleIcon />, bg: "#e3f2fd", color: "#1d4ed8" },
              { label: "Already Enabled", value: "89", icon: <CheckCircleIcon />, bg: "#dcfce7", color: "#15803d" },
              { label: "Need Setup", value: "158", icon: <WarningAmberIcon />, bg: "#ffedd5", color: "#c2410c" },
            ].map((stat) => (
              <Grid item xs={12} md={4} key={stat.label}>
                <Paper variant="outlined" sx={{ p: 2, borderRadius: 2, bgcolor: "#fff" }}>
                  <Stack direction="row" spacing={2} alignItems="center">
                    <Box sx={{ width: 40, height: 40, bgcolor: stat.bg, color: stat.color, borderRadius: 2, display: "flex", alignItems: "center", justifyContent: "center" }}>
                      {stat.icon}
                    </Box>
                    <Box>
                      <Typography variant="h5" fontWeight={700} color="text.primary">
                        {stat.value}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {stat.label}
                      </Typography>
                    </Box>
                  </Stack>
                  <Typography variant="caption" color="text.secondary">
                    Will be affected by this policy
                  </Typography>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </Paper>

        <Stack direction={{ xs: "column", md: "row" }} spacing={2}>
          <Button variant="outlined" fullWidth startIcon={<VisibilityIcon />}>
            Preview Impact
          </Button>
          <Button variant="contained" color="warning" fullWidth>
            Enable Enforcement
          </Button>
          <Button variant="contained" fullWidth>
            Save Policy
          </Button>
        </Stack>
      </Box>
    </Box>
  );
}
