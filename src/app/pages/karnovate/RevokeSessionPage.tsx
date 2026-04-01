import { ArrowLeft, Chrome, MapPin, Clock, Shield, AlertTriangle, Bell } from "lucide-react";
import {
  Avatar,
  Badge,
  Box,
  Breadcrumbs,
  Button,
  Card,
  CardContent,
  Checkbox,
  Chip,
  IconButton,
  Link,
  Radio,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { Link as RouterLink } from "react-router";

export function RevokeSessionPage() {
  const sessionDetails = {
    sessionId: "sess_7x9k2h4glqhr",
    user: {
      name: "Unknown User",
      email: "unknown@suspicious.com",
      avatar: "https://i.pravatar.cc/150?img=60",
      flagged: true,
    },
    started: "3 hours ago",
    duration: "3h 27m",
    browser: "Chrome 120",
    os: "Windows 11",
    location: "Moscow, Russia",
    ip: "185.220.101.43",
    riskLevel: "High Risk",
  };

  const securityAlerts = [
    {
      id: 1,
      icon: MapPin,
      title: "Unusual Geographic Location",
      description: "Login from Russia - outside normal user pattern",
      severity: "High",
      severityColor: "#B91C1C",
      severityBg: "#FEE2E2",
    },
    {
      id: 2,
      icon: Clock,
      title: "Unusual Login Time",
      description: "Session started at 3:42 AM - outside normal hours",
      severity: "Medium",
      severityColor: "#854D0E",
      severityBg: "#FEF9C3",
    },
    {
      id: 3,
      icon: Shield,
      title: "Anonymous Network",
      description: "Connection through VPN/Tor network detected",
      severity: "High",
      severityColor: "#B91C1C",
      severityBg: "#FEE2E2",
    },
  ];

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#F9FAFB" }}>
      <Box sx={{ bgcolor: "#FFFFFF", borderBottom: "1px solid #E5E7EB", px: 4, py: 3 }}>
        <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }} justifyContent="space-between" sx={{ mb: 2 }}>
          <Link component={RouterLink} to="/karnovate/sessions" underline="hover" color="#2563EB" sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <ArrowLeft size={16} />
            Back to Sessions
          </Link>
          <Badge badgeContent={3} color="error">
            <IconButton sx={{ border: "1px solid #E5E7EB" }}>
              <Bell size={18} />
            </IconButton>
          </Badge>
        </Stack>

        <Box>
          <Typography variant="h4" fontWeight={700} color="#111827">
            Revoke Session
          </Typography>
          <Breadcrumbs sx={{ mt: 1, color: "#6B7280" }}>
            <Link component={RouterLink} to="/karnovate" underline="hover" color="inherit">
              Home
            </Link>
            <Link component={RouterLink} to="/karnovate/security" underline="hover" color="inherit">
              Security
            </Link>
            <Typography color="#111827">Revoke Session</Typography>
          </Breadcrumbs>
        </Box>
      </Box>

      <Box sx={{ maxWidth: 900, mx: "auto", px: 4, py: 4 }}>
        <Card sx={{ borderRadius: 3, border: "1px solid #FECACA", bgcolor: "#FEF2F2", mb: 3 }}>
          <CardContent>
            <Stack direction="row" spacing={2} alignItems="flex-start">
              <AlertTriangle size={20} color="#DC2626" />
              <Box>
                <Typography fontWeight={700} color="#7F1D1D">
                  Session Revocation Confirmation
                </Typography>
                <Typography variant="body2" color="#991B1B">
                  You are about to revoke an active user session. This action cannot be undone.
                </Typography>
              </Box>
            </Stack>
          </CardContent>
        </Card>

        <Card sx={{ borderRadius: 3, border: "1px solid #E5E7EB", mb: 3 }}>
          <CardContent>
            <Typography fontWeight={700} color="#111827" sx={{ mb: 2 }}>
              Session Details
            </Typography>
            <Stack direction={{ xs: "column", md: "row" }} spacing={3} alignItems="flex-start" sx={{ mb: 3 }}>
              <Avatar src={sessionDetails.user.avatar} sx={{ width: 64, height: 64 }} />
              <Box sx={{ flex: 1 }}>
                <Typography fontWeight={700} color="#111827">
                  {sessionDetails.user.name}
                </Typography>
                <Typography variant="body2" color="#6B7280">
                  {sessionDetails.user.email}
                </Typography>
                {sessionDetails.user.flagged && (
                  <Chip label="Flagged Account" size="small" sx={{ bgcolor: "#FEE2E2", color: "#B91C1C", fontWeight: 600, mt: 1 }} />
                )}
              </Box>
              <Box sx={{ textAlign: "right" }}>
                <Typography variant="caption" color="#6B7280">
                  Session ID
                </Typography>
                <Typography variant="body2" fontFamily="monospace" color="#111827">
                  {sessionDetails.sessionId}
                </Typography>
                <Typography variant="caption" color="#6B7280" sx={{ display: "block", mt: 1 }}>
                  Started
                </Typography>
                <Typography variant="body2" fontWeight={600} color="#111827">
                  {sessionDetails.started}
                </Typography>
                <Typography variant="caption" color="#6B7280" sx={{ display: "block", mt: 1 }}>
                  Duration
                </Typography>
                <Typography variant="body2" fontWeight={600} color="#111827">
                  {sessionDetails.duration}
                </Typography>
              </Box>
            </Stack>

            <Stack direction={{ xs: "column", md: "row" }} spacing={2}>
              <Card sx={{ flex: 1, bgcolor: "#EFF6FF", borderRadius: 2 }}>
                <CardContent>
                  <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1 }}>
                    <Chrome size={18} color="#2563EB" />
                    <Typography fontWeight={600} color="#111827">
                      {sessionDetails.browser}
                    </Typography>
                  </Stack>
                  <Typography variant="caption" color="#6B7280">
                    {sessionDetails.os}
                  </Typography>
                </CardContent>
              </Card>
              <Card sx={{ flex: 1, bgcolor: "#FEF2F2", borderRadius: 2 }}>
                <CardContent>
                  <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1 }}>
                    <MapPin size={18} color="#DC2626" />
                    <Typography fontWeight={600} color="#111827">
                      {sessionDetails.location}
                    </Typography>
                  </Stack>
                  <Typography variant="caption" color="#6B7280">
                    {sessionDetails.ip}
                  </Typography>
                </CardContent>
              </Card>
              <Card sx={{ flex: 1, bgcolor: "#FFF7ED", borderRadius: 2 }}>
                <CardContent>
                  <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1 }}>
                    <Shield size={18} color="#EA580C" />
                    <Typography fontWeight={600} color="#111827">
                      {sessionDetails.riskLevel}
                    </Typography>
                  </Stack>
                  <Typography variant="caption" color="#6B7280">
                    Multiple alerts
                  </Typography>
                </CardContent>
              </Card>
            </Stack>
          </CardContent>
        </Card>

        <Card sx={{ borderRadius: 3, border: "1px solid #E5E7EB", mb: 3 }}>
          <CardContent>
            <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 2 }}>
              <AlertTriangle size={18} color="#DC2626" />
              <Typography fontWeight={700} color="#111827">
                Security Alerts
              </Typography>
            </Stack>
            <Stack spacing={2}>
              {securityAlerts.map((alert) => {
                const Icon = alert.icon;
                return (
                  <Card key={alert.id} sx={{ bgcolor: alert.severityBg, borderRadius: 2, border: "1px solid #FECACA" }}>
                    <CardContent>
                      <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }} justifyContent="space-between">
                        <Stack direction="row" spacing={2} alignItems="flex-start">
                          <Box sx={{ bgcolor: "#FFFFFF", p: 1, borderRadius: 2 }}>
                            <Icon size={16} color="#DC2626" />
                          </Box>
                          <Box>
                            <Typography fontWeight={600} color="#111827">
                              {alert.title}
                            </Typography>
                            <Typography variant="body2" color="#6B7280">
                              {alert.description}
                            </Typography>
                          </Box>
                        </Stack>
                        <Chip label={alert.severity} size="small" sx={{ bgcolor: alert.severityBg, color: alert.severityColor, fontWeight: 600 }} />
                      </Stack>
                    </CardContent>
                  </Card>
                );
              })}
            </Stack>
          </CardContent>
        </Card>

        <Card sx={{ borderRadius: 3, border: "1px solid #E5E7EB", mb: 3 }}>
          <CardContent>
            <Typography fontWeight={700} color="#111827" sx={{ mb: 2 }}>
              Revocation Options
            </Typography>
            <Stack spacing={2}>
              {[
                { label: "Revoke This Session Only", desc: "Terminate only this specific session. User can log in again.", color: "#DBEAFE" },
                { label: "Revoke All User Sessions", desc: "Terminate all active sessions for this user account.", color: "#F3F4F6" },
                { label: "Block User Account", desc: "Revoke all sessions and prevent future logins.", color: "#FEE2E2" },
              ].map((option, idx) => (
                <Stack key={option.label} direction="row" spacing={2} alignItems="flex-start" sx={{ bgcolor: option.color, p: 2, borderRadius: 2 }}>
                  <Radio defaultChecked={idx === 0} />
                  <Box>
                    <Typography fontWeight={600} color="#111827">
                      {option.label}
                    </Typography>
                    <Typography variant="body2" color="#6B7280">
                      {option.desc}
                    </Typography>
                  </Box>
                </Stack>
              ))}
            </Stack>
          </CardContent>
        </Card>

        <Card sx={{ borderRadius: 3, border: "1px solid #E5E7EB", mb: 3 }}>
          <CardContent>
            <Typography fontWeight={700} color="#111827" sx={{ mb: 2 }}>
              Reason for Revocation
            </Typography>
            <TextField fullWidth defaultValue="Security breach suspected" sx={{ mb: 2 }} />
            <Typography fontWeight={600} color="#111827" sx={{ mb: 1 }}>
              Additional Notes (Optional)
            </Typography>
            <TextField multiline rows={4} fullWidth placeholder="Add any additional context or notes about this revocation..." />
          </CardContent>
        </Card>

        <Card sx={{ borderRadius: 3, border: "1px solid #FDE68A", bgcolor: "#FFFBEB", mb: 3 }}>
          <CardContent>
            <Stack direction="row" spacing={2} alignItems="flex-start">
              <AlertTriangle size={18} color="#D97706" />
              <Box>
                <Typography fontWeight={700} color="#92400E" sx={{ mb: 1 }}>
                  Please Confirm
                </Typography>
                <Typography variant="body2" color="#7C2D12" sx={{ mb: 2 }}>
                  This action will immediately terminate the selected session(s). The user will be logged out and may lose any unsaved work.
                </Typography>
                <Stack direction="row" spacing={1} alignItems="center">
                  <Checkbox />
                  <Typography variant="body2" color="#7C2D12">
                    I understand the consequences and want to proceed
                  </Typography>
                </Stack>
              </Box>
            </Stack>
          </CardContent>
        </Card>

        <Stack direction={{ xs: "column", md: "row" }} spacing={2}>
          <Button variant="outlined" fullWidth startIcon={<ArrowLeft size={16} />}>
            Cancel & Go Back
          </Button>
          <Button variant="contained" fullWidth sx={{ bgcolor: "#DC2626", "&:hover": { bgcolor: "#B91C1C" } }} startIcon={<Shield size={16} />}>
            Revoke Session
          </Button>
        </Stack>
      </Box>
    </Box>
  );
}
