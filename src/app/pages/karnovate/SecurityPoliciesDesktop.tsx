import { useState } from "react";
import { Link as RouterLink } from "react-router";
import {
  Activity,
  FileText,
  Shield,
  Server,
  ChevronDown,
  Lock,
  Smartphone,
  Clock,
  RotateCw,
  CheckCircle,
  Users,
} from "lucide-react";
import {
  Avatar,
  Box,
  Breadcrumbs,
  Button,
  Card,
  CardContent,
  Checkbox,
  Chip,
  Divider,
  FormControlLabel,
  Link,
  Stack,
  Switch,
  TextField,
  Typography,
} from "@mui/material";

export function SecurityPoliciesDesktop() {
  const [passwordMinLength, setPasswordMinLength] = useState(12);
  const [passwordExpiry, setPasswordExpiry] = useState(90);
  const [sessionTimeout, setSessionTimeout] = useState(120);
  const [maxSessions, setMaxSessions] = useState(3);
  const [mfaEnabled, setMfaEnabled] = useState(true);

  return (
    <Box sx={{ display: "flex", minHeight: "100vh", bgcolor: "#F8FAFC" }}>
      <Box sx={{ width: 280, bgcolor: "#0F172A", color: "#E2E8F0", display: "flex", flexDirection: "column" }}>
        <Box sx={{ p: 3, borderBottom: "1px solid #1E293B" }}>
          <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
            <Box sx={{ width: 40, height: 40, bgcolor: "#F97316", borderRadius: 2, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Typography fontWeight={700} color="#FFFFFF">K</Typography>
            </Box>
            <Box>
              <Typography fontWeight={700} color="#FFFFFF">Karnovate</Typography>
              <Typography variant="caption" color="#94A3B8">Enterprise Suite</Typography>
            </Box>
          </Stack>
          <Stack direction="row" spacing={1} alignItems="center" sx={{ px: 2, py: 1, bgcolor: "rgba(34,197,94,0.15)", borderRadius: 2 }}>
            <Box sx={{ width: 8, height: 8, bgcolor: "#22C55E", borderRadius: "50%" }} />
            <Typography variant="body2" color="#86EFAC">Production</Typography>
          </Stack>
        </Box>

        <Box sx={{ p: 3, borderBottom: "1px solid #1E293B" }}>
          <Stack direction="row" spacing={2} alignItems="center">
            <Avatar sx={{ bgcolor: "#F97316", width: 32, height: 32, fontSize: 14 }}>IA</Avatar>
            <Box sx={{ flex: 1 }}>
              <Typography fontWeight={600} color="#FFFFFF" variant="body2">IAM Admin</Typography>
              <Typography variant="caption" color="#94A3B8">Identity & Access</Typography>
            </Box>
            <ChevronDown size={16} />
          </Stack>
        </Box>

        <Box sx={{ flex: 1, py: 2 }}>
          <Box component={RouterLink} to="/karnovate" sx={{ px: 3, py: 1.5, color: "#E2E8F0", display: "flex", alignItems: "center", gap: 1.5, textDecoration: "none", "&:hover": { bgcolor: "#1E293B" } }}>
            <Activity size={18} />
            <Typography variant="body2">Dashboard</Typography>
          </Box>

          <Typography variant="caption" color="#64748B" fontWeight={700} sx={{ px: 3, pt: 3, pb: 1, letterSpacing: 1 }}>
            CORE MANAGEMENT
          </Typography>
          <Box component={RouterLink} to="/karnovate/tenants" sx={{ px: 3, py: 1.5, color: "#E2E8F0", display: "flex", alignItems: "center", gap: 1.5, textDecoration: "none", "&:hover": { bgcolor: "#1E293B" } }}>
            <Server size={18} />
            <Typography variant="body2">Tenants</Typography>
          </Box>

          <Typography variant="caption" color="#64748B" fontWeight={700} sx={{ px: 3, pt: 3, pb: 1, letterSpacing: 1 }}>
            SECURITY
          </Typography>
          <Box component={RouterLink} to="/karnovate/security" sx={{ px: 3, py: 1.5, color: "#FFFFFF", display: "flex", alignItems: "center", gap: 1.5, textDecoration: "none", bgcolor: "#1E293B", borderLeft: "3px solid #F97316" }}>
            <Shield size={18} />
            <Typography variant="body2">Security Policies</Typography>
            <Chip label="!" size="small" sx={{ ml: "auto", bgcolor: "#EAB308", color: "#FFFFFF", fontWeight: 700 }} />
          </Box>
          <Box component={RouterLink} to="/karnovate/audit" sx={{ px: 3, py: 1.5, color: "#E2E8F0", display: "flex", alignItems: "center", gap: 1.5, textDecoration: "none", "&:hover": { bgcolor: "#1E293B" } }}>
            <FileText size={18} />
            <Typography variant="body2">Audit Logs</Typography>
            <Box sx={{ width: 8, height: 8, bgcolor: "#EF4444", borderRadius: "50%", ml: "auto" }} />
          </Box>
        </Box>

        <Divider sx={{ borderColor: "#1E293B" }} />
        <Box sx={{ p: 3 }}>
          <Stack direction="row" spacing={2} alignItems="center">
            <Avatar src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop" sx={{ width: 40, height: 40 }} />
            <Box sx={{ flex: 1 }}>
              <Typography fontWeight={600} color="#FFFFFF" variant="body2">Michael Chen</Typography>
              <Typography variant="caption" color="#94A3B8">Super Admin</Typography>
            </Box>
          </Stack>
        </Box>
      </Box>

      <Box sx={{ flex: 1, display: "flex", flexDirection: "column" }}>
        <Box sx={{ bgcolor: "#FFFFFF", borderBottom: "1px solid #E5E7EB", px: 4, py: 3 }}>
          <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }} justifyContent="space-between">
            <Box>
              <Typography variant="h5" fontWeight={700} color="#111827">Security Policies</Typography>
              <Breadcrumbs sx={{ color: "#6B7280", mt: 0.5 }}>
                <Link component={RouterLink} to="/" underline="hover" color="#2563EB">Home</Link>
                <Link component={RouterLink} to="/karnovate" underline="hover" color="#2563EB">IAM</Link>
                <Typography color="#111827">Security Policies</Typography>
              </Breadcrumbs>
            </Box>
            <Stack direction="row" spacing={2} alignItems="center">
              <Typography variant="body2" color="#6B7280">Last modified: Dec 15, 2024 at 2:30 PM</Typography>
              <Chip label="All Policies Active" size="small" sx={{ bgcolor: "#DCFCE7", color: "#166534", fontWeight: 600 }} />
            </Stack>
          </Stack>
        </Box>

        <Box sx={{ display: "flex" }}>
          <Box sx={{ flex: 1, p: 4 }}>
            <Card sx={{ borderRadius: 2, border: "1px solid #E5E7EB", mb: 3 }}>
              <CardContent>
                <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
                  <Stack direction="row" spacing={2} alignItems="center">
                    <Box sx={{ width: 40, height: 40, bgcolor: "#DBEAFE", borderRadius: 2, display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <Lock size={18} color="#2563EB" />
                    </Box>
                    <Box>
                      <Typography fontWeight={700} color="#111827">Password Policy</Typography>
                      <Typography variant="body2" color="#6B7280">Configure password strength requirements</Typography>
                    </Box>
                  </Stack>
                  <Switch checked />
                </Stack>

                <Stack direction={{ xs: "column", md: "row" }} spacing={3} sx={{ mb: 2 }}>
                  <TextField
                    label="Minimum Length"
                    type="number"
                    value={passwordMinLength}
                    onChange={(e) => setPasswordMinLength(Number(e.target.value))}
                    fullWidth
                  />
                  <TextField
                    label="Password Expiry (Days)"
                    type="number"
                    value={passwordExpiry}
                    onChange={(e) => setPasswordExpiry(Number(e.target.value))}
                    fullWidth
                  />
                </Stack>

                <Stack direction={{ xs: "column", md: "row" }} spacing={2}>
                  <FormControlLabel control={<Checkbox defaultChecked />} label="Require uppercase letters" />
                  <FormControlLabel control={<Checkbox defaultChecked />} label="Require lowercase letters" />
                  <FormControlLabel control={<Checkbox defaultChecked />} label="Require numbers" />
                  <FormControlLabel control={<Checkbox defaultChecked />} label="Require special characters" />
                </Stack>
              </CardContent>
            </Card>

            <Card sx={{ borderRadius: 2, border: "1px solid #E5E7EB", mb: 3 }}>
              <CardContent>
                <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
                  <Stack direction="row" spacing={2} alignItems="center">
                    <Box sx={{ width: 40, height: 40, bgcolor: "#FFEDD5", borderRadius: 2, display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <Smartphone size={18} color="#EA580C" />
                    </Box>
                    <Box>
                      <Typography fontWeight={700} color="#111827">Multi-Factor Authentication</Typography>
                      <Typography variant="body2" color="#6B7280">Configure MFA requirements and methods</Typography>
                    </Box>
                  </Stack>
                  <Switch checked={mfaEnabled} onChange={(e) => setMfaEnabled(e.target.checked)} />
                </Stack>

                <Stack direction={{ xs: "column", md: "row" }} spacing={2} sx={{ mb: 2 }}>
                  <FormControlLabel control={<Checkbox defaultChecked />} label="SMS" />
                  <FormControlLabel control={<Checkbox defaultChecked />} label="Authenticator App" />
                  <FormControlLabel control={<Checkbox />} label="Email" />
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
                <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
                  <Stack direction="row" spacing={2} alignItems="center">
                    <Box sx={{ width: 40, height: 40, bgcolor: "#EDE9FE", borderRadius: 2, display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <Clock size={18} color="#7C3AED" />
                    </Box>
                    <Box>
                      <Typography fontWeight={700} color="#111827">Session Policy</Typography>
                      <Typography variant="body2" color="#6B7280">Configure session timeout and behavior</Typography>
                    </Box>
                  </Stack>
                  <Switch checked />
                </Stack>

                <Stack direction={{ xs: "column", md: "row" }} spacing={3} sx={{ mb: 2 }}>
                  <TextField
                    label="Session Timeout (Minutes)"
                    type="number"
                    value={sessionTimeout}
                    onChange={(e) => setSessionTimeout(Number(e.target.value))}
                    fullWidth
                  />
                  <TextField
                    label="Max Concurrent Sessions"
                    type="number"
                    value={maxSessions}
                    onChange={(e) => setMaxSessions(Number(e.target.value))}
                    fullWidth
                  />
                </Stack>

                <Stack spacing={1}>
                  <FormControlLabel control={<Checkbox defaultChecked />} label="Force logout on browser close" />
                  <FormControlLabel control={<Checkbox />} label="Remember device for 30 days" />
                  <FormControlLabel control={<Checkbox defaultChecked />} label="Lock account after 5 failed attempts" />
                </Stack>
              </CardContent>
            </Card>
          </Box>

          <Box sx={{ width: 360, p: 4, bgcolor: "#FFFFFF", borderLeft: "1px solid #E5E7EB" }}>
            <Typography fontWeight={700} color="#111827" sx={{ mb: 3 }}>Policy Impact Preview</Typography>

            <Card sx={{ borderRadius: 2, border: "1px solid #BFDBFE", bgcolor: "#EFF6FF", mb: 2 }}>
              <CardContent>
                <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1 }}>
                  <Users size={16} color="#2563EB" />
                  <Typography variant="body2" fontWeight={700} color="#1E3A8A">Affected Users</Typography>
                </Stack>
                <Typography variant="h4" fontWeight={700} color="#2563EB">247</Typography>
                <Typography variant="caption" color="#1E40AF">All active users</Typography>
              </CardContent>
            </Card>

            <Card sx={{ borderRadius: 2, border: "1px solid #FED7AA", bgcolor: "#FFF7ED", mb: 2 }}>
              <CardContent>
                <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1 }}>
                  <Shield size={16} color="#EA580C" />
                  <Typography variant="body2" fontWeight={700} color="#9A3412">Security Score</Typography>
                </Stack>
                <Typography variant="h4" fontWeight={700} color="#EA580C">92%</Typography>
                <Typography variant="caption" color="#9A3412">High security level</Typography>
              </CardContent>
            </Card>

            <Card sx={{ borderRadius: 2, border: "1px solid #BBF7D0", bgcolor: "#F0FDF4", mb: 2 }}>
              <CardContent>
                <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1 }}>
                  <CheckCircle size={16} color="#16A34A" />
                  <Typography variant="body2" fontWeight={700} color="#166534">Compliance</Typography>
                </Stack>
                <Stack spacing={1}>
                  {['SOC 2', 'ISO 27001', 'GDPR'].map((item) => (
                    <Stack key={item} direction="row" spacing={1} alignItems="center">
                      <CheckCircle size={14} color="#16A34A" />
                      <Typography variant="caption" color="#166534">{item}</Typography>
                    </Stack>
                  ))}
                </Stack>
              </CardContent>
            </Card>

            <Card sx={{ borderRadius: 2, border: "1px solid #E5E7EB", bgcolor: "#F9FAFB", mb: 2 }}>
              <CardContent>
                <Typography fontWeight={700} color="#111827" sx={{ mb: 2 }}>Policy Summary</Typography>
                {['Password Policy', 'MFA Policy', 'Session Policy'].map((item) => (
                  <Stack key={item} direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1 }}>
                    <Typography variant="body2" color="#6B7280">{item}</Typography>
                    <Chip label="Active" size="small" sx={{ bgcolor: "#DCFCE7", color: "#166534", fontWeight: 600 }} />
                  </Stack>
                ))}
              </CardContent>
            </Card>

            <Stack spacing={2}>
              <Button variant="contained" startIcon={<Lock size={16} />} sx={{ bgcolor: "#2563EB", "&:hover": { bgcolor: "#1D4ED8" } }}>
                Save Changes
              </Button>
              <Button variant="outlined" startIcon={<RotateCw size={16} />}>
                Reset to Default
              </Button>
            </Stack>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
