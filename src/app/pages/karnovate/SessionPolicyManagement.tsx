import { useState } from "react";
import { Shield, Users, RefreshCw, X, Chrome, Bell, CheckCircle } from "lucide-react";
import { Link as RouterLink } from "react-router";
import {
  Avatar,
  Box,
  Breadcrumbs,
  Button,
  Card,
  CardContent,
  Chip,
  IconButton,
  Link,
  Stack,
  Switch,
  Tab,
  Tabs,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from "@mui/material";

export function SessionPolicyManagement() {
  const [activeTab, setActiveTab] = useState(4);
  const [showSuccessBanner, setShowSuccessBanner] = useState(true);
  const [sessionName, setSessionName] = useState("Sarah Johnson");

  const [settings, setSettings] = useState({
    idleTimeout: true,
    absoluteTimeout: true,
    concurrentSessionLimit: true,
    requireReauth: true,
    ipValidation: false,
    rememberDevice: true,
  });

  const activeSessions = [
    { user: { name: "Michael Chen", email: "m.chen@company.com", avatar: "https://i.pravatar.cc/150?img=1" }, device: "Chrome 119", location: "New York, US", started: "2h 15m ago" },
    { user: { name: "David Wilson", email: "d.wilson@company.com", avatar: "https://i.pravatar.cc/150?img=2" }, device: "Firefox 118", location: "London, UK", started: "45m ago" },
  ];

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#F8FAFC" }}>
      <Box sx={{ bgcolor: "#FFFFFF", borderBottom: "1px solid #E5E7EB", px: 4, py: 3 }}>
        <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }} justifyContent="space-between">
          <Box>
            <Typography variant="h5" fontWeight={700} color="#111827">Session Policy Management</Typography>
            <Breadcrumbs sx={{ color: "#6B7280", mt: 0.5 }}>
              <Link component={RouterLink} to="/karnovate" underline="hover" color="#2563EB">Home</Link>
              <Link component={RouterLink} to="/karnovate/products" underline="hover" color="#2563EB">Products</Link>
              <Typography color="#111827">Session Policy</Typography>
            </Breadcrumbs>
          </Box>
          <Stack direction="row" spacing={2} alignItems="center">
            <Box sx={{ position: "relative" }}>
              <Box sx={{ position: "absolute", top: -4, right: -4, bgcolor: "#EF4444", color: "#FFFFFF", width: 20, height: 20, borderRadius: "50%", fontSize: 12, display: "flex", alignItems: "center", justifyContent: "center" }}>3</Box>
              <IconButton sx={{ bgcolor: "#F3F4F6" }}>
                <Bell size={18} color="#475569" />
              </IconButton>
            </Box>
            <Button variant="contained" sx={{ bgcolor: "#F97316", "&:hover": { bgcolor: "#EA580C" } }}>New Policy</Button>
          </Stack>
        </Stack>
      </Box>

      <Box sx={{ maxWidth: 1200, mx: "auto", p: 4 }}>
        <Card sx={{ borderRadius: 3, border: "1px solid #E5E7EB", mb: 3 }}>
          <Tabs value={activeTab} onChange={(_, value) => setActiveTab(value)}>
            {['Overview','Users','Roles','Features','Session Policy'].map((label, index) => (
              <Tab key={label} label={label} value={index} />
            ))}
          </Tabs>
        </Card>

        {showSuccessBanner && (
          <Card sx={{ borderRadius: 2, border: "1px solid #BBF7D0", bgcolor: "#F0FDF4", mb: 3 }}>
            <CardContent sx={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <Stack direction="row" spacing={2} alignItems="center">
                <Box sx={{ width: 36, height: 36, bgcolor: "#16A34A", borderRadius: 2, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <CheckCircle size={18} color="#FFFFFF" />
                </Box>
                <Box>
                  <Typography fontWeight={700} color="#166534">Session Terminated Successfully</Typography>
                  <Typography variant="body2" color="#166534">User session for {sessionName} has been revoked and terminated immediately.</Typography>
                </Box>
              </Stack>
              <IconButton onClick={() => setShowSuccessBanner(false)}>
                <X size={18} color="#166534" />
              </IconButton>
            </CardContent>
          </Card>
        )}

        <Card sx={{ borderRadius: 3, border: "1px solid #E5E7EB", mb: 3 }}>
          <CardContent>
            <Typography variant="h6" fontWeight={700} color="#111827">Session Timeout Settings</Typography>
            <Typography variant="body2" color="#6B7280" sx={{ mb: 3 }}>Configure automatic session expiration and idle timeout policies</Typography>

            <Stack spacing={3}>
              <Card variant="outlined" sx={{ borderRadius: 2 }}>
                <CardContent>
                  <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 2 }}>
                    <Box>
                      <Typography fontWeight={700} color="#111827">Idle Timeout Duration</Typography>
                      <Typography variant="body2" color="#6B7280">Automatically log out users after period of inactivity</Typography>
                    </Box>
                    <Switch checked={settings.idleTimeout} onChange={(e) => setSettings({ ...settings, idleTimeout: e.target.checked })} />
                  </Stack>
                  <Stack direction={{ xs: "column", md: "row" }} spacing={2}>
                    <TextField label="Minutes" defaultValue="30" fullWidth />
                    <TextField label="Warning Before (minutes)" defaultValue="5" fullWidth />
                    <TextField label="Apply To" defaultValue="All Users" fullWidth />
                  </Stack>
                </CardContent>
              </Card>

              <Card variant="outlined" sx={{ borderRadius: 2 }}>
                <CardContent>
                  <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 2 }}>
                    <Box>
                      <Typography fontWeight={700} color="#111827">Absolute Session Timeout</Typography>
                      <Typography variant="body2" color="#6B7280">Maximum session duration regardless of activity</Typography>
                    </Box>
                    <Switch checked={settings.absoluteTimeout} onChange={(e) => setSettings({ ...settings, absoluteTimeout: e.target.checked })} />
                  </Stack>
                  <Stack direction={{ xs: "column", md: "row" }} spacing={2}>
                    <TextField label="Hours" defaultValue="8" fullWidth />
                    <TextField label="Extend on Activity" defaultValue="No" fullWidth />
                  </Stack>
                </CardContent>
              </Card>
            </Stack>
          </CardContent>
        </Card>

        <Card sx={{ borderRadius: 3, border: "1px solid #E5E7EB", mb: 3 }}>
          <CardContent>
            <Typography variant="h6" fontWeight={700} color="#111827">Security Policies</Typography>
            <Typography variant="body2" color="#6B7280" sx={{ mb: 3 }}>Additional security measures for session management</Typography>
            <Stack spacing={2}>
              <Stack direction="row" alignItems="center" justifyContent="space-between">
                <Box>
                  <Typography fontWeight={600} color="#111827">Concurrent Session Limit</Typography>
                  <Typography variant="body2" color="#6B7280">Maximum number of active sessions per user</Typography>
                </Box>
                <Stack direction="row" spacing={2} alignItems="center">
                  <TextField defaultValue="3" size="small" sx={{ width: 80 }} />
                  <Switch checked={settings.concurrentSessionLimit} onChange={(e) => setSettings({ ...settings, concurrentSessionLimit: e.target.checked })} />
                </Stack>
              </Stack>
              <Stack direction="row" alignItems="center" justifyContent="space-between">
                <Box>
                  <Typography fontWeight={600} color="#111827">Require Re-authentication</Typography>
                  <Typography variant="body2" color="#6B7280">Prompt for password after extended inactivity</Typography>
                </Box>
                <Switch checked={settings.requireReauth} onChange={(e) => setSettings({ ...settings, requireReauth: e.target.checked })} />
              </Stack>
              <Stack direction="row" alignItems="center" justifyContent="space-between">
                <Box>
                  <Typography fontWeight={600} color="#111827">IP Address Validation</Typography>
                  <Typography variant="body2" color="#6B7280">Verify session IP matches login IP address</Typography>
                </Box>
                <Switch checked={settings.ipValidation} onChange={(e) => setSettings({ ...settings, ipValidation: e.target.checked })} />
              </Stack>
              <Stack direction="row" alignItems="center" justifyContent="space-between">
                <Box>
                  <Typography fontWeight={600} color="#111827">Remember Device</Typography>
                  <Typography variant="body2" color="#6B7280">Allow users to save trusted devices for faster login</Typography>
                </Box>
                <Switch checked={settings.rememberDevice} onChange={(e) => setSettings({ ...settings, rememberDevice: e.target.checked })} />
              </Stack>
            </Stack>
          </CardContent>
        </Card>

        <Card sx={{ borderRadius: 3, border: "1px solid #E5E7EB" }}>
          <CardContent>
            <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 2 }}>
              <Box>
                <Typography variant="h6" fontWeight={700} color="#111827">Active Sessions Monitor</Typography>
                <Typography variant="body2" color="#6B7280">Real-time view of current user sessions</Typography>
              </Box>
              <Button variant="outlined" startIcon={<RefreshCw size={16} />}>Refresh</Button>
            </Stack>
            <Table>
              <TableHead>
                <TableRow sx={{ bgcolor: "#F9FAFB" }}>
                  {['User','Device','Location','Started','Actions'].map((label) => (
                    <TableCell key={label} sx={{ fontSize: 12, textTransform: "uppercase", color: "#6B7280", fontWeight: 700 }}>{label}</TableCell>
                  ))}
                </TableRow>
              </TableHead>
              <TableBody>
                {activeSessions.map((session) => (
                  <TableRow key={session.user.email} hover>
                    <TableCell>
                      <Stack direction="row" spacing={2} alignItems="center">
                        <Avatar src={session.user.avatar} />
                        <Box>
                          <Typography fontWeight={600} color="#111827">{session.user.name}</Typography>
                          <Typography variant="caption" color="#6B7280">{session.user.email}</Typography>
                        </Box>
                      </Stack>
                    </TableCell>
                    <TableCell>
                      <Stack direction="row" spacing={1} alignItems="center">
                        <Chrome size={14} color="#6B7280" />
                        <Typography variant="body2" color="#111827">{session.device}</Typography>
                      </Stack>
                    </TableCell>
                    <TableCell>{session.location}</TableCell>
                    <TableCell>{session.started}</TableCell>
                    <TableCell>
                      <Button variant="text" color="error" onClick={() => setSessionName(session.user.name)} startIcon={<X size={14} />}>
                        End
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </Box>
    </Box>
  );
}
