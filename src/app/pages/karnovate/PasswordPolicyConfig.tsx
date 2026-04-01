import {
  Box,
  Breadcrumbs,
  Button,
  Chip,
  Grid,
  Link as MuiLink,
  Paper,
  Stack,
  Switch,
  TextField,
  Typography,
} from "@mui/material";
import { Link as RouterLink } from "react-router";
import SecurityIcon from "@mui/icons-material/Security";
import VisibilityIcon from "@mui/icons-material/Visibility";
import KeyIcon from "@mui/icons-material/Key";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import NumbersIcon from "@mui/icons-material/Numbers";
import LockIcon from "@mui/icons-material/Lock";

export function PasswordPolicyConfig() {
  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#f8fafc" }}>
      <Box sx={{ bgcolor: "#fff", borderBottom: "1px solid", borderColor: "divider", px: 4, py: 3 }}>
        <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }} justifyContent="space-between">
          <Box>
            <Typography variant="h4" fontWeight={700} color="text.primary">
              Password Policy Configuration
            </Typography>
            <Breadcrumbs sx={{ mt: 1 }}>
              <MuiLink component={RouterLink} to="/karnovate/security-policies" underline="hover" color="primary">
                Security Policies
              </MuiLink>
              <Typography color="text.primary">Password Policy</Typography>
            </Breadcrumbs>
          </Box>
          <Button variant="contained" color="warning">
            Save Changes
          </Button>
        </Stack>
      </Box>

      <Box sx={{ maxWidth: 1000, mx: "auto", p: 4 }}>
        <Paper variant="outlined" sx={{ p: 3, borderRadius: 3, mb: 3 }}>
          <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }} justifyContent="space-between">
            <Stack direction="row" spacing={2} alignItems="center">
              <Box sx={{ width: 48, height: 48, bgcolor: "#e3f2fd", borderRadius: 2, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <SecurityIcon sx={{ color: "#1d4ed8" }} />
              </Box>
              <Box>
                <Typography variant="h6" fontWeight={700} color="text.primary">
                  Password Policy
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Configure password complexity and security requirements
                </Typography>
                <Stack direction="row" spacing={1} alignItems="center" sx={{ mt: 1 }}>
                  <Chip label="Active" sx={{ bgcolor: "#dcfce7", color: "#15803d" }} />
                  <Typography variant="body2" color="text.secondary">
                    Affects 247 users • Last updated 2 days ago
                  </Typography>
                </Stack>
              </Box>
            </Stack>
            <Stack direction="row" spacing={1.5}>
              <Button variant="outlined" startIcon={<VisibilityIcon />}>
                Preview Impact
              </Button>
              <Button variant="outlined">Apply Policy</Button>
            </Stack>
          </Stack>
        </Paper>

        <Paper variant="outlined" sx={{ p: 3, borderRadius: 3, mb: 3 }}>
          <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
            <KeyIcon sx={{ color: "#1d4ed8" }} />
            <Typography fontWeight={700} color="text.primary">
              Password Requirements
            </Typography>
          </Stack>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
            Define the complexity and security rules for user passwords
          </Typography>

          <Box sx={{ mb: 3, pb: 3, borderBottom: "1px solid", borderColor: "divider" }}>
            <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 2 }}>
              <NumbersIcon sx={{ color: "#1d4ed8" }} />
              <Typography fontWeight={600} color="text.primary">
                Basic Requirements
              </Typography>
            </Stack>
            <Grid container spacing={2}>
              <Grid item xs={12} md={6}>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                  Minimum Length
                </Typography>
                <Stack direction="row" spacing={2} alignItems="center">
                  <TextField type="number" defaultValue="8" size="small" sx={{ width: 100 }} />
                  <Typography variant="body2" color="text.secondary">
                    characters
                  </Typography>
                </Stack>
                <Typography variant="caption" color="text.secondary">
                  Minimum: Minimum 12 characters
                </Typography>
              </Grid>
              <Grid item xs={12} md={6}>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                  Maximum Length
                </Typography>
                <Stack direction="row" spacing={2} alignItems="center">
                  <TextField type="number" defaultValue="128" size="small" sx={{ width: 100 }} />
                  <Typography variant="body2" color="text.secondary">
                    characters
                  </Typography>
                </Stack>
                <Typography variant="caption" color="text.secondary">
                  Maximum allowed password length
                </Typography>
              </Grid>
            </Grid>
          </Box>

          <Box sx={{ mb: 3, pb: 3, borderBottom: "1px solid", borderColor: "divider" }}>
            <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 2 }}>
              <SecurityIcon sx={{ color: "#16a34a" }} />
              <Typography fontWeight={600} color="text.primary">
                Complexity Rules
              </Typography>
            </Stack>
            <Stack spacing={2}>
              {[
                { title: "Uppercase Letters", desc: "Require at least one uppercase letter (A-Z)", color: "#1d4ed8", bg: "#e3f2fd" },
                { title: "Lowercase Letters", desc: "Require at least one lowercase letter (a-z)", color: "#6b21a8", bg: "#f3e8ff" },
                { title: "Numbers", desc: "Require at least one numeric digit (0-9)", color: "#15803d", bg: "#dcfce7" },
                { title: "Special Characters", desc: "Require at least one special character (!@#$%^&*)", color: "#b91c1c", bg: "#fee2e2" },
              ].map((rule) => (
                <Paper key={rule.title} variant="outlined" sx={{ p: 2, borderRadius: 2, bgcolor: rule.bg }}>
                  <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }} justifyContent="space-between">
                    <Box>
                      <Typography fontWeight={600} color="text.primary">
                        {rule.title}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {rule.desc}
                      </Typography>
                    </Box>
                    <Switch defaultChecked />
                  </Stack>
                </Paper>
              ))}
            </Stack>
          </Box>

          <Box>
            <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 2 }}>
              <LockIcon sx={{ color: "#c2410c" }} />
              <Typography fontWeight={600} color="text.primary">
                Security Settings
              </Typography>
            </Stack>
            <Grid container spacing={2}>
              <Grid item xs={12} md={6}>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                  Password Expiration
                </Typography>
                <Stack direction="row" spacing={2} alignItems="center">
                  <TextField type="number" defaultValue="90" size="small" sx={{ width: 100 }} />
                  <Typography variant="body2" color="text.secondary">
                    days
                  </Typography>
                </Stack>
                <Typography variant="caption" color="text.secondary">
                  How often users must change passwords
                </Typography>
              </Grid>
              <Grid item xs={12} md={6}>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                  Password History
                </Typography>
                <TextField defaultValue="Last 5 passwords" size="small" fullWidth />
                <Typography variant="caption" color="text.secondary">
                  Prevent reusing recent passwords
                </Typography>
              </Grid>
              <Grid item xs={12} md={6}>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                  Account Lockout
                </Typography>
                <TextField defaultValue="After 5 failed attempts" size="small" fullWidth />
                <Typography variant="caption" color="text.secondary">
                  Lock account after failed login attempts
                </Typography>
              </Grid>
              <Grid item xs={12} md={6}>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                  Lockout Duration
                </Typography>
                <Stack direction="row" spacing={2} alignItems="center">
                  <TextField type="number" defaultValue="30" size="small" sx={{ width: 100 }} />
                  <Typography variant="body2" color="text.secondary">
                    minutes
                  </Typography>
                </Stack>
                <Typography variant="caption" color="text.secondary">
                  How long accounts remain locked
                </Typography>
              </Grid>
            </Grid>
          </Box>
        </Paper>

        <Paper variant="outlined" sx={{ p: 3, borderRadius: 3, mb: 3 }}>
          <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
            <WarningAmberIcon sx={{ color: "#7c3aed" }} />
            <Typography fontWeight={700} color="text.primary">
              Advanced Options
            </Typography>
          </Stack>
          <Stack spacing={2}>
            {[
              { title: "Common Password Detection", desc: "Block commonly used passwords and dictionary words" },
              { title: "Personal Information Check", desc: "Prevent passwords containing user's personal information" },
              { title: "Breach Database Check", desc: "Check passwords against known breach databases", disabled: true },
            ].map((option) => (
              <Paper key={option.title} variant="outlined" sx={{ p: 2, borderRadius: 2, bgcolor: option.disabled ? "#f8fafc" : "#fff" }}>
                <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }} justifyContent="space-between">
                  <Box>
                    <Typography fontWeight={600} color="text.primary">
                      {option.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {option.desc}
                    </Typography>
                  </Box>
                  <Switch defaultChecked={!option.disabled} />
                </Stack>
              </Paper>
            ))}
          </Stack>
        </Paper>

        <Paper variant="outlined" sx={{ p: 3, borderRadius: 3, bgcolor: "#eff6ff", borderColor: "#bfdbfe", mb: 3 }}>
          <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
            <VisibilityIcon sx={{ color: "#2563eb" }} />
            <Typography fontWeight={700} color="text.primary">
              Policy Impact Preview
            </Typography>
          </Stack>
          <Grid container spacing={2}>
            {[
              { label: "Affected Users", value: "247", icon: <CheckCircleIcon />, color: "#1d4ed8", bg: "#e3f2fd" },
              { label: "Password Resets Required", value: "89", icon: <WarningAmberIcon />, color: "#c2410c", bg: "#ffedd5" },
              { label: "Estimated Compliance", value: "64%", icon: <CheckCircleIcon />, color: "#15803d", bg: "#dcfce7" },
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
                </Paper>
              </Grid>
            ))}
          </Grid>
        </Paper>

        <Stack direction={{ xs: "column", md: "row" }} spacing={2}>
          <Button variant="contained" fullWidth>
            Save Policy
          </Button>
          <Button variant="contained" color="success" fullWidth>
            Save & Apply Now
          </Button>
        </Stack>
      </Box>
    </Box>
  );
}
