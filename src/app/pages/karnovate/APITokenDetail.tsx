import { Shield, Users, Key, Eye, EyeOff } from "lucide-react";
import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Grid,
  Stack,
  Typography,
} from "@mui/material";
import { useState } from "react";

export function APITokenDetail() {
  const [showToken, setShowToken] = useState(false);

  const tokenData = {
    name: "Production API Key",
    id: "tok_prod_a8r3g5j3km4s2q2",
    key: "sk-prod-123456789abcdef...",
    type: "Admin Access",
    environment: "Production",
    status: "Active",
    created: "Dec 15, 2024",
    expires: "Dec 15, 2025",
    lastUsed: "2 hours ago",
  };

  const stats = {
    totalRequests: "142,847",
    successRate: "99.8%",
    errorRate: "0.2%",
    avgResponseTime: "247ms",
  };

  const permissions = [
    { name: "Read Access", description: "All resources", enabled: true },
    { name: "Write Access", description: "All resources", enabled: true },
    { name: "Delete Access", description: "Limited resources", enabled: true },
    { name: "User Management", description: "Full control", enabled: true },
    { name: "Role Management", description: "Full control", enabled: true },
    { name: "Analytics Access", description: "Read only", enabled: true },
  ];

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" fontWeight={700} sx={{ mb: 1 }}>
        API Token Detail
      </Typography>
      <Typography color="text.secondary" sx={{ mb: 3 }}>
        {tokenData.name} · {tokenData.environment}
      </Typography>

      <Grid container spacing={2} sx={{ mb: 3 }}>
        {[
          { label: "Total Requests", value: stats.totalRequests, icon: Users },
          { label: "Success Rate", value: stats.successRate, icon: Shield },
          { label: "Error Rate", value: stats.errorRate, icon: Shield },
          { label: "Avg Response", value: stats.avgResponseTime, icon: Key },
        ].map((stat) => (
          <Grid item xs={12} md={6} lg={3} key={stat.label}>
            <Card variant="outlined" sx={{ borderRadius: 3 }}>
              <CardContent>
                <stat.icon size={18} />
                <Typography variant="h6" fontWeight={700}>
                  {stat.value}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {stat.label}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Grid container spacing={3}>
        <Grid item xs={12} lg={8}>
          <Card variant="outlined" sx={{ borderRadius: 3, mb: 3 }}>
            <CardContent>
              <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
                Token Details
              </Typography>
              <Stack spacing={1}>
                <Typography variant="body2">Token ID: {tokenData.id}</Typography>
                <Typography variant="body2">Created: {tokenData.created}</Typography>
                <Typography variant="body2">Expires: {tokenData.expires}</Typography>
                <Typography variant="body2">Last Used: {tokenData.lastUsed}</Typography>
                <Stack direction="row" spacing={1} sx={{ mt: 1 }}>
                  <Chip label={tokenData.type} color="success" size="small" />
                  <Chip label={tokenData.environment} color="info" size="small" />
                  <Chip label={tokenData.status} color="success" size="small" />
                </Stack>
              </Stack>
              <Stack direction="row" spacing={1} alignItems="center" sx={{ mt: 2 }}>
                <Typography variant="body2" sx={{ fontFamily: "monospace" }}>
                  {showToken ? tokenData.key : "••••••••••••••••••••"}
                </Typography>
                <Button size="small" onClick={() => setShowToken((v) => !v)} startIcon={showToken ? <EyeOff size={14} /> : <Eye size={14} />}>
                  {showToken ? "Hide" : "Show"}
                </Button>
              </Stack>
            </CardContent>
          </Card>

          <Card variant="outlined" sx={{ borderRadius: 3 }}>
            <CardContent>
              <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
                Permissions
              </Typography>
              <Stack spacing={1}>
                {permissions.map((perm) => (
                  <Stack key={perm.name} direction="row" alignItems="center" justifyContent="space-between">
                    <Box>
                      <Typography fontWeight={600}>{perm.name}</Typography>
                      <Typography variant="body2" color="text.secondary">
                        {perm.description}
                      </Typography>
                    </Box>
                    <Chip label={perm.enabled ? "Enabled" : "Disabled"} color={perm.enabled ? "success" : "warning"} size="small" />
                  </Stack>
                ))}
              </Stack>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}
