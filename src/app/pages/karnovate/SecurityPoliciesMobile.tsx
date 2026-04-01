import { useState } from "react";
import { Menu, Lock, Smartphone, Clock, Shield, User, CheckCircle } from "lucide-react";
import {
  Box,
  Button,
  Card,
  CardContent,
  Checkbox,
  Chip,
  FormControlLabel,
  IconButton,
  Stack,
  Switch,
  TextField,
  Typography,
} from "@mui/material";

export function SecurityPoliciesMobile() {
  const [passwordMinLength, setPasswordMinLength] = useState(12);
  const [passwordExpiry, setPasswordExpiry] = useState(90);
  const [sessionTimeout, setSessionTimeout] = useState(120);
  const [maxSessions, setMaxSessions] = useState(3);

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#F8FAFC", display: "flex", flexDirection: "column" }}>
      <Box sx={{ bgcolor: "#FFFFFF", borderBottom: "1px solid #E5E7EB" }}>
        <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ px: 2, py: 1.5 }}>
          <IconButton>
            <Menu size={20} />
          </IconButton>
          <Stack direction="row" spacing={1} alignItems="center">
            <Box sx={{ width: 8, height: 8, bgcolor: "#22C55E", borderRadius: "50%" }} />
            <Typography fontWeight={600} color="#111827">Security Policies</Typography>
          </Stack>
          <Box sx={{ width: 40 }} />
        </Stack>
      </Box>

      <Box sx={{ bgcolor: "#FFFFFF", borderBottom: "1px solid #E5E7EB", p: 2 }}>
        <Stack direction="row" spacing={1}>
          <Card sx={{ flex: 1, borderRadius: 2, border: "1px solid #BFDBFE", bgcolor: "#EFF6FF" }}>
            <CardContent sx={{ p: 2 }}>
              <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1 }}>
                <User size={14} color="#2563EB" />
                <Typography variant="caption" fontWeight={600} color="#1E3A8A">Affected Users</Typography>
              </Stack>
              <Typography variant="h6" fontWeight={700} color="#2563EB">247</Typography>
              <Typography variant="caption" color="#1E40AF">All active users</Typography>
            </CardContent>
          </Card>

          <Card sx={{ flex: 1, borderRadius: 2, border: "1px solid #FED7AA", bgcolor: "#FFF7ED" }}>
            <CardContent sx={{ p: 2 }}>
              <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1 }}>
                <Shield size={14} color="#EA580C" />
                <Typography variant="caption" fontWeight={600} color="#9A3412">Security Score</Typography>
              </Stack>
              <Typography variant="h6" fontWeight={700} color="#EA580C">92%</Typography>
              <Typography variant="caption" color="#9A3412">High security level</Typography>
            </CardContent>
          </Card>

          <Card sx={{ flex: 1, borderRadius: 2, border: "1px solid #BBF7D0", bgcolor: "#F0FDF4" }}>
            <CardContent sx={{ p: 2 }}>
              <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1 }}>
                <CheckCircle size={14} color="#16A34A" />
                <Typography variant="caption" fontWeight={600} color="#166534">Compliance</Typography>
              </Stack>
              <Stack spacing={0.5}>
                {['SOC 2', 'ISO 27001', 'GDPR'].map((item) => (
                  <Typography key={item} variant="caption" color="#166534">{item}</Typography>
                ))}
              </Stack>
            </CardContent>
          </Card>
        </Stack>
      </Box>

      <Box sx={{ flex: 1, p: 2 }}>
        <Stack spacing={2}>
          <Card sx={{ borderRadius: 2, border: "1px solid #E5E7EB" }}>
            <CardContent>
              <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
                <Stack direction="row" spacing={2} alignItems="center">
                  <Box sx={{ width: 40, height: 40, bgcolor: "#DBEAFE", borderRadius: 2, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Lock size={18} color="#2563EB" />
                  </Box>
                  <Box>
                    <Typography fontWeight={700} color="#111827">Password Policy</Typography>
                    <Typography variant="caption" color="#6B7280">Configure password strength requirements</Typography>
                  </Box>
                </Stack>
                <Switch checked />
              </Stack>

              <Stack spacing={2}>
                <TextField
                  label="Minimum Length"
                  value={passwordMinLength}
                  onChange={(e) => setPasswordMinLength(Number(e.target.value))}
                  type="number"
                  fullWidth
                />
                <TextField
                  label="Password Expiry (Days)"
                  value={passwordExpiry}
                  onChange={(e) => setPasswordExpiry(Number(e.target.value))}
                  type="number"
                  fullWidth
                />
                <FormControlLabel control={<Checkbox defaultChecked />} label="Require uppercase letters" />
                <FormControlLabel control={<Checkbox defaultChecked />} label="Require lowercase letters" />
                <FormControlLabel control={<Checkbox defaultChecked />} label="Require numbers" />
                <FormControlLabel control={<Checkbox defaultChecked />} label="Require special characters" />
              </Stack>
            </CardContent>
          </Card>

          <Card sx={{ borderRadius: 2, border: "1px solid #E5E7EB" }}>
            <CardContent>
              <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
                <Stack direction="row" spacing={2} alignItems="center">
                  <Box sx={{ width: 40, height: 40, bgcolor: "#FFEDD5", borderRadius: 2, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Smartphone size={18} color="#EA580C" />
                  </Box>
                  <Box>
                    <Typography fontWeight={700} color="#111827">Multi-Factor Authentication</Typography>
                    <Typography variant="caption" color="#6B7280">Configure MFA requirements and methods</Typography>
                  </Box>
                </Stack>
                <Switch checked />
              </Stack>

              <Typography variant="body2" fontWeight={600} color="#374151" sx={{ mb: 1 }}>
                Methods Allowed
              </Typography>
              <Stack spacing={1} sx={{ mb: 2 }}>
                <Card variant="outlined" sx={{ borderRadius: 2 }}>
                  <CardContent sx={{ py: 1.5 }}>
                    <FormControlLabel control={<Checkbox defaultChecked />} label="SMS" />
                    <Typography variant="caption" color="#6B7280">Text message verification</Typography>
                  </CardContent>
                </Card>
                <Card variant="outlined" sx={{ borderRadius: 2 }}>
                  <CardContent sx={{ py: 1.5 }}>
                    <FormControlLabel control={<Checkbox defaultChecked />} label="Authenticator App" />
                    <Typography variant="caption" color="#6B7280">TOTP-based authentication</Typography>
                  </CardContent>
                </Card>
                <Card variant="outlined" sx={{ borderRadius: 2 }}>
                  <CardContent sx={{ py: 1.5 }}>
                    <FormControlLabel control={<Checkbox />} label="Email" />
                    <Typography variant="caption" color="#6B7280">Email-based verification</Typography>
                  </CardContent>
                </Card>
              </Stack>

              <Typography variant="body2" fontWeight={600} color="#374151" sx={{ mb: 1 }}>
                MFA Required For
              </Typography>
              <Stack spacing={1}>
                <FormControlLabel control={<Checkbox defaultChecked />} label="All admin users" />
                <FormControlLabel control={<Checkbox />} label="All users" />
                <FormControlLabel control={<Checkbox />} label="High-privilege roles only" />
              </Stack>
            </CardContent>
          </Card>

          <Card sx={{ borderRadius: 2, border: "1px solid #E5E7EB" }}>
            <CardContent>
              <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
                <Stack direction="row" spacing={2} alignItems="center">
                  <Box sx={{ width: 40, height: 40, bgcolor: "#EDE9FE", borderRadius: 2, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Clock size={18} color="#7C3AED" />
                  </Box>
                  <Box>
                    <Typography fontWeight={700} color="#111827">Session Policy</Typography>
                    <Typography variant="caption" color="#6B7280">Configure session timeout and behavior</Typography>
                  </Box>
                </Stack>
                <Switch checked />
              </Stack>

              <Stack spacing={2}>
                <TextField
                  label="Session Timeout (Minutes)"
                  value={sessionTimeout}
                  onChange={(e) => setSessionTimeout(Number(e.target.value))}
                  type="number"
                  fullWidth
                />
                <TextField
                  label="Max Concurrent Sessions"
                  value={maxSessions}
                  onChange={(e) => setMaxSessions(Number(e.target.value))}
                  type="number"
                  fullWidth
                />
                <FormControlLabel control={<Checkbox defaultChecked />} label="Force logout on browser close" />
                <FormControlLabel control={<Checkbox />} label="Remember device for 30 days" />
                <FormControlLabel control={<Checkbox defaultChecked />} label="Lock account after 5 failed attempts" />
              </Stack>
            </CardContent>
          </Card>
        </Stack>
      </Box>

      <Box sx={{ bgcolor: "#FFFFFF", borderTop: "1px solid #E5E7EB", p: 2 }}>
        <Stack spacing={1}>
          <Button variant="contained" sx={{ bgcolor: "#2563EB", "&:hover": { bgcolor: "#1D4ED8" } }}>
            Save Changes
          </Button>
          <Button variant="outlined">Reset to Default</Button>
        </Stack>
      </Box>
    </Box>
  );
}
