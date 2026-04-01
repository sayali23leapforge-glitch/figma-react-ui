import { Link } from "react-router";
import { useState } from "react";
import {
  Box,
  Button,
  Chip,
  Checkbox,
  Grid,
  Paper,
  Radio,
  RadioGroup,
  FormControlLabel,
  Slider,
  Stack,
  TextField,
  Typography,
} from "@mui/material";

export function EditPasswordPolicyRules() {
  const [minLength, setMinLength] = useState(12);
  const [maxLength, setMaxLength] = useState(64);

  return (
    <Box sx={{ p: 4 }}>
      <Stack direction={{ xs: "column", md: "row" }} spacing={2} justifyContent="space-between" sx={{ mb: 3 }}>
        <Box>
          <Typography variant="h5" fontWeight={700}>
            Edit Password Policy Rules
          </Typography>
          <Stack direction="row" spacing={1} sx={{ mt: 0.5 }} alignItems="center">
            <Typography component={Link} to="/karnovate/security-alerts-page" style={{ textDecoration: "none", color: "#1976d2" }}>
              Security Policies
            </Typography>
            <Typography color="text.secondary">/</Typography>
            <Typography component={Link} to="/karnovate/security-alerts-page" style={{ textDecoration: "none", color: "#1976d2" }}>
              Password Policy
            </Typography>
            <Typography color="text.secondary">/</Typography>
            <Typography color="text.primary">Edit Rules</Typography>
          </Stack>
        </Box>
        <Stack direction="row" spacing={1.5}>
          <Button variant="outlined">✖ Cancel</Button>
          <Button variant="contained" color="warning">
            Preview Changes
          </Button>
          <Button variant="contained">Save Rules</Button>
        </Stack>
      </Stack>

      <Paper variant="outlined" sx={{ p: 2, borderRadius: 3, bgcolor: "warning.light", mb: 3 }}>
        <Stack direction="row" spacing={2}>
          <Box>✏️</Box>
          <Box>
            <Typography fontWeight={700}>Editing Password Policy Rules</Typography>
            <Typography variant="body2" color="text.secondary">
              Changes will affect 247 users. Preview impact before applying.
            </Typography>
          </Box>
        </Stack>
      </Paper>

      <Paper variant="outlined" sx={{ p: 3, borderRadius: 3 }}>
        <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
          <Box>
            <Typography variant="h6" fontWeight={700}>
              Password Rule Configuration
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Modify password complexity and security requirements
            </Typography>
          </Box>
          <Chip label="● Editing Mode" color="warning" />
        </Stack>

        <Stack spacing={4}>
          <Box>
            <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 2 }}>
              <Typography color="primary.main">🔧</Typography>
              <Typography fontWeight={700}>Length Requirements</Typography>
              <Chip size="small" label="Modified" color="info" />
            </Stack>
            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <Typography variant="body2" fontWeight={600} sx={{ mb: 1 }}>
                  Minimum Length
                </Typography>
                <Slider value={minLength} min={6} max={32} onChange={(_, value) => setMinLength(value as number)} />
                <Stack direction="row" justifyContent="space-between">
                  <Typography variant="caption">6</Typography>
                  <Typography variant="caption" color="primary.main" fontWeight={700}>
                    {minLength}
                  </Typography>
                  <Typography variant="caption">32</Typography>
                </Stack>
                <Paper variant="outlined" sx={{ p: 2, borderRadius: 2, bgcolor: "info.light", mt: 1 }}>
                  <Typography fontWeight={700}>{minLength} characters</Typography>
                  <Typography variant="body2" color="text.secondary">
                    Current: 6 characters
                  </Typography>
                </Paper>
              </Grid>
              <Grid item xs={12} md={6}>
                <Typography variant="body2" fontWeight={600} sx={{ mb: 1 }}>
                  Maximum Length
                </Typography>
                <Slider value={maxLength} min={32} max={256} onChange={(_, value) => setMaxLength(value as number)} />
                <Stack direction="row" justifyContent="space-between">
                  <Typography variant="caption">32</Typography>
                  <Typography variant="caption" color="secondary.main" fontWeight={700}>
                    {maxLength}
                  </Typography>
                  <Typography variant="caption">256</Typography>
                </Stack>
                <Paper variant="outlined" sx={{ p: 2, borderRadius: 2, bgcolor: "secondary.light", mt: 1 }}>
                  <Typography fontWeight={700}>{maxLength} characters</Typography>
                  <Typography variant="body2" color="text.secondary">
                    Current: 128 characters
                  </Typography>
                </Paper>
              </Grid>
            </Grid>
          </Box>

          <Box sx={{ pt: 2, borderTop: "1px solid", borderColor: "grey.200" }}>
            <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 2 }}>
              <Typography color="success.main">⚠️</Typography>
              <Typography fontWeight={700}>Character Type Requirements</Typography>
              <Chip size="small" label="Modified" color="success" />
            </Stack>
            <Grid container spacing={2}>
              {[
                { label: "Uppercase Letters", color: "primary.light", defaultValue: 2 },
                { label: "Numbers", color: "success.light", defaultValue: 2 },
                { label: "Lowercase Letters", color: "secondary.light", defaultValue: 1 },
                { label: "Special Characters", color: "error.light", defaultValue: 1 },
              ].map((item) => (
                <Grid item xs={12} md={6} key={item.label}>
                  <Paper variant="outlined" sx={{ p: 2, borderRadius: 2, bgcolor: item.color }}>
                    <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1 }}>
                      <Typography fontWeight={700}>{item.label}</Typography>
                      <TextField type="number" defaultValue={item.defaultValue} size="small" sx={{ width: 80 }} />
                    </Stack>
                    <FormControlLabel control={<Checkbox defaultChecked />} label="Enabled" />
                  </Paper>
                </Grid>
              ))}
            </Grid>
          </Box>

          <Box sx={{ pt: 2, borderTop: "1px solid", borderColor: "grey.200" }}>
            <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 2 }}>
              <Typography color="warning.main">🔒</Typography>
              <Typography fontWeight={700}>Security & Expiration Rules</Typography>
            </Stack>
            <Grid container spacing={3}>
              <Grid item xs={12} md={6}>
                <Typography variant="body2" fontWeight={600} sx={{ mb: 1 }}>
                  Password Expiration
                </Typography>
                <RadioGroup defaultValue="60">
                  {["30", "60", "90", "never"].map((val) => (
                    <FormControlLabel key={val} value={val} control={<Radio />} label={val === "never" ? "Never expires" : `${val} days`} />
                  ))}
                </RadioGroup>
              </Grid>
              <Grid item xs={12} md={6}>
                <Typography variant="body2" fontWeight={600} sx={{ mb: 1 }}>
                  Account Lockout Policy
                </Typography>
                <Stack spacing={2}>
                  <TextField label="Failed attempts before lockout" type="number" defaultValue="3" fullWidth />
                  <TextField label="Lockout duration" defaultValue="1 hour" fullWidth />
                </Stack>
              </Grid>
            </Grid>
          </Box>

          <Box sx={{ pt: 2, borderTop: "1px solid", borderColor: "grey.200" }}>
            <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 2 }}>
              <Typography color="warning.main">⚠️</Typography>
              <Typography fontWeight={700}>Rule Validation & Impact</Typography>
            </Stack>
            <Grid container spacing={2}>
              {[
                { label: "Non-Compliant Passwords", value: "156", color: "error.light" },
                { label: "Partially Compliant", value: "67", color: "warning.light" },
                { label: "Fully Compliant", value: "24", color: "success.light" },
              ].map((card) => (
                <Grid item xs={12} md={4} key={card.label}>
                  <Paper variant="outlined" sx={{ p: 2, borderRadius: 2, bgcolor: card.color }}>
                    <Typography variant="body2">{card.label}</Typography>
                    <Typography variant="h4" fontWeight={700}>
                      {card.value}
                    </Typography>
                  </Paper>
                </Grid>
              ))}
            </Grid>
          </Box>

          <Stack direction="row" spacing={2}>
            <Button variant="contained" color="inherit">
              Reset to Defaults
            </Button>
            <Button component={Link} to="/karnovate/password-policy-saved" variant="contained" color="warning" fullWidth>
              Preview Impact
            </Button>
            <Button component={Link} to="/karnovate/password-policy-saved" variant="contained" fullWidth>
              Save Rules
            </Button>
          </Stack>
        </Stack>
      </Paper>
    </Box>
  );
}
