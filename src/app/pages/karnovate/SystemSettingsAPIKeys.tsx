import { useState } from "react";
import { Link as RouterLink } from "react-router";
import { Key, Copy, Eye, Trash2, RotateCw, Settings, Mail, Webhook, Palette, Server, Bell } from "lucide-react";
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
  Typography,
} from "@mui/material";

export function SystemSettingsAPIKeys() {
  const [showKey, setShowKey] = useState<{ [key: string]: boolean }>({});

  const apiKeys = [
    {
      id: "1",
      name: "Production API Key",
      key: "ak_prod_************************7g3b",
      status: "Active",
      permissions: ["read", "write", "admin"],
      created: "Feb 15, 2024",
      lastUsed: "Dec 28, 2024 at 9:42 PM",
      requests: "1,247 requests today",
    },
    {
      id: "2",
      name: "Development API Key",
      key: "ak_dev_************************3c8f",
      status: "Active",
      permissions: ["read", "write"],
      created: "Jan 10, 2024",
      lastUsed: "Dec 28, 2024 at 8:15 PM",
      requests: "",
    },
  ];

  const toggleKeyVisibility = (id: string) => {
    setShowKey((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const copyToClipboard = (key: string) => {
    navigator.clipboard.writeText(key);
  };

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#F8FAFC" }}>
      <Box sx={{ bgcolor: "#FFFFFF", borderBottom: "1px solid #E5E7EB", px: 4, py: 3 }}>
        <Typography variant="h5" fontWeight={700} color="#111827">System Settings</Typography>
        <Breadcrumbs sx={{ color: "#6B7280", mt: 1 }}>
          <Link component={RouterLink} to="/karnovate" underline="hover" color="#2563EB">Home</Link>
          <Typography color="#6B7280">IAM</Typography>
          <Typography color="#111827">System Settings</Typography>
        </Breadcrumbs>
      </Box>

      <Box sx={{ display: "flex" }}>
        <Box sx={{ width: 280, bgcolor: "#FFFFFF", borderRight: "1px solid #E5E7EB", p: 3 }}>
          <Typography variant="subtitle2" fontWeight={700} color="#111827" sx={{ mb: 2 }}>Configuration</Typography>
          <Typography variant="body2" color="#6B7280" sx={{ mb: 2 }}>Manage system-wide settings</Typography>
          <Stack spacing={1}>
            <Button component={RouterLink} to="/karnovate/settings-page" startIcon={<Settings size={16} />} sx={{ justifyContent: "flex-start" }}>General Settings</Button>
            <Button component={RouterLink} to="/karnovate/system-settings-email-configuration" startIcon={<Mail size={16} />} sx={{ justifyContent: "flex-start" }}>Email Configuration</Button>
            <Button startIcon={<Webhook size={16} />} sx={{ justifyContent: "flex-start" }}>Webhooks</Button>
            <Button component={RouterLink} to="/karnovate/system-settings-api-keys" startIcon={<Key size={16} />} sx={{ justifyContent: "flex-start", bgcolor: "#EFF6FF", color: "#2563EB" }}>API Keys</Button>
            <Button component={RouterLink} to="/karnovate/branding-configuration" startIcon={<Palette size={16} />} sx={{ justifyContent: "flex-start" }}>Branding Settings</Button>
            <Button startIcon={<Server size={16} />} sx={{ justifyContent: "flex-start" }}>Environment</Button>
          </Stack>
        </Box>

        <Box sx={{ flex: 1, p: 4 }}>
          <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }} justifyContent="space-between" sx={{ mb: 2 }}>
            <Box>
              <Typography variant="h6" fontWeight={700} color="#111827">API Key Management</Typography>
              <Typography variant="body2" color="#6B7280">Secure access to system resources</Typography>
            </Box>
            <Stack direction="row" spacing={2}>
              <Button variant="outlined" startIcon={<RotateCw size={16} />}>Change History</Button>
              <Button variant="contained" startIcon={<Key size={16} />} sx={{ bgcolor: "#2563EB", "&:hover": { bgcolor: "#1D4ED8" } }}>Generate Key</Button>
            </Stack>
          </Stack>

          <Typography variant="body2" color="#6B7280" sx={{ mb: 3 }}>Last updated: Dec 28, 2024 at 4:15 PM</Typography>

          <Stack spacing={2}>
            {apiKeys.map((apiKey) => (
              <Card key={apiKey.id} sx={{ borderRadius: 2, border: "1px solid #E5E7EB" }}>
                <CardContent>
                  <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
                    <Stack direction="row" spacing={2} alignItems="center">
                      <Box sx={{ width: 8, height: 8, bgcolor: apiKey.status === "Active" ? "#22C55E" : "#94A3B8", borderRadius: "50%" }} />
                      <Box>
                        <Typography fontWeight={700} color="#111827">{apiKey.name}</Typography>
                        <Chip label={apiKey.status} size="small" sx={{ bgcolor: apiKey.status === "Active" ? "#DCFCE7" : "#E5E7EB", color: apiKey.status === "Active" ? "#166534" : "#64748B" }} />
                      </Box>
                    </Stack>
                    <Stack direction="row" spacing={1}>
                      <IconButton onClick={() => copyToClipboard(apiKey.key)}><Copy size={16} /></IconButton>
                      <IconButton onClick={() => toggleKeyVisibility(apiKey.id)}><Eye size={16} /></IconButton>
                      <IconButton><Trash2 size={16} /></IconButton>
                    </Stack>
                  </Stack>

                  <Box sx={{ mb: 2 }}>
                    <Typography variant="caption" color="#6B7280">API Key</Typography>
                    <Box sx={{ mt: 1, bgcolor: "#F9FAFB", border: "1px solid #E5E7EB", borderRadius: 2, px: 2, py: 1, fontFamily: "monospace" }}>
                      {showKey[apiKey.id] ? apiKey.key.replace(/\*/g, "x") : apiKey.key}
                    </Box>
                  </Box>

                  <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }} justifyContent="space-between">
                    <Box>
                      <Typography variant="caption" color="#6B7280">Permissions</Typography>
                      <Stack direction="row" spacing={1} sx={{ mt: 1 }}>
                        {apiKey.permissions.map((perm) => (
                          <Chip key={perm} label={perm} size="small" sx={{ bgcolor: "#DBEAFE", color: "#1D4ED8" }} />
                        ))}
                      </Stack>
                    </Box>
                    <Typography variant="body2" color="#6B7280">Created: <strong style={{ color: "#111827" }}>{apiKey.created}</strong> | Last used: {apiKey.lastUsed}</Typography>
                  </Stack>

                  {apiKey.requests && (
                    <Typography variant="body2" color="#6B7280" sx={{ mt: 2, pt: 2, borderTop: "1px solid #E5E7EB" }}>{apiKey.requests}</Typography>
                  )}
                </CardContent>
              </Card>
            ))}
          </Stack>
        </Box>
      </Box>
    </Box>
  );
}
