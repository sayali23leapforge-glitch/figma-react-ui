import {
  Box,
  Breadcrumbs,
  Button,
  Chip,
  Grid,
  Link as MuiLink,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import { Link as RouterLink } from "react-router";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";
import LockIcon from "@mui/icons-material/Lock";
import DescriptionIcon from "@mui/icons-material/Description";
import LightbulbIcon from "@mui/icons-material/Lightbulb";

export function PasswordPolicySaved() {
  return (
    <Box sx={{ p: 3 }}>
      <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }} justifyContent="space-between" sx={{ mb: 3 }}>
        <Box>
          <Typography variant="h5" fontWeight={700} color="text.primary">
            Password Policy Rules Saved
          </Typography>
          <Breadcrumbs sx={{ mt: 0.5 }}>
            <MuiLink component={RouterLink} to="/karnovate/security-alerts-page" underline="hover" color="primary">
              Security Policies
            </MuiLink>
            <MuiLink component={RouterLink} to="/karnovate/security-alerts-page" underline="hover" color="primary">
              Password Policy
            </MuiLink>
            <Typography color="text.primary">Rules Saved</Typography>
          </Breadcrumbs>
        </Box>
        <Stack direction="row" spacing={2}>
          <Button component={RouterLink} to="/karnovate/security-alerts-page" variant="outlined" color="inherit">
            Back to Policies
          </Button>
          <Button variant="contained">View Policy</Button>
        </Stack>
      </Stack>

      <Paper variant="outlined" sx={{ p: 2, borderRadius: 2, bgcolor: "#ecfdf3", borderColor: "#bbf7d0", mb: 3 }}>
        <Stack direction="row" spacing={2} alignItems="center">
          <CheckCircleIcon sx={{ color: "#16a34a" }} />
          <Box>
            <Typography fontWeight={700} sx={{ color: "#166534" }}>
              Password Policy Rules Successfully Saved
            </Typography>
            <Typography variant="body2" sx={{ color: "#166534" }}>
              Changes have been applied and will take effect immediately for new passwords.
            </Typography>
          </Box>
        </Stack>
      </Paper>

      <Paper variant="outlined" sx={{ p: 3, borderRadius: 3, mb: 3 }}>
        <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }} justifyContent="space-between" sx={{ mb: 3 }}>
          <Box>
            <Typography variant="h6" fontWeight={700} color="text.primary">
              Policy Changes Applied
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Summary of changes and impact on user accounts
            </Typography>
          </Box>
          <Chip label="Active" sx={{ bgcolor: "#dcfce7", color: "#15803d" }} />
        </Stack>

        <Grid container spacing={2}>
          {[
            { title: "Immediate Reset Required", value: "156 users", desc: "Non-compliant passwords must be reset at next login", color: "#dc2626", bg: "#fee2e2" },
            { title: "Grace Period", value: "67 users", desc: "30 days to update passwords voluntarily", color: "#b45309", bg: "#fef3c7" },
            { title: "Compliant", value: "24 users", desc: "Already meet new requirements", color: "#15803d", bg: "#dcfce7" },
          ].map((item) => (
            <Grid item xs={12} md={4} key={item.title}>
              <Paper variant="outlined" sx={{ p: 3, borderRadius: 2, borderLeft: `4px solid ${item.color}`, bgcolor: item.bg }}>
                <Typography fontWeight={700} color="text.primary" sx={{ mb: 1 }}>
                  {item.title}
                </Typography>
                <Typography variant="h4" fontWeight={700} sx={{ color: item.color, mb: 1 }}>
                  {item.value}
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                  {item.desc}
                </Typography>
                <MuiLink component={RouterLink} to="/karnovate/users" underline="hover" color="primary">
                  View affected users
                </MuiLink>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Paper>

      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} md={6}>
          <Paper variant="outlined" sx={{ p: 3, borderRadius: 3 }}>
            <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
              <DescriptionIcon sx={{ color: "#1d4ed8" }} />
              <Typography fontWeight={700} color="text.primary">
                New Policy Requirements
              </Typography>
            </Stack>
            <Stack spacing={2}>
              <Paper variant="outlined" sx={{ p: 2, borderRadius: 2, bgcolor: "#eff6ff" }}>
                <Typography fontWeight={700} color="text.primary" sx={{ mb: 1 }}>
                  Length Requirements
                </Typography>
                <Stack spacing={1}>
                  <Stack direction="row" spacing={2} justifyContent="space-between">
                    <Typography variant="body2" color="text.secondary">Minimum Length:</Typography>
                    <Typography fontWeight={600} color="text.primary">12 characters</Typography>
                  </Stack>
                  <Stack direction="row" spacing={2} justifyContent="space-between">
                    <Typography variant="body2" color="text.secondary">Maximum Length:</Typography>
                    <Typography fontWeight={600} color="text.primary">64 characters</Typography>
                  </Stack>
                </Stack>
              </Paper>
              <Paper variant="outlined" sx={{ p: 2, borderRadius: 2, bgcolor: "#f3e8ff" }}>
                <Typography fontWeight={700} color="text.primary" sx={{ mb: 1 }}>
                  Character Requirements
                </Typography>
                <Stack spacing={1}>
                  <Stack direction="row" spacing={2} justifyContent="space-between">
                    <Typography variant="body2" color="text.secondary">Uppercase Letters:</Typography>
                    <Typography fontWeight={600} color="text.primary">2 minimum</Typography>
                  </Stack>
                  <Stack direction="row" spacing={2} justifyContent="space-between">
                    <Typography variant="body2" color="text.secondary">Lowercase Letters:</Typography>
                    <Typography fontWeight={600} color="text.primary">1 minimum</Typography>
                  </Stack>
                  <Stack direction="row" spacing={2} justifyContent="space-between">
                    <Typography variant="body2" color="text.secondary">Numbers:</Typography>
                    <Typography fontWeight={600} color="text.primary">2 minimum</Typography>
                  </Stack>
                  <Stack direction="row" spacing={2} justifyContent="space-between">
                    <Typography variant="body2" color="text.secondary">Special Characters:</Typography>
                    <Typography fontWeight={600} color="text.primary">1 minimum</Typography>
                  </Stack>
                </Stack>
              </Paper>
            </Stack>
          </Paper>
        </Grid>

        <Grid item xs={12} md={6}>
          <Paper variant="outlined" sx={{ p: 3, borderRadius: 3 }}>
            <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
              <LockIcon sx={{ color: "#c2410c" }} />
              <Typography fontWeight={700} color="text.primary">
                Expiration & Security
              </Typography>
            </Stack>
            <Stack spacing={2}>
              <Paper variant="outlined" sx={{ p: 2, borderRadius: 2, bgcolor: "#fff7ed" }}>
                <Typography fontWeight={700} color="text.primary" sx={{ mb: 1 }}>
                  Password Expiration
                </Typography>
                <Stack spacing={1}>
                  <Stack direction="row" spacing={2} justifyContent="space-between">
                    <Typography variant="body2" color="text.secondary">Password Expiration:</Typography>
                    <Typography fontWeight={600} color="text.primary">60 days</Typography>
                  </Stack>
                  <Stack direction="row" spacing={2} justifyContent="space-between">
                    <Typography variant="body2" color="text.secondary">Failed Attempts:</Typography>
                    <Typography fontWeight={600} color="text.primary">3 attempts</Typography>
                  </Stack>
                  <Stack direction="row" spacing={2} justifyContent="space-between">
                    <Typography variant="body2" color="text.secondary">Lockout Duration:</Typography>
                    <Typography fontWeight={600} color="text.primary">1 hour</Typography>
                  </Stack>
                </Stack>
              </Paper>
              <Paper variant="outlined" sx={{ p: 2, borderRadius: 2, bgcolor: "#ecfdf3" }}>
                <Typography fontWeight={700} color="text.primary" sx={{ mb: 1 }}>
                  Enforcement
                </Typography>
                <Stack spacing={1}>
                  {[
                    "Effective Date: Immediate",
                    "Apply to New Passwords: Yes",
                    "Force Reset Non-Compliant: Yes",
                  ].map((item) => (
                    <Stack key={item} direction="row" spacing={1} alignItems="center">
                      <CheckCircleIcon sx={{ color: "#16a34a", fontSize: 18 }} />
                      <Typography variant="body2" color="text.secondary">
                        {item}
                      </Typography>
                    </Stack>
                  ))}
                </Stack>
              </Paper>
            </Stack>
          </Paper>
        </Grid>
      </Grid>

      <Paper variant="outlined" sx={{ p: 3, borderRadius: 3, bgcolor: "#eff6ff", borderColor: "#bfdbfe" }}>
        <Stack direction="row" spacing={2} alignItems="flex-start">
          <Box sx={{ width: 32, height: 32, bgcolor: "#2563eb", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <LightbulbIcon sx={{ color: "#fff", fontSize: 18 }} />
          </Box>
          <Box sx={{ flex: 1 }}>
            <Typography fontWeight={700} color="text.primary" sx={{ mb: 2 }}>
              Next Steps & Recommendations
            </Typography>
            <Grid container spacing={2}>
              {[
                { step: 1, title: "User Notifications", desc: "Send email notifications to affected users about password requirements" },
                { step: 2, title: "Monitor Compliance", desc: "Track password reset completion over the next 30 days" },
                { step: 3, title: "Support Documentation", desc: "Update help documentation with new password guidelines" },
                { step: 4, title: "Review Impact", desc: "Schedule review in 7 days to assess adoption rates" },
              ].map((item) => (
                <Grid item xs={12} md={6} key={item.step}>
                  <Stack direction="row" spacing={2} alignItems="flex-start">
                    <Box sx={{ width: 24, height: 24, bgcolor: "#2563eb", borderRadius: "50%", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12 }}>
                      {item.step}
                    </Box>
                    <Box>
                      <Typography fontWeight={700} color="text.primary" sx={{ fontSize: 14 }}>
                        {item.title}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {item.desc}
                      </Typography>
                    </Box>
                  </Stack>
                </Grid>
              ))}
            </Grid>
            <Stack direction={{ xs: "column", md: "row" }} spacing={2} sx={{ mt: 3 }}>
              <Button variant="contained" color="inherit">
                Send User Notifications
              </Button>
              <Button variant="contained" color="warning">
                View Compliance Report
              </Button>
              <Button component={RouterLink} to="/karnovate/security-alerts-page" variant="contained">
                Back to Policies
              </Button>
            </Stack>
          </Box>
        </Stack>
      </Paper>
    </Box>
  );
}
