import { useState } from "react";
import { Link as RouterLink } from "react-router";
import {
  Box,
  Stack,
  Typography,
  Button,
  Card,
  Chip,
  IconButton,
  Divider,
  Link,
} from "@mui/material";
import {
  Key,
  Copy,
  Eye,
  EyeOff,
  Trash2,
  RotateCw,
  Settings,
  Mail,
  Webhook,
  Palette,
  Server,
} from "lucide-react";

interface APIKey {
  id: string;
  name: string;
  key: string;
  fullKey: string;
  status: "Active" | "Inactive";
  permissions: string[];
  created: string;
  lastUsed: string;
  requests: string;
  environment: "Production" | "Development";
}

const settingsMenu = [
  { label: "General Settings", icon: Settings, to: "/karnovate/settings/general" },
  { label: "Email Configuration", icon: Mail, to: "/karnovate/settings/email" },
  { label: "Webhooks", icon: Webhook, to: "/karnovate/settings/webhooks" },
  { label: "API Keys", icon: Key, to: "/karnovate/settings/api-keys", active: true },
  { label: "Branding Settings", icon: Palette, to: "/karnovate/settings/branding" },
  { label: "Environment", icon: Server, to: "/karnovate/settings/environment" },
];

export function SystemSettingsAPIKeysMain() {
  const [showKey, setShowKey] = useState<Record<string, boolean>>({});

  const apiKeys: APIKey[] = [
    {
      id: "1",
      name: "Production API Key",
      key: "ak_prod_************************7g3b",
      fullKey: "ak_prod_a8b9c7d6e5f4g3h2i1j0k9l8m7n6o5p7g3b",
      status: "Active",
      permissions: ["read", "write", "admin"],
      created: "Feb 15, 2024",
      lastUsed: "Dec 28, 2024 at 9:42 PM",
      requests: "1,247 requests today",
      environment: "Production",
    },
    {
      id: "2",
      name: "Development API Key",
      key: "ak_dev_************************3c8f",
      fullKey: "ak_dev_z9y8x7w6v5u4t3s2r1q0p9o8n7m6l5k3c8f",
      status: "Active",
      permissions: ["read", "write"],
      created: "Jan 10, 2024",
      lastUsed: "Dec 28, 2024 at 8:15 PM",
      requests: "",
      environment: "Development",
    },
  ];

  const toggleKeyVisibility = (id: string) => {
    setShowKey((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const copyToClipboard = (key: string) => {
    navigator.clipboard.writeText(key);
  };

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#f5f7fb" }}>
      <Box sx={{ borderBottom: "1px solid", borderColor: "divider", bgcolor: "common.white" }}>
        <Stack
          direction={{ xs: "column", md: "row" }}
          spacing={2}
          alignItems={{ xs: "flex-start", md: "center" }}
          justifyContent="space-between"
          sx={{ px: { xs: 3, md: 8 }, py: 3 }}
        >
          <Box>
            <Typography variant="h5" fontWeight={700} color="text.primary">
              System Settings
            </Typography>
            <Stack direction="row" spacing={1} alignItems="center" sx={{ mt: 1, color: "text.secondary" }}>
              <Link component={RouterLink} to="/karnovate" color="inherit" underline="hover">
                Home
              </Link>
              <Typography variant="body2">/</Typography>
              <Link component={RouterLink} to="/karnovate/settings" color="inherit" underline="hover">
                IAM
              </Link>
              <Typography variant="body2">/</Typography>
              <Typography variant="body2" color="text.primary">
                System Settings
              </Typography>
            </Stack>
          </Box>
          <Stack direction="row" spacing={2}>
            <Button variant="outlined" startIcon={<RotateCw size={16} />}>
              Change History
            </Button>
            <Button variant="contained">Save All Changes</Button>
          </Stack>
        </Stack>
      </Box>

      <Stack direction={{ xs: "column", lg: "row" }} spacing={3} sx={{ px: { xs: 3, md: 8 }, py: 4 }}>
        <Card sx={{ width: { xs: "100%", lg: 320 }, p: 3 }}>
          <Typography variant="subtitle2" fontWeight={700} color="text.primary">
            Configuration
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5, mb: 2 }}>
            Manage system-wide settings
          </Typography>
          <Stack spacing={1}>
            {settingsMenu.map((item) => {
              const Icon = item.icon;
              return (
                <Box
                  key={item.label}
                  component={RouterLink}
                  to={item.to}
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1.5,
                    px: 2,
                    py: 1.5,
                    borderRadius: 2,
                    textDecoration: "none",
                    color: item.active ? "primary.main" : "text.secondary",
                    bgcolor: item.active ? "primary.50" : "transparent",
                    borderLeft: item.active ? "3px solid" : "3px solid transparent",
                    borderLeftColor: item.active ? "primary.main" : "transparent",
                    "&:hover": { bgcolor: "action.hover" },
                  }}
                >
                  <Icon size={18} />
                  <Typography variant="body2" fontWeight={item.active ? 600 : 500} color="inherit">
                    {item.label}
                  </Typography>
                </Box>
              );
            })}
          </Stack>
        </Card>

        <Box sx={{ flex: 1 }}>
          <Card sx={{ p: { xs: 3, md: 4 } }}>
            <Stack
              direction={{ xs: "column", md: "row" }}
              spacing={2}
              alignItems={{ xs: "flex-start", md: "center" }}
              justifyContent="space-between"
              sx={{ mb: 3 }}
            >
              <Box>
                <Typography variant="h6" fontWeight={700} color="text.primary">
                  API Key <Box component="span" fontWeight={500}>Management</Box>
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Secure access to system resources
                </Typography>
              </Box>
              <Typography variant="caption" color="text.secondary">
                Last updated: Dec 28, 2024 at 4:15 PM
              </Typography>
            </Stack>

            <Stack direction="row" justifyContent="flex-end" sx={{ mb: 3 }}>
              <Button variant="contained" startIcon={<Key size={16} />}>
                Generate Key
              </Button>
            </Stack>

            <Stack spacing={3}>
              {apiKeys.map((apiKey) => (
                <Card key={apiKey.id} variant="outlined" sx={{ p: 3 }}>
                  <Stack direction={{ xs: "column", md: "row" }} spacing={2} justifyContent="space-between">
                    <Stack direction="row" spacing={2} alignItems="center">
                      <Box
                        sx={{
                          width: 8,
                          height: 8,
                          borderRadius: "50%",
                          bgcolor: apiKey.environment === "Production" ? "success.main" : "primary.main",
                        }}
                      />
                      <Box>
                        <Typography variant="subtitle1" fontWeight={600} color="text.primary">
                          {apiKey.name}
                        </Typography>
                        <Chip
                          label={apiKey.status}
                          size="small"
                          color={apiKey.status === "Active" ? "success" : "default"}
                          sx={{ mt: 1 }}
                        />
                      </Box>
                    </Stack>

                    <Stack direction="row" spacing={1}>
                      <IconButton
                        onClick={() => copyToClipboard(showKey[apiKey.id] ? apiKey.fullKey : apiKey.key)}
                        aria-label="copy"
                      >
                        <Copy size={16} />
                      </IconButton>
                      <IconButton onClick={() => toggleKeyVisibility(apiKey.id)} aria-label="toggle visibility">
                        {showKey[apiKey.id] ? <EyeOff size={16} /> : <Eye size={16} />}
                      </IconButton>
                      <IconButton aria-label="delete">
                        <Trash2 size={16} />
                      </IconButton>
                    </Stack>
                  </Stack>

                  <Box sx={{ mt: 3 }}>
                    <Typography variant="caption" color="text.secondary" display="block" gutterBottom>
                      API Key
                    </Typography>
                    <Box
                      sx={{
                        bgcolor: "grey.50",
                        borderRadius: 2,
                        border: "1px solid",
                        borderColor: "divider",
                        px: 2,
                        py: 1.5,
                        fontFamily: "'JetBrains Mono', 'SFMono-Regular', monospace",
                        fontSize: 14,
                        wordBreak: "break-all",
                      }}
                    >
                      {showKey[apiKey.id] ? apiKey.fullKey : apiKey.key}
                    </Box>
                  </Box>

                  <Stack
                    direction={{ xs: "column", md: "row" }}
                    spacing={2}
                    alignItems={{ xs: "flex-start", md: "center" }}
                    justifyContent="space-between"
                    sx={{ mt: 3 }}
                  >
                    <Box>
                      <Typography variant="caption" color="text.secondary" display="block" gutterBottom>
                        Permissions
                      </Typography>
                      <Stack direction="row" spacing={1} flexWrap="wrap">
                        {apiKey.permissions.map((permission) => (
                          <Chip
                            key={permission}
                            size="small"
                            label={permission}
                            color={permission === "admin" ? "primary" : "default"}
                            variant={permission === "admin" ? "filled" : "outlined"}
                          />
                        ))}
                      </Stack>
                    </Box>

                    {apiKey.requests ? (
                      <Typography variant="body2" color="primary.main">
                        {apiKey.requests}
                      </Typography>
                    ) : null}
                  </Stack>

                  <Divider sx={{ my: 2 }} />
                  <Typography variant="caption" color="text.secondary">
                    Created: {apiKey.created} | Last used: {apiKey.lastUsed}
                  </Typography>
                </Card>
              ))}
            </Stack>
          </Card>
        </Box>
      </Stack>
    </Box>
  );
}
