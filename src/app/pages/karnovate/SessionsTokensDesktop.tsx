import { useState } from "react";
import { Bell, Monitor, Smartphone, MapPin, Download, Filter, RefreshCw } from "lucide-react";
import { Link as RouterLink } from "react-router";
import {
  Avatar,
  Box,
  Breadcrumbs,
  Button,
  Card,
  CardContent,
  Checkbox,
  Chip,
  IconButton,
  Link,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";

interface Session {
  id: string;
  user: string;
  email: string;
  device: string;
  ipAddress: string;
  location: string;
  loginTime: string;
  status: "Active" | "Idle";
  avatar: string;
}

interface Token {
  id: string;
  name: string;
  tokenId: string;
  scope: string[];
  created: string;
  expires: string;
  daysRemaining: number;
  status: "Active" | "Expiring";
}

export function SessionsTokensDesktop() {
  const [selectAll, setSelectAll] = useState(false);

  const sessions: Session[] = [
    {
      id: "1",
      user: "Sarah Johnson",
      email: "sarah.johnson@company.com",
      device: "Chrome on Windows",
      ipAddress: "192.168.1.45",
      location: "San Francisco, US",
      loginTime: "2 hours ago",
      status: "Active",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=40&h=40&fit=crop",
    },
    {
      id: "2",
      user: "Marcus Chen",
      email: "michael.chen@company.com",
      device: "Safari on iPhone",
      ipAddress: "10.0.13.28",
      location: "New York, US",
      loginTime: "5 hours ago",
      status: "Active",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop",
    },
    {
      id: "3",
      user: "Alex Rivera",
      email: "alex.r@innovate.com",
      device: "Firefox on Mac",
      ipAddress: "172.16.8.99",
      location: "Austin, US",
      loginTime: "1 day ago",
      status: "Idle",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=40&h=40&fit=crop",
    },
  ];

  const tokens: Token[] = [
    {
      id: "1",
      name: "Production API Token",
      tokenId: "client_id_prod_api_ak9d8n4nZ9jfr",
      scope: ["read:users", "write:users", "admin:all"],
      created: "Dec 15, 2024",
      expires: "45 days remaining",
      daysRemaining: 45,
      status: "Active",
    },
    {
      id: "2",
      name: "Development Token",
      tokenId: "client_id_dev_api_L3B9m8k2a4wA",
      scope: ["read:users", "read:products"],
      created: "Jan 5, 2025",
      expires: "27 days remaining",
      daysRemaining: 27,
      status: "Active",
    },
    {
      id: "3",
      name: "Legacy Integration Token",
      tokenId: "client_id_legacy_8i92g-hf0m34k",
      scope: ["read:all"],
      created: "Aug 25, 2024",
      expires: "3 days remaining",
      daysRemaining: 3,
      status: "Expiring",
    },
  ];

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#F8FAFC" }}>
      <Box sx={{ bgcolor: "#FFFFFF", borderBottom: "1px solid #E5E7EB", px: 4, py: 3 }}>
        <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }} justifyContent="space-between">
          <Box>
            <Typography variant="h5" fontWeight={700} color="#111827">Sessions & Tokens</Typography>
            <Breadcrumbs sx={{ color: "#6B7280", mt: 0.5 }}>
              <Link component={RouterLink} to="/" underline="hover" color="#2563EB">Home</Link>
              <Link component={RouterLink} to="/karnovate" underline="hover" color="#2563EB">IAM</Link>
              <Typography color="#111827">Sessions & Tokens</Typography>
            </Breadcrumbs>
          </Box>
          <Stack direction="row" spacing={2} alignItems="center">
            <IconButton sx={{ bgcolor: "#F3F4F6" }}>
              <Bell size={18} color="#475569" />
            </IconButton>
            <Button variant="contained" sx={{ bgcolor: "#F97316", "&:hover": { bgcolor: "#EA580C" } }}>
              Bulk Revoke
            </Button>
          </Stack>
        </Stack>
        <Box sx={{ mt: 2, px: 2, py: 1, bgcolor: "#ECFDF3", borderRadius: 2, display: "inline-flex", alignItems: "center", gap: 1 }}>
          <Box sx={{ width: 8, height: 8, bgcolor: "#22C55E", borderRadius: "50%" }} />
          <Typography variant="caption" color="#166534">Live monitoring - Auto refresh every 30s</Typography>
        </Box>
      </Box>

      <Box sx={{ maxWidth: 1200, mx: "auto", p: 4 }}>
        <Card sx={{ borderRadius: 3, border: "1px solid #E5E7EB", mb: 3 }}>
          <CardContent sx={{ borderBottom: "1px solid #E5E7EB" }}>
            <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }} justifyContent="space-between">
              <Box>
                <Typography fontWeight={700} color="#111827">Active Sessions</Typography>
                <Typography variant="body2" color="#6B7280">Monitor and manage user sessions across all tenants</Typography>
              </Box>
              <Stack direction="row" spacing={2} alignItems="center">
                <Stack direction="row" spacing={1} alignItems="center">
                  <Checkbox checked={selectAll} onChange={(e) => setSelectAll(e.target.checked)} />
                  <Typography variant="body2" color="#6B7280">Select All</Typography>
                </Stack>
                <Button variant="outlined" startIcon={<Filter size={16} />}>Filter</Button>
                <Button variant="outlined" startIcon={<Download size={16} />}>Export</Button>
              </Stack>
            </Stack>
          </CardContent>
          <Table>
            <TableHead>
              <TableRow sx={{ bgcolor: "#F9FAFB" }}>
                <TableCell padding="checkbox"><Checkbox /></TableCell>
                {['User','Device','IP Address','Location','Login Time','Status','Actions'].map((label) => (
                  <TableCell key={label} sx={{ fontSize: 12, textTransform: "uppercase", color: "#6B7280", fontWeight: 700 }}>{label}</TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {sessions.map((session) => (
                <TableRow key={session.id} hover>
                  <TableCell padding="checkbox"><Checkbox /></TableCell>
                  <TableCell>
                    <Stack direction="row" spacing={2} alignItems="center">
                      <Avatar src={session.avatar} />
                      <Box>
                        <Typography fontWeight={600} color="#111827">{session.user}</Typography>
                        <Typography variant="caption" color="#6B7280">{session.email}</Typography>
                      </Box>
                    </Stack>
                  </TableCell>
                  <TableCell>
                    <Stack direction="row" spacing={1} alignItems="center">
                      {session.device.includes("iPhone") ? <Smartphone size={14} color="#6B7280" /> : <Monitor size={14} color="#6B7280" />}
                      <Typography variant="body2" color="#374151">{session.device}</Typography>
                    </Stack>
                  </TableCell>
                  <TableCell sx={{ fontFamily: "monospace" }}>{session.ipAddress}</TableCell>
                  <TableCell>
                    <Stack direction="row" spacing={1} alignItems="center">
                      <MapPin size={14} color="#6B7280" />
                      <Typography variant="body2" color="#374151">{session.location}</Typography>
                    </Stack>
                  </TableCell>
                  <TableCell>{session.loginTime}</TableCell>
                  <TableCell>
                    <Chip label={session.status} size="small" sx={{ bgcolor: session.status === "Active" ? "#DCFCE7" : "#FEF3C7", color: session.status === "Active" ? "#166534" : "#A16207", fontWeight: 600 }} />
                  </TableCell>
                  <TableCell>
                    <Button variant="text" color="error">Revoke</Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>

        <Card sx={{ borderRadius: 3, border: "1px solid #E5E7EB" }}>
          <CardContent>
            <Typography fontWeight={700} color="#111827" sx={{ mb: 1 }}>API Tokens</Typography>
            <Typography variant="body2" color="#6B7280" sx={{ mb: 3 }}>Manage OAuth tokens and API access credentials</Typography>
            <Stack spacing={2}>
              {tokens.map((token) => (
                <Card key={token.id} variant="outlined" sx={{ borderRadius: 2, borderColor: token.status === "Expiring" ? "#FED7AA" : "#E5E7EB", bgcolor: token.status === "Expiring" ? "#FFF7ED" : "#FFFFFF" }}>
                  <CardContent>
                    <Stack direction="row" spacing={2} alignItems="center" justifyContent="space-between" sx={{ mb: 2 }}>
                      <Box>
                        <Stack direction="row" spacing={1} alignItems="center">
                          <Typography fontWeight={700} color="#111827">{token.name}</Typography>
                          {token.status === "Expiring" && <Chip label="Expiring Soon" size="small" sx={{ bgcolor: "#FED7AA", color: "#C2410C" }} />}
                          {token.scope.includes("admin:all") && <Chip label="OAuth 2.0" size="small" sx={{ bgcolor: "#DBEAFE", color: "#1D4ED8" }} />}
                        </Stack>
                        <Typography variant="body2" color="#6B7280" sx={{ fontFamily: "monospace" }}>{token.tokenId}</Typography>
                      </Box>
                      <Button variant="text" color="error">Revoke</Button>
                    </Stack>
                    <Typography variant="caption" color="#6B7280">Scope: {token.scope.join(" | ")}</Typography>
                    <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }} justifyContent="space-between" sx={{ mt: 2 }}>
                      <Typography variant="body2" color="#6B7280">Created: <strong style={{ color: "#111827" }}>{token.created}</strong></Typography>
                      <Box>
                        <Typography variant="body2" fontWeight={600} color={token.status === "Expiring" ? "#C2410C" : "#111827"}>{token.expires}</Typography>
                        <Box sx={{ width: 200, height: 6, bgcolor: "#E5E7EB", borderRadius: 999, mt: 1 }}>
                          <Box sx={{ width: `${(token.daysRemaining / 90) * 100}%`, height: 6, borderRadius: 999, bgcolor: token.daysRemaining > 30 ? "#22C55E" : token.daysRemaining > 7 ? "#3B82F6" : "#F97316" }} />
                        </Box>
                      </Box>
                    </Stack>
                  </CardContent>
                </Card>
              ))}
            </Stack>
          </CardContent>
        </Card>
      </Box>
    </Box>
  );
}
