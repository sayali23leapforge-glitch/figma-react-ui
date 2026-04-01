import { useState } from "react";
import { Link as RouterLink } from "react-router";
import {
  Bell,
  FileText,
  Activity,
  AlertTriangle,
  Check,
  Download,
  Info,
} from "lucide-react";
import {
  Box,
  Breadcrumbs,
  Button,
  Card,
  CardContent,
  Chip,
  Link,
  Stack,
  Tab,
  Tabs,
  Typography,
} from "@mui/material";

export function SecurityAlertsDesktop() {
  const [tabValue, setTabValue] = useState(0);

  const alerts = [
    {
      id: "1",
      type: "Critical",
      title: "Multiple Failed Login Attempts Detected",
      description: "Accounts have been locked after 3 consecutive failed login attempts from suspicious IP address",
      affectedUser: "sarah.johnson@company.com",
      ipAddress: "192.168.1.100",
      timestamp: "2 minutes ago",
      action: "Verify user identity, review login history, and consider implementing MFA for the account",
    },
    {
      id: "2",
      type: "Critical",
      title: "Unauthorized Access Token Usage",
      description: "API call from an unauthorized session and device. Potential security breach detected",
      environment: "Production",
      location: "Moscow, Russia",
      timestamp: "8 minutes ago",
      action: "Immediately revoke access token, notify security team, and conduct full security audit of affected systems",
    },
  ];

  const warningAlerts = [
    {
      id: "3",
      type: "Warning",
      title: "Suspicious Login Location Detected",
      description: "User logged in from a location significantly different from their typical access patterns",
      affectedUser: "david.martinez@company.com",
      location: "Tokyo, Japan",
      timestamp: "15 minutes ago",
      action: "Contact user to verify login activity and confirm location. Consider enabling location-based alerts",
    },
    {
      id: "4",
      type: "Warning",
      title: "Password Expiration Warning",
      description: "Multiple user passwords are set to expire within the next 7 days. Users need to update credentials",
      affectedUsers: "42 users",
      tenants: "All Tenants",
      timestamp: "1 hour ago",
      action: "Send automated email-reminders to affected users. Review password policy settings if needed",
    },
  ];

  return (
    <Box sx={{ display: "flex", minHeight: "100vh", bgcolor: "#F8FAFC" }}>
      <Box sx={{ width: 260, bgcolor: "#0F172A", color: "#E2E8F0", display: "flex", flexDirection: "column" }}>
        <Box sx={{ p: 3, borderBottom: "1px solid #1E293B" }}>
          <Stack direction="row" spacing={2} alignItems="center">
            <Box sx={{ width: 40, height: 40, bgcolor: "#F97316", borderRadius: 2, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Typography fontWeight={700} color="#FFFFFF">K</Typography>
            </Box>
            <Box>
              <Typography fontWeight={700} color="#FFFFFF">Karnovate</Typography>
              <Typography variant="caption" color="#94A3B8">Enterprise Suite</Typography>
            </Box>
          </Stack>
        </Box>

        <Box sx={{ flex: 1, py: 2 }}>
          <Box component={RouterLink} to="/karnovate" sx={{ px: 3, py: 1.5, color: "#E2E8F0", display: "flex", alignItems: "center", gap: 1.5, textDecoration: "none", "&:hover": { bgcolor: "#1E293B" } }}>
            <Activity size={18} />
            <Typography variant="body2">Dashboard</Typography>
          </Box>

          <Typography variant="caption" color="#64748B" fontWeight={700} sx={{ px: 3, pt: 2, pb: 1, letterSpacing: 1 }}>
            SECURITY
          </Typography>
          <Box component={RouterLink} to="/karnovate/alerts" sx={{ px: 3, py: 1.5, color: "#FFFFFF", display: "flex", alignItems: "center", gap: 1.5, textDecoration: "none", bgcolor: "#1E293B", borderLeft: "3px solid #F97316" }}>
            <Bell size={18} />
            <Typography variant="body2">Alerts</Typography>
            <Chip label="3" size="small" sx={{ ml: "auto", bgcolor: "#EF4444", color: "#FFFFFF", fontWeight: 600 }} />
          </Box>
          <Box component={RouterLink} to="/karnovate/audit" sx={{ px: 3, py: 1.5, color: "#E2E8F0", display: "flex", alignItems: "center", gap: 1.5, textDecoration: "none", "&:hover": { bgcolor: "#1E293B" } }}>
            <FileText size={18} />
            <Typography variant="body2">Audit Logs</Typography>
            <Box sx={{ width: 8, height: 8, bgcolor: "#EF4444", borderRadius: "50%", ml: "auto" }} />
          </Box>
        </Box>
      </Box>

      <Box sx={{ flex: 1, display: "flex", flexDirection: "column" }}>
        <Box sx={{ bgcolor: "#FFFFFF", borderBottom: "1px solid #E5E7EB", px: 4, py: 3 }}>
          <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }} justifyContent="space-between">
            <Box>
              <Typography variant="h5" fontWeight={700} color="#111827">Security Alerts</Typography>
              <Breadcrumbs sx={{ color: "#6B7280", mt: 0.5 }}>
                <Link component={RouterLink} to="/" underline="hover" color="#2563EB">Home</Link>
                <Link component={RouterLink} to="/karnovate" underline="hover" color="#2563EB">IAM</Link>
                <Typography color="#111827">Security Alerts</Typography>
              </Breadcrumbs>
            </Box>
            <Button variant="contained" startIcon={<Download size={16} />} sx={{ bgcolor: "#F97316", "&:hover": { bgcolor: "#EA580C" } }}>
              Export Report
            </Button>
          </Stack>
        </Box>

        <Box sx={{ px: 4, py: 3 }}>
          <Stack direction={{ xs: "column", lg: "row" }} spacing={3}>
            <Card sx={{ flex: 1, borderRadius: 3, border: "2px solid #FECACA" }}>
              <CardContent>
                <Stack direction="row" spacing={2} alignItems="center">
                  <Box sx={{ width: 40, height: 40, bgcolor: "#FEE2E2", borderRadius: 2, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <AlertTriangle size={18} color="#DC2626" />
                  </Box>
                  <Typography variant="h4" fontWeight={700} color="#DC2626">4</Typography>
                </Stack>
                <Typography variant="body2" color="#6B7280" sx={{ mt: 1 }}>Critical Alerts</Typography>
              </CardContent>
            </Card>
            <Card sx={{ flex: 1, borderRadius: 3, border: "2px solid #FED7AA" }}>
              <CardContent>
                <Stack direction="row" spacing={2} alignItems="center">
                  <Box sx={{ width: 40, height: 40, bgcolor: "#FFEDD5", borderRadius: 2, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <AlertTriangle size={18} color="#EA580C" />
                  </Box>
                  <Typography variant="h4" fontWeight={700} color="#EA580C">6</Typography>
                </Stack>
                <Typography variant="body2" color="#6B7280" sx={{ mt: 1 }}>Warning Alerts</Typography>
              </CardContent>
            </Card>
            <Card sx={{ flex: 1, borderRadius: 3, border: "2px solid #BFDBFE" }}>
              <CardContent>
                <Stack direction="row" spacing={2} alignItems="center">
                  <Box sx={{ width: 40, height: 40, bgcolor: "#DBEAFE", borderRadius: 2, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Info size={18} color="#2563EB" />
                  </Box>
                  <Typography variant="h4" fontWeight={700} color="#2563EB">2</Typography>
                </Stack>
                <Typography variant="body2" color="#6B7280" sx={{ mt: 1 }}>Info Alerts</Typography>
              </CardContent>
            </Card>
            <Card sx={{ flex: 1, borderRadius: 3, border: "2px solid #BBF7D0" }}>
              <CardContent>
                <Stack direction="row" spacing={2} alignItems="center">
                  <Box sx={{ width: 40, height: 40, bgcolor: "#DCFCE7", borderRadius: 2, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Check size={18} color="#16A34A" />
                  </Box>
                  <Typography variant="h4" fontWeight={700} color="#16A34A">18</Typography>
                </Stack>
                <Typography variant="body2" color="#6B7280" sx={{ mt: 1 }}>Resolved</Typography>
              </CardContent>
            </Card>
          </Stack>
        </Box>

        <Box sx={{ px: 4, pb: 2 }}>
          <Tabs value={tabValue} onChange={(_, value) => setTabValue(value)} sx={{ borderBottom: "1px solid #E5E7EB" }}>
            {['All Alerts', 'Critical', 'Warning', 'Info', 'Resolved'].map((label, index) => (
              <Tab key={label} label={label} value={index} />
            ))}
          </Tabs>
        </Box>

        <Box sx={{ px: 4, pb: 4 }}>
          <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
            <Typography variant="h6" fontWeight={700} color="#7F1D1D">Critical Alerts</Typography>
            <Link component={RouterLink} to="#" underline="hover" color="#2563EB">View All</Link>
          </Stack>

          <Stack spacing={3} sx={{ mb: 4 }}>
            {alerts.map((alert) => (
              <Card key={alert.id} sx={{ borderRadius: 2, border: "2px solid #FECACA" }}>
                <CardContent>
                  <Stack direction={{ xs: "column", md: "row" }} spacing={3}>
                    <Box sx={{ width: 56, height: 56, bgcolor: "#FEE2E2", borderRadius: 2, display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <AlertTriangle size={22} color="#DC2626" />
                    </Box>
                    <Box sx={{ flex: 1 }}>
                      <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1 }}>
                        <Typography fontWeight={700} color="#111827">{alert.title}</Typography>
                        <Chip label="CRITICAL" size="small" sx={{ bgcolor: "#DC2626", color: "#FFFFFF", fontWeight: 700 }} />
                      </Stack>
                      <Typography variant="body2" color="#6B7280" sx={{ mb: 2 }}>{alert.description}</Typography>

                      <Stack direction={{ xs: "column", md: "row" }} spacing={2} sx={{ mb: 2 }}>
                        <Card sx={{ bgcolor: "#F9FAFB", borderRadius: 2, flex: 1 }}>
                          <CardContent>
                            <Typography variant="caption" color="#6B7280">Affected User</Typography>
                            <Typography fontWeight={600} color="#111827">{alert.affectedUser || alert.environment}</Typography>
                          </CardContent>
                        </Card>
                        <Card sx={{ bgcolor: "#F9FAFB", borderRadius: 2, flex: 1 }}>
                          <CardContent>
                            <Typography variant="caption" color="#6B7280">{alert.ipAddress ? "IP Address" : "Location"}</Typography>
                            <Typography fontWeight={600} color="#111827">{alert.ipAddress || alert.location}</Typography>
                          </CardContent>
                        </Card>
                        <Card sx={{ bgcolor: "#F9FAFB", borderRadius: 2, flex: 1 }}>
                          <CardContent>
                            <Typography variant="caption" color="#6B7280">Timestamp</Typography>
                            <Typography fontWeight={600} color="#111827">{alert.timestamp}</Typography>
                          </CardContent>
                        </Card>
                      </Stack>

                      <Card sx={{ bgcolor: "#EFF6FF", borderRadius: 2, mb: 2 }}>
                        <CardContent>
                          <Typography variant="caption" color="#1E3A8A" fontWeight={600}>Recommended Action</Typography>
                          <Typography variant="body2" color="#1D4ED8">{alert.action}</Typography>
                        </CardContent>
                      </Card>

                      <Stack direction="row" spacing={2}>
                        <Button variant="contained" sx={{ bgcolor: "#2563EB", "&:hover": { bgcolor: "#1D4ED8" } }}>Investigate</Button>
                        <Button variant="contained" sx={{ bgcolor: "#16A34A", "&:hover": { bgcolor: "#15803D" } }} startIcon={<Check size={16} />}>Acknowledge</Button>
                        <Button variant="outlined">Notify User</Button>
                      </Stack>
                    </Box>
                  </Stack>
                </CardContent>
              </Card>
            ))}
          </Stack>

          <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
            <Typography variant="h6" fontWeight={700} color="#9A3412">Warning Alerts</Typography>
            <Link component={RouterLink} to="#" underline="hover" color="#2563EB">View All</Link>
          </Stack>

          <Stack spacing={3}>
            {warningAlerts.map((alert) => (
              <Card key={alert.id} sx={{ borderRadius: 2, border: "2px solid #FED7AA" }}>
                <CardContent>
                  <Stack direction={{ xs: "column", md: "row" }} spacing={3}>
                    <Box sx={{ width: 56, height: 56, bgcolor: "#FFEDD5", borderRadius: 2, display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <AlertTriangle size={22} color="#EA580C" />
                    </Box>
                    <Box sx={{ flex: 1 }}>
                      <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1 }}>
                        <Typography fontWeight={700} color="#111827">{alert.title}</Typography>
                        <Chip label="WARNING" size="small" sx={{ bgcolor: "#EA580C", color: "#FFFFFF", fontWeight: 700 }} />
                      </Stack>
                      <Typography variant="body2" color="#6B7280" sx={{ mb: 2 }}>{alert.description}</Typography>

                      <Card sx={{ bgcolor: "#EFF6FF", borderRadius: 2, mb: 2 }}>
                        <CardContent>
                          <Typography variant="caption" color="#1E3A8A" fontWeight={600}>Recommended Action</Typography>
                          <Typography variant="body2" color="#1D4ED8">{alert.action}</Typography>
                        </CardContent>
                      </Card>

                      <Stack direction="row" spacing={2}>
                        <Button variant="contained" sx={{ bgcolor: "#2563EB", "&:hover": { bgcolor: "#1D4ED8" } }}>Investigate</Button>
                        <Button variant="contained" sx={{ bgcolor: "#16A34A", "&:hover": { bgcolor: "#15803D" } }} startIcon={<Check size={16} />}>Acknowledge</Button>
                      </Stack>
                    </Box>
                  </Stack>
                </CardContent>
              </Card>
            ))}
          </Stack>
        </Box>
      </Box>
    </Box>
  );
}
