import { useState } from "react";
import { Menu, Download, Filter, Monitor, Smartphone, MapPin, Clock, Key } from "lucide-react";
import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  IconButton,
  Stack,
  Tab,
  Tabs,
  Typography,
} from "@mui/material";

interface Session {
  id: string;
  user: string;
  email: string;
  device: string;
  location: string;
  ip: string;
  lastActive: string;
  status: "Active" | "Idle";
}

interface Token {
  id: string;
  name: string;
  tokenId: string;
  scope: string[];
  created: string;
  expires: string;
  daysLeft: number;
  status: "Active" | "Expiring" | "Expired";
}

export function SessionsTokensMobile() {
  const [activeTab, setActiveTab] = useState(0);

  const sessions: Session[] = [
    { id: "1", user: "Sarah Johnson", email: "sarah.j@acmecorp.co", device: "Chrome on Mac", location: "San Francisco, US", ip: "192.168.1.45", lastActive: "2 hours ago", status: "Active" },
    { id: "2", user: "Marcus Chen", email: "m.chen@techstart.i", device: "Safari on iPhone", location: "New York, US", ip: "10.0.13.28", lastActive: "5 hours ago", status: "Active" },
    { id: "3", user: "Alex Rivera", email: "alex.r@innovate.co", device: "Firefox on Mac", location: "Austin, US", ip: "172.46.8.99", lastActive: "1 day ago", status: "Idle" },
  ];

  const tokens: Token[] = [
    { id: "1", name: "Production API Token", tokenId: "prms_ak_M3i2knZ7dq9d", scope: ["read:users", "write:users", "admin:all"], created: "Dec 15, 2024", expires: "legacy_60h9h9xfb1", daysLeft: 45, status: "Active" },
    { id: "2", name: "Development Token", tokenId: "dev_api_7h3nr8m5r2wA", scope: ["read:users", "read:product"], created: "Jan 5, 2025", expires: "legacy_9rk2m2m2q3", daysLeft: 27, status: "Active" },
    { id: "3", name: "Legacy Token", tokenId: "legacy_8i92gh9xfb1o", scope: ["read:all"], created: "Nov 20, 2024", expires: "legacy_60h9h9xfb1", daysLeft: 3, status: "Expiring" },
  ];

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#F8FAFC", display: "flex", flexDirection: "column" }}>
      <Box sx={{ bgcolor: "#0F172A", color: "#FFFFFF" }}>
        <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ px: 2, py: 1.5 }}>
          <IconButton sx={{ color: "#FFFFFF" }}>
            <Menu size={20} />
          </IconButton>
          <Typography fontWeight={700}>Sessions & Tokens</Typography>
          <Stack direction="row" spacing={1}>
            <IconButton sx={{ color: "#FFFFFF" }}><Filter size={18} /></IconButton>
            <IconButton sx={{ color: "#FFFFFF" }}><Download size={18} /></IconButton>
          </Stack>
        </Stack>
        <Box sx={{ bgcolor: "rgba(37,99,235,0.2)", borderTop: "1px solid rgba(30,64,175,0.4)", px: 2, py: 1, display: "flex", gap: 1, alignItems: "center" }}>
          <Box sx={{ width: 8, height: 8, bgcolor: "#22C55E", borderRadius: "50%" }} />
          <Typography variant="caption" color="#BFDBFE">Live monitoring - Auto refresh 30</Typography>
        </Box>
      </Box>

      <Tabs value={activeTab} onChange={(_, value) => setActiveTab(value)} variant="fullWidth" sx={{ bgcolor: "#FFFFFF", borderBottom: "1px solid #E5E7EB" }}>
        <Tab label="Active Sessions" />
        <Tab label="API Tokens" />
      </Tabs>

      <Box sx={{ flex: 1, p: 2 }}>
        {activeTab === 0 ? (
          <Stack spacing={2}>
            <Card sx={{ borderRadius: 2, border: "1px solid #E5E7EB" }}>
              <CardContent>
                <Typography variant="caption" color="#6B7280">Monitor and manage user sessions</Typography>
                <Typography fontWeight={700} color="#111827">{sessions.filter((s) => s.status === "Active").length} active sessions</Typography>
              </CardContent>
            </Card>

            {sessions.map((session) => (
              <Card key={session.id} sx={{ borderRadius: 2, border: "1px solid #E5E7EB" }}>
                <CardContent>
                  <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
                    <Box sx={{ width: 40, height: 40, bgcolor: session.status === "Active" ? "#DCFCE7" : "#FEF3C7", borderRadius: 2, display: "flex", alignItems: "center", justifyContent: "center" }}>
                      {session.device.includes("iPhone") ? <Smartphone size={18} color={session.status === "Active" ? "#16A34A" : "#A16207"} /> : <Monitor size={18} color={session.status === "Active" ? "#16A34A" : "#A16207"} />}
                    </Box>
                    <Box sx={{ flex: 1 }}>
                      <Stack direction="row" spacing={1} alignItems="center" justifyContent="space-between">
                        <Typography fontWeight={700} color="#111827">{session.user}</Typography>
                        <Chip label={session.status} size="small" sx={{ bgcolor: session.status === "Active" ? "#DCFCE7" : "#FEF3C7", color: session.status === "Active" ? "#166534" : "#A16207", fontWeight: 600 }} />
                      </Stack>
                      <Typography variant="caption" color="#6B7280">{session.email}</Typography>
                    </Box>
                  </Stack>

                  <Stack spacing={1} sx={{ mb: 2 }}>
                    <Stack direction="row" spacing={1} alignItems="center"><Monitor size={14} color="#6B7280" /><Typography variant="caption">{session.device}</Typography></Stack>
                    <Stack direction="row" spacing={1} alignItems="center"><MapPin size={14} color="#6B7280" /><Typography variant="caption">{session.location}</Typography></Stack>
                    <Stack direction="row" spacing={1} alignItems="center"><Clock size={14} color="#6B7280" /><Typography variant="caption">{session.lastActive}</Typography></Stack>
                  </Stack>

                  <Button variant="outlined" color="error" fullWidth>
                    Revoke Session
                  </Button>
                </CardContent>
              </Card>
            ))}
          </Stack>
        ) : (
          <Stack spacing={2}>
            <Card sx={{ borderRadius: 2, border: "1px solid #E5E7EB" }}>
              <CardContent>
                <Typography variant="caption" color="#6B7280">Manage OAuth tokens and API credential</Typography>
                <Typography fontWeight={700} color="#111827">{tokens.filter((t) => t.status === "Active").length} active tokens</Typography>
              </CardContent>
            </Card>

            {tokens.map((token) => (
              <Card key={token.id} sx={{ borderRadius: 2, border: "1px solid #E5E7EB" }}>
                <CardContent>
                  <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
                    <Box sx={{ width: 40, height: 40, bgcolor: token.status === "Active" ? "#DBEAFE" : token.status === "Expiring" ? "#FED7AA" : "#FEE2E2", borderRadius: 2, display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <Key size={18} color={token.status === "Active" ? "#2563EB" : token.status === "Expiring" ? "#C2410C" : "#B91C1C"} />
                    </Box>
                    <Box sx={{ flex: 1 }}>
                      <Stack direction="row" spacing={1} alignItems="center" justifyContent="space-between">
                        <Typography fontWeight={700} color="#111827">{token.name}</Typography>
                        {token.status === "Expiring" && <Chip label="API Key" size="small" sx={{ bgcolor: "#FED7AA", color: "#C2410C" }} />}
                      </Stack>
                      <Typography variant="caption" color="#6B7280" sx={{ fontFamily: "monospace" }}>
                        {token.tokenId}
                      </Typography>
                    </Box>
                  </Stack>

                  <Typography variant="caption" color="#6B7280">Scope: {token.scope.join(" | ")}</Typography>
                  <Box sx={{ mt: 2, bgcolor: "#F9FAFB", borderRadius: 2, p: 2 }}>
                    <Stack direction="row" justifyContent="space-between">
                      <Typography variant="caption" color="#6B7280">Created</Typography>
                      <Typography variant="caption" fontWeight={600} color="#111827">{token.created}</Typography>
                    </Stack>
                    <Stack direction="row" justifyContent="space-between" sx={{ mt: 1 }}>
                      <Typography variant="caption" color={token.status === "Expiring" ? "#C2410C" : "#6B7280"}>Expires in</Typography>
                      <Typography variant="caption" fontWeight={700} color={token.status === "Expiring" ? "#C2410C" : "#111827"}>{token.daysLeft} days</Typography>
                    </Stack>
                    <Box sx={{ mt: 1, height: 6, bgcolor: token.status === "Expiring" ? "#FED7AA" : "#E5E7EB", borderRadius: 999 }}>
                      <Box sx={{ height: 6, width: `${(token.daysLeft / 90) * 100}%`, bgcolor: token.daysLeft > 30 ? "#22C55E" : token.daysLeft > 7 ? "#3B82F6" : "#F97316", borderRadius: 999 }} />
                    </Box>
                  </Box>

                  <Button variant="outlined" color="error" fullWidth sx={{ mt: 2 }}>
                    Revoke Token
                  </Button>
                </CardContent>
              </Card>
            ))}
          </Stack>
        )}
      </Box>
    </Box>
  );
}
