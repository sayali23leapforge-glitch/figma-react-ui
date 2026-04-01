import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Grid,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";

export function APIKeysManagement() {
  const apiKeys = [
    { name: "Production API Key", key: "sk_live_abc123...", created: "Jan 15, 2024", lastUsed: "2 hours ago", status: "Active", requests: "1.2M" },
    { name: "Development API Key", key: "sk_dev_xyz789...", created: "Dec 10, 2023", lastUsed: "5 minutes ago", status: "Active", requests: "450K" },
    { name: "Testing API Key", key: "sk_test_def456...", created: "Nov 22, 2023", lastUsed: "Never", status: "Inactive", requests: "0" },
  ];

  return (
    <Box sx={{ p: 3 }}>
      <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 3 }}>
        <Box>
          <Typography variant="h5" fontWeight={700}>
            API Keys Management
          </Typography>
          <Typography color="text.secondary">Generate and manage API keys</Typography>
        </Box>
        <Button variant="contained">+ Generate New Key</Button>
      </Stack>

      <Grid container spacing={2} sx={{ mb: 3 }}>
        {[
          { label: "Total Keys", value: "12", icon: "🔑" },
          { label: "Active Keys", value: "8", icon: "✅" },
          { label: "API Calls Today", value: "45.2K", icon: "📊" },
          { label: "Rate Limit Usage", value: "67%", icon: "⚡" },
        ].map((stat) => (
          <Grid item xs={12} md={6} lg={3} key={stat.label}>
            <Card variant="outlined" sx={{ borderRadius: 3 }}>
              <CardContent>
                <Box sx={{ fontSize: 22 }}>{stat.icon}</Box>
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
            API Keys
          </Typography>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Key Name</TableCell>
                <TableCell>API Key</TableCell>
                <TableCell>Created</TableCell>
                <TableCell>Last Used</TableCell>
                <TableCell>Requests</TableCell>
                <TableCell>Status</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {apiKeys.map((key) => (
                <TableRow key={key.name} hover>
                  <TableCell>{key.name}</TableCell>
                  <TableCell>
                    <code>{key.key}</code>
                  </TableCell>
                  <TableCell>{key.created}</TableCell>
                  <TableCell>{key.lastUsed}</TableCell>
                  <TableCell>{key.requests}</TableCell>
                  <TableCell>
                    <Chip label={key.status} color={key.status === "Active" ? "success" : "warning"} size="small" />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </Box>
  );
}
