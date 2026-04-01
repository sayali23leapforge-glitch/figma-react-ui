import { Link as RouterLink } from "react-router";
import {
  Box,
  Stack,
  Typography,
  Card,
  Button,
  TextField,
  MenuItem,
  Chip,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Avatar,
  Link,
} from "@mui/material";
import {
  Search,
  Filter,
  Download,
  AlertTriangle,
  Key,
  CheckCircle,
  XCircle,
} from "lucide-react";

export function TokensAuditLog() {
  const events = [
    {
      timestamp: "Dec 22, 2024 2:43 PM",
      event: "Token Revoked",
      detail: "Production API Key deleted",
      user: "Michael Chen",
      role: "Super Admin",
      product: "IAM Security",
      version: "v2.1.0",
      resource: "tok_prod_a8f3j2k9lm1n4p7q2",
      resourceLabel: "Production API Key",
      ip: "192.168.1.100",
      status: "Critical",
      statusColor: "error",
      icon: XCircle,
    },
    {
      timestamp: "Dec 22, 2024 2:43 PM",
      event: "Token Revocation Initiated",
      detail: "Revocation process started",
      user: "Michael Chen",
      role: "Super Admin",
      product: "IAM Security",
      version: "v2.1.0",
      resource: "tok_prod_a8f3j2k9lm1n4p7q2",
      resourceLabel: "Production API Key",
      ip: "192.168.1.100",
      status: "Warning",
      statusColor: "warning",
      icon: AlertTriangle,
    },
    {
      timestamp: "Dec 22, 2024 1:12 PM",
      event: "Token Used",
      detail: "API request authenticated",
      user: "API Client",
      role: "Automated System",
      product: "IAM Security",
      version: "v2.1.0",
      resource: "tok_prod_a8f3j2k9lm1n4p7q2",
      resourceLabel: "Production API Key",
      ip: "203.0.113.45",
      status: "Success",
      statusColor: "success",
      icon: Key,
    },
    {
      timestamp: "Dec 22, 2024 11:30 AM",
      event: "Authentication Failed",
      detail: "Invalid token used",
      user: "Unknown",
      role: "Unauthorized",
      product: "IAM Security",
      version: "v2.1.0",
      resource: "-",
      resourceLabel: "No valid token",
      ip: "-",
      status: "Failed",
      statusColor: "error",
      icon: XCircle,
    },
  ];

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#f5f7fb", p: { xs: 3, md: 6 } }}>
      <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ xs: "flex-start", md: "center" }} justifyContent="space-between" sx={{ mb: 4 }}>
        <Box>
          <Typography variant="h5" fontWeight={700} color="text.primary">
            Product Access Management
          </Typography>
          <Stack direction="row" spacing={1} alignItems="center" sx={{ mt: 1, color: "text.secondary" }}>
            <Link component={RouterLink} to="/karnovate" underline="hover" color="inherit">
              Home
            </Link>
            <Typography variant="body2">/</Typography>
            <Link component={RouterLink} to="/karnovate/apps" underline="hover" color="inherit">
              Products
            </Link>
            <Typography variant="body2">/</Typography>
            <Typography variant="body2" color="text.primary">
              Access Management
            </Typography>
          </Stack>
        </Box>
        <Button variant="contained" color="warning">
          New Product
        </Button>
      </Stack>

      <Card sx={{ p: { xs: 3, md: 4 }, mb: 3 }}>
        <Stack direction={{ xs: "column", md: "row" }} spacing={3} alignItems={{ xs: "flex-start", md: "center" }} justifyContent="space-between">
          <Stack direction="row" spacing={2} alignItems="center">
            <Box
              sx={{
                width: 64,
                height: 64,
                borderRadius: 3,
                bgcolor: "primary.main",
                color: "common.white",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: 700,
                fontSize: 24,
              }}
            >
              IAM
            </Box>
            <Box>
              <Typography variant="h6" fontWeight={700} color="text.primary">
                IAM Security Suite
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Identity and Access Management Platform
              </Typography>
              <Stack direction="row" spacing={1} alignItems="center" sx={{ mt: 1 }}>
                <Chip label="Active" size="small" color="success" />
                <Typography variant="caption" color="text.secondary">
                  Version 2.1.0
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  247 Users
                </Typography>
              </Stack>
            </Box>
          </Stack>
          <Stack direction="row" spacing={2}>
            <Button variant="outlined">Configure</Button>
            <Button variant="contained">Save</Button>
          </Stack>
        </Stack>

        <Stack direction={{ xs: "column", md: "row" }} spacing={2} sx={{ mt: 3, borderTop: "1px solid", borderColor: "divider", pt: 2 }}>
          {[
            "Overview",
            "Users",
            "Roles",
            "Features",
            "Tokens",
          ].map((tab) => (
            <Button key={tab} variant={tab === "Tokens" ? "contained" : "text"}>
              {tab}
            </Button>
          ))}
        </Stack>
      </Card>

      <Card sx={{ p: { xs: 3, md: 4 } }}>
        <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ xs: "flex-start", md: "center" }} justifyContent="space-between" sx={{ mb: 3 }}>
          <Box>
            <Typography variant="h6" fontWeight={700} color="text.primary">
              Audit Log
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Detailed log of all token-related activities and security events
            </Typography>
          </Box>
          <Stack direction="row" spacing={2}>
            <Button variant="outlined" startIcon={<Filter size={16} />}>
              Filter
            </Button>
            <Button variant="outlined" startIcon={<Download size={16} />}>
              Export
            </Button>
          </Stack>
        </Stack>

        <Stack spacing={2} sx={{ mb: 3 }}>
          <Stack direction={{ xs: "column", md: "row" }} spacing={2}>
            <TextField
              fullWidth
              placeholder="Search audit logs..."
              InputProps={{
                startAdornment: (
                  <Box sx={{ mr: 1.5, display: "flex", alignItems: "center" }}>
                    <Search size={18} />
                  </Box>
                ),
              }}
            />
            <TextField select defaultValue="all-events" sx={{ minWidth: 200 }}>
              <MenuItem value="all-events">All Events</MenuItem>
              <MenuItem value="token-created">Token Created</MenuItem>
              <MenuItem value="token-revoked">Token Revoked</MenuItem>
              <MenuItem value="token-used">Token Used</MenuItem>
              <MenuItem value="auth-failed">Authentication Failed</MenuItem>
            </TextField>
            <TextField select defaultValue="all-users" sx={{ minWidth: 180 }}>
              <MenuItem value="all-users">All Users</MenuItem>
              <MenuItem value="michael">Michael Chen</MenuItem>
              <MenuItem value="api-client">API Client</MenuItem>
            </TextField>
            <TextField select defaultValue="all-products" sx={{ minWidth: 180 }}>
              <MenuItem value="all-products">All Products</MenuItem>
              <MenuItem value="iam">IAM Security</MenuItem>
              <MenuItem value="hrm">HRM</MenuItem>
            </TextField>
          </Stack>

          <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems="center">
            <Chip label="Product: IAM Security Suite" color="primary" variant="outlined" />
            <TextField select defaultValue="24h" sx={{ minWidth: 180 }}>
              <MenuItem value="24h">Last 24 hours</MenuItem>
              <MenuItem value="7d">Last 7 days</MenuItem>
              <MenuItem value="30d">Last 30 days</MenuItem>
              <MenuItem value="custom">Custom Range</MenuItem>
            </TextField>
          </Stack>
        </Stack>

        <Box sx={{ overflowX: "auto" }}>
          <Table>
            <TableHead sx={{ bgcolor: "grey.50" }}>
              <TableRow>
                <TableCell>Timestamp</TableCell>
                <TableCell>Event</TableCell>
                <TableCell>User</TableCell>
                <TableCell>Product</TableCell>
                <TableCell>Resource</TableCell>
                <TableCell>IP Address</TableCell>
                <TableCell>Status</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {events.map((event) => {
                const Icon = event.icon;
                return (
                  <TableRow key={event.timestamp} hover>
                    <TableCell>
                      <Typography variant="body2" fontWeight={600} color="text.primary">
                        {event.timestamp.split(" ").slice(0, 2).join(" ")}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {event.timestamp.split(" ").slice(2).join(" ")}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Stack direction="row" spacing={2} alignItems="center">
                        <Box
                          sx={{
                            width: 32,
                            height: 32,
                            borderRadius: 2,
                            bgcolor: "grey.100",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          <Icon size={16} />
                        </Box>
                        <Box>
                          <Typography variant="subtitle2" fontWeight={600} color="text.primary">
                            {event.event}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            {event.detail}
                          </Typography>
                        </Box>
                      </Stack>
                    </TableCell>
                    <TableCell>
                      <Stack direction="row" spacing={1.5} alignItems="center">
                        <Avatar>{event.user.charAt(0)}</Avatar>
                        <Box>
                          <Typography variant="subtitle2" fontWeight={600} color="text.primary">
                            {event.user}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            {event.role}
                          </Typography>
                        </Box>
                      </Stack>
                    </TableCell>
                    <TableCell>
                      <Typography variant="subtitle2" fontWeight={600} color="text.primary">
                        {event.product}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {event.version}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" sx={{ fontFamily: "'JetBrains Mono', monospace" }}>
                        {event.resource}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {event.resourceLabel}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" color="text.secondary">
                        {event.ip}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Chip label={event.status} size="small" color={event.statusColor as any} />
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </Box>

        <Stack direction={{ xs: "column", sm: "row" }} spacing={2} alignItems={{ xs: "flex-start", sm: "center" }} justifyContent="space-between" sx={{ mt: 3 }}>
          <Typography variant="body2" color="text.secondary">
            Showing 1-4 of 247 events
          </Typography>
          <Stack direction="row" spacing={1}>
            <Button variant="outlined" size="small">Prev</Button>
            <Button variant="contained" size="small">1</Button>
            <Button variant="outlined" size="small">2</Button>
            <Button variant="outlined" size="small">3</Button>
            <Button variant="outlined" size="small">25</Button>
            <Button variant="outlined" size="small">Next</Button>
          </Stack>
        </Stack>
      </Card>
    </Box>
  );
}
