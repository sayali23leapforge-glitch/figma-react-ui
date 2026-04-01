import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Grid,
  Stack,
  Switch,
  Typography,
} from "@mui/material";

export function AccessPolicies() {
  const policies = [
    { name: "MFA Enforcement", desc: "Require multi-factor authentication for all users", enabled: true, impact: "High", category: "Security" },
    { name: "Password Complexity", desc: "Enforce strong password requirements", enabled: true, impact: "Medium", category: "Security" },
    { name: "Session Timeout", desc: "Auto logout after 30 minutes of inactivity", enabled: true, impact: "Low", category: "Security" },
    { name: "IP Whitelisting", desc: "Restrict access to approved IP addresses", enabled: false, impact: "High", category: "Network" },
    { name: "Device Trust", desc: "Only allow access from trusted devices", enabled: false, impact: "Medium", category: "Device" },
    { name: "Geo-restriction", desc: "Block access from certain countries", enabled: false, impact: "High", category: "Network" },
  ];

  return (
    <Box sx={{ p: 3 }}>
      <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 3 }}>
        <Box>
          <Typography variant="h5" fontWeight={700}>
            Access Policies
          </Typography>
          <Typography color="text.secondary">Security and access rules</Typography>
        </Box>
        <Button variant="contained">+ New Policy</Button>
      </Stack>

      <Grid container spacing={2} sx={{ mb: 3 }}>
        {[
          { label: "Active Policies", value: "3", icon: "✅" },
          { label: "Inactive Policies", value: "3", icon: "⏸️" },
          { label: "High Impact", value: "3", icon: "⚠️" },
        ].map((stat) => (
          <Grid item xs={12} md={4} key={stat.label}>
            <Card variant="outlined" sx={{ borderRadius: 3 }}>
              <CardContent>
                <Box sx={{ fontSize: 24 }}>{stat.icon}</Box>
                <Typography variant="h5" fontWeight={700}>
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

      <Card variant="outlined" sx={{ borderRadius: 3 }}>
        <CardContent>
          <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
            Security Policies
          </Typography>
          <Stack spacing={2}>
            {policies.map((policy) => (
              <Card key={policy.name} variant="outlined" sx={{ borderRadius: 3, bgcolor: policy.enabled ? "#fff" : "#f8fafc" }}>
                <CardContent>
                  <Stack direction="row" alignItems="center" justifyContent="space-between">
                    <Box sx={{ flex: 1 }}>
                      <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1 }}>
                        <Typography fontWeight={700}>{policy.name}</Typography>
                        <Chip
                          label={`${policy.impact} Impact`}
                          color={policy.impact === "High" ? "error" : policy.impact === "Medium" ? "warning" : "info"}
                          size="small"
                        />
                        <Chip label={policy.category} size="small" />
                      </Stack>
                      <Typography variant="body2" color="text.secondary">
                        {policy.desc}
                      </Typography>
                    </Box>
                    <Switch defaultChecked={policy.enabled} />
                  </Stack>
                </CardContent>
              </Card>
            ))}
          </Stack>
        </CardContent>
      </Card>
    </Box>
  );
}
