import { Check, Lock, CheckCircle, AlertCircle, ArrowLeft } from "lucide-react";
import {
  Box,
  Breadcrumbs,
  Button,
  Card,
  CardContent,
  Chip,
  Divider,
  Grid,
  LinearProgress,
  Paper,
  Radio,
  Stack,
  Step,
  StepLabel,
  Stepper,
  TextField,
  Typography,
} from "@mui/material";
import { Link as RouterLink } from "react-router";

export function CreateApplication() {
  const step = 3;
  const steps = ["Basic Info", "Configuration", "Review"];

  return (
    <Box sx={{ p: 3 }}>
      <Box sx={{ mb: 3 }}>
        <Breadcrumbs sx={{ mb: 1 }} aria-label="breadcrumb">
          <Button component={RouterLink} to="/karnovate" size="small">
            Home
          </Button>
          <Button component={RouterLink} to="/karnovate/apps" size="small">
            IAM
          </Button>
          <Button component={RouterLink} to="/karnovate/apps" size="small">
            Applications
          </Button>
          <Typography color="text.primary" variant="body2">
            Settings
          </Typography>
        </Breadcrumbs>
        <Typography variant="h4" fontWeight={700} color="text.primary">
          Create Application
        </Typography>
        <Typography color="text.secondary">
          Review and confirm your OAuth2/OIDC configuration
        </Typography>
      </Box>

      <Card variant="outlined" sx={{ borderRadius: 3, mb: 3 }}>
        <CardContent>
          <Stepper activeStep={step - 1} alternativeLabel>
            {steps.map((label, index) => (
              <Step key={label} completed={index < step - 1}>
                <StepLabel>{label}</StepLabel>
              </Step>
            ))}
          </Stepper>
        </CardContent>
      </Card>

      <Paper
        sx={{
          p: 3,
          mb: 3,
          borderRadius: 3,
          color: "#fff",
          background: "linear-gradient(90deg, #2563eb 0%, #7c3aed 100%)",
        }}
      >
        <Stack direction="row" spacing={2} alignItems="center">
          <Box
            sx={{
              width: 64,
              height: 64,
              borderRadius: 2,
              bgcolor: "#fff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Lock size={32} color="#2563eb" />
          </Box>
          <Box>
            <Typography variant="h5" fontWeight={700}>
              Enterprise Portal App
            </Typography>
            <Typography sx={{ opacity: 0.85 }}>OAuth2/OIDC Application</Typography>
            <Chip
              label="Ready for deployment"
              size="small"
              sx={{ mt: 1, bgcolor: "rgba(255,255,255,0.2)", color: "#fff" }}
            />
          </Box>
        </Stack>
      </Paper>

      <Card variant="outlined" sx={{ borderRadius: 3, mb: 3 }}>
        <CardContent>
          <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
            Basic Information
          </Typography>
          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <TextField label="Application Name" fullWidth value="Enterprise Portal App" InputProps={{ readOnly: true }} />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField label="Application Type" fullWidth value="Web Application" InputProps={{ readOnly: true }} />
            </Grid>
            <Grid item xs={12}>
              <TextField
                label="Client ID"
                fullWidth
                value="portal-app-client-2024"
                InputProps={{ readOnly: true }}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                label="Description"
                fullWidth
                multiline
                rows={3}
                value="Main enterprise portal for employee access and management."
                InputProps={{ readOnly: true }}
              />
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      <Card variant="outlined" sx={{ borderRadius: 3, mb: 3 }}>
        <CardContent>
          <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
            OAuth2/OIDC Configuration
          </Typography>
          <Stack spacing={3}>
            <Box>
              <Typography variant="subtitle2" color="text.secondary" sx={{ mb: 1 }}>
                Redirect URIs
              </Typography>
              <Stack spacing={1}>
                {[
                  "https://portal.company.com/callback",
                  "https://portal.company.com/auth/callback",
                ].map((uri) => (
                  <Paper
                    key={uri}
                    variant="outlined"
                    sx={{ p: 1.5, display: "flex", alignItems: "center", gap: 1 }}
                  >
                    <CheckCircle size={16} color="#16a34a" />
                    <Typography variant="body2" sx={{ fontFamily: "monospace" }}>
                      {uri}
                    </Typography>
                  </Paper>
                ))}
              </Stack>
            </Box>

            <Box>
              <Typography variant="subtitle2" color="text.secondary" sx={{ mb: 1 }}>
                Logout Redirect URIs
              </Typography>
              <Paper variant="outlined" sx={{ p: 1.5, display: "flex", alignItems: "center", gap: 1 }}>
                <CheckCircle size={16} color="#16a34a" />
                <Typography variant="body2" sx={{ fontFamily: "monospace" }}>
                  https://portal.company.com/logout
                </Typography>
              </Paper>
            </Box>

            <Box>
              <Typography variant="subtitle2" color="text.secondary" sx={{ mb: 1 }}>
                Allowed Grant Types
              </Typography>
              <Grid container spacing={2}>
                {["Authorization Code", "Refresh Token"].map((label) => (
                  <Grid item xs={12} md={6} key={label}>
                    <Paper
                      variant="outlined"
                      sx={{ p: 1.5, display: "flex", alignItems: "center", gap: 1 }}
                    >
                      <Radio checked readOnly />
                      <Typography variant="body2" fontWeight={600}>
                        {label}
                      </Typography>
                    </Paper>
                  </Grid>
                ))}
              </Grid>
            </Box>
          </Stack>
        </CardContent>
      </Card>

      <Card variant="outlined" sx={{ borderRadius: 3, mb: 3 }}>
        <CardContent>
          <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
            Token Lifetime Settings
          </Typography>
          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <Typography variant="subtitle2" color="text.secondary" sx={{ mb: 1 }}>
                Access Token Expiration
              </Typography>
              <Stack direction="row" spacing={1} alignItems="center">
                <TextField fullWidth value="3600" InputProps={{ readOnly: true }} />
                <Typography variant="body2" color="text.secondary">
                  seconds
                </Typography>
              </Stack>
              <Typography variant="caption" color="text.secondary">
                1 hour
              </Typography>
            </Grid>
            <Grid item xs={12} md={6}>
              <Typography variant="subtitle2" color="text.secondary" sx={{ mb: 1 }}>
                Refresh Token Expiration
              </Typography>
              <TextField fullWidth value="30 days" InputProps={{ readOnly: true }} />
              <Typography variant="caption" color="text.secondary">
                30 days
              </Typography>
            </Grid>
            <Grid item xs={12}>
              <Typography variant="subtitle2" color="text.secondary" sx={{ mb: 1 }}>
                Authorization Code Expiration
              </Typography>
              <TextField fullWidth value="60 seconds" InputProps={{ readOnly: true }} />
              <Typography variant="caption" color="text.secondary">
                1 minute
              </Typography>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      <Card variant="outlined" sx={{ borderRadius: 3, mb: 3 }}>
        <CardContent>
          <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
            Advanced Settings
          </Typography>
          <Stack spacing={2}>
            {[
              { label: "Require PKCE", helper: "Enabled for Code Exchange", ok: true },
              { label: "Require Auth Time", helper: "Disabled", ok: false },
              { label: "Skip Consent Screen", helper: "Enabled", ok: true },
              { label: "Rotate Refresh Tokens", helper: "Issue new refresh token on each use", ok: true },
            ].map((item) => (
              <Paper
                key={item.label}
                variant="outlined"
                sx={{ p: 2, display: "flex", alignItems: "center", justifyContent: "space-between" }}
              >
                <Stack direction="row" spacing={1} alignItems="center">
                  {item.ok ? (
                    <CheckCircle size={18} color="#16a34a" />
                  ) : (
                    <AlertCircle size={18} color="#9ca3af" />
                  )}
                  <Typography fontWeight={600}>{item.label}</Typography>
                </Stack>
                <Typography variant="body2" color="text.secondary">
                  {item.helper}
                </Typography>
              </Paper>
            ))}
          </Stack>

          <Paper variant="outlined" sx={{ mt: 3, p: 2 }}>
            <Typography variant="subtitle2" color="text.secondary">
              Token Endpoint Auth Method
            </Typography>
            <Typography fontWeight={600}>Client Secret Post</Typography>
            <Divider sx={{ my: 2 }} />
            <Typography variant="subtitle2" color="text.secondary">
              CORS Origins
            </Typography>
            <Typography sx={{ fontFamily: "monospace" }}>None Configured</Typography>
          </Paper>
        </CardContent>
      </Card>

      <Card variant="outlined" sx={{ borderRadius: 3, mb: 3 }}>
        <CardContent>
          <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
            Security Assessment
          </Typography>
          <Paper variant="outlined" sx={{ p: 3, bgcolor: "#f0fdf4" }}>
            <Grid container spacing={2} alignItems="center">
              <Grid item xs={12} md={2}>
                <Box
                  sx={{
                    width: 64,
                    height: 64,
                    borderRadius: "50%",
                    bgcolor: "#16a34a",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#fff",
                    fontWeight: 700,
                    fontSize: 24,
                    mx: { xs: "auto", md: 0 },
                  }}
                >
                  A+
                </Box>
              </Grid>
              <Grid item xs={12} md={7}>
                <Typography fontWeight={700} sx={{ mb: 1 }}>
                  Security Score
                </Typography>
                <Grid container spacing={1}>
                  {[
                    "PKCE enabled for enhanced security",
                    "Secure token lifetime configuration",
                    "Refresh token rotation enabled",
                    "Apps HTTPS redirection URIs",
                  ].map((text) => (
                    <Grid item xs={12} md={6} key={text}>
                      <Stack direction="row" spacing={1} alignItems="center">
                        <CheckCircle size={16} color="#16a34a" />
                        <Typography variant="body2" color="text.secondary">
                          {text}
                        </Typography>
                      </Stack>
                    </Grid>
                  ))}
                </Grid>
              </Grid>
              <Grid item xs={12} md={3}>
                <Box sx={{ textAlign: { xs: "left", md: "right" } }}>
                  <Typography variant="h4" fontWeight={700} color="#16a34a">
                    5/5
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Best Practices
                  </Typography>
                </Box>
              </Grid>
            </Grid>
            <Box sx={{ mt: 2, display: "flex", alignItems: "center", gap: 2 }}>
              <Box sx={{ flex: 1 }}>
                <LinearProgress variant="determinate" value={100} />
              </Box>
              <Typography variant="body2" color="#16a34a" fontWeight={600}>
                0 Warnings
              </Typography>
            </Box>
          </Paper>
        </CardContent>
      </Card>

      <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <Button variant="outlined" startIcon={<ArrowLeft size={16} />}>
          Back to Configuration
        </Button>
        <Stack direction="row" spacing={2}>
          <Button variant="outlined">Save as Draft</Button>
          <Button variant="contained" color="warning" endIcon={<Check size={16} />}>
            Create Application
          </Button>
        </Stack>
      </Box>
    </Box>
  );
}
