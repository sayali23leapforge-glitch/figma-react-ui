import { Link as RouterLink } from "react-router";
import {
  Box,
  Stack,
  Typography,
  Card,
  Button,
  Chip,
  TextField,
  MenuItem,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Avatar,
  IconButton,
  Link,
} from "@mui/material";
import { Shield, Users, Building2, TrendingUp, DollarSign, Eye, Filter, Download, Search, MoreVertical } from "lucide-react";

export function TenantsOverviewDashboard() {
  const stats = [
    {
      icon: Building2,
      label: "Total Tenants",
      value: "8",
      change: "+2 this month",
      changeColor: "success.main",
    },
    {
      icon: TrendingUp,
      label: "Active Tenants",
      value: "7",
      change: "87.5% active",
      changeColor: "success.main",
    },
    {
      icon: Users,
      label: "Total Users",
      value: "1,247",
      change: "Across all tenants",
      changeColor: "text.secondary",
    },
    {
      icon: DollarSign,
      label: "Monthly Revenue",
      value: "$12.4K",
      change: "+18% growth",
      changeColor: "success.main",
    },
  ];

  const tenants = [
    {
      initials: "AC",
      initialsColor: "#2563eb",
      name: "Acme Corporation",
      domain: "acme.karnovate.com",
      plan: "Enterprise",
      planColor: "secondary",
      users: 247,
      revenue: "$2,990/mo",
      status: "Active",
      statusColor: "success",
      created: "Jan 15, 2024",
    },
    {
      initials: "TC",
      initialsColor: "#0f766e",
      name: "TechCorp Solutions",
      domain: "techcorp.karnovate.com",
      plan: "Professional",
      planColor: "primary",
      users: 89,
      revenue: "$1,290/mo",
      status: "Active",
      statusColor: "success",
      created: "Dec 8, 2023",
    },
    {
      initials: "SI",
      initialsColor: "#f97316",
      name: "StartupInc",
      domain: "startup.karnovate.com",
      plan: "Starter",
      planColor: "default",
      users: 12,
      revenue: "$290/mo",
      status: "Active",
      statusColor: "success",
      created: "Feb 2, 2024",
    },
    {
      initials: "DL",
      initialsColor: "#db2777",
      name: "DigitalLogic Ltd",
      domain: "digitallogic.karnovate.com",
      plan: "Professional",
      planColor: "primary",
      users: 156,
      revenue: "$1,890/mo",
      status: "Suspended",
      statusColor: "warning",
      created: "Nov 20, 2023",
    },
    {
      initials: "IS",
      initialsColor: "#4f46e5",
      name: "InnovateSoft",
      domain: "innovate.karnovate.com",
      plan: "Enterprise",
      planColor: "secondary",
      users: 342,
      revenue: "$3,490/mo",
      status: "Active",
      statusColor: "success",
      created: "Oct 5, 2023",
    },
    {
      initials: "CW",
      initialsColor: "#0891b2",
      name: "CloudWorks",
      domain: "cloudworks.karnovate.com",
      plan: "Starter",
      planColor: "default",
      users: 8,
      revenue: "$190/mo",
      status: "Active",
      statusColor: "success",
      created: "Jan 28, 2024",
    },
  ];

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#f5f7fb" }}>
      <Box sx={{ bgcolor: "common.white", borderBottom: "1px solid", borderColor: "divider" }}>
        <Stack
          direction={{ xs: "column", md: "row" }}
          spacing={2}
          alignItems={{ xs: "flex-start", md: "center" }}
          justifyContent="space-between"
          sx={{ px: { xs: 3, md: 8 }, py: 3 }}
        >
          <Box>
            <Typography variant="h5" fontWeight={700} color="text.primary">
              Tenants
            </Typography>
            <Stack direction="row" spacing={1} alignItems="center" sx={{ mt: 1, color: "text.secondary" }}>
              <Link component={RouterLink} to="/karnovate" underline="hover" color="inherit">
                Home
              </Link>
              <Typography variant="body2">/</Typography>
              <Link component={RouterLink} to="/karnovate/iam" underline="hover" color="inherit">
                IAM
              </Link>
              <Typography variant="body2">/</Typography>
              <Typography variant="body2" color="text.primary">
                Tenants
              </Typography>
            </Stack>
          </Box>
          <Stack direction="row" spacing={2}>
            <Button variant="outlined" startIcon={<Download size={16} />}>
              Export Data
            </Button>
            <Button variant="contained">Add Tenant</Button>
          </Stack>
        </Stack>
      </Box>

      <Box sx={{ px: { xs: 3, md: 8 }, py: 4 }}>
        <Stack direction={{ xs: "column", md: "row" }} spacing={3} sx={{ mb: 3 }}>
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <Card key={stat.label} sx={{ p: 3, flex: 1 }}>
                <Box
                  sx={{
                    width: 48,
                    height: 48,
                    borderRadius: 2,
                    bgcolor: "grey.100",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Icon size={22} />
                </Box>
                <Typography variant="h4" fontWeight={700} color="text.primary" sx={{ mt: 2 }}>
                  {stat.value}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {stat.label}
                </Typography>
                <Typography variant="caption" color={stat.changeColor} sx={{ mt: 1, display: "block" }}>
                  {stat.change}
                </Typography>
              </Card>
            );
          })}
        </Stack>

        <Card sx={{ p: 3, mb: 3 }}>
          <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ xs: "stretch", md: "center" }}>
            <TextField
              fullWidth
              placeholder="Search tenants..."
              InputProps={{
                startAdornment: (
                  <Box sx={{ mr: 1.5, display: "flex", alignItems: "center" }}>
                    <Search size={18} />
                  </Box>
                ),
              }}
            />
            <TextField select defaultValue="all-status" sx={{ minWidth: 160 }}>
              <MenuItem value="all-status">All Status</MenuItem>
              <MenuItem value="active">Active</MenuItem>
              <MenuItem value="suspended">Suspended</MenuItem>
            </TextField>
            <TextField select defaultValue="all-plans" sx={{ minWidth: 160 }}>
              <MenuItem value="all-plans">All Plans</MenuItem>
              <MenuItem value="enterprise">Enterprise</MenuItem>
              <MenuItem value="professional">Professional</MenuItem>
              <MenuItem value="starter">Starter</MenuItem>
            </TextField>
            <Button variant="outlined" startIcon={<Filter size={16} />}>
              More Filters
            </Button>
            <Button variant="outlined" startIcon={<Download size={16} />}>
              Export
            </Button>
          </Stack>
        </Card>

        <Card sx={{ overflow: "hidden" }}>
          <Box sx={{ overflowX: "auto" }}>
            <Table>
              <TableHead sx={{ bgcolor: "grey.50" }}>
                <TableRow>
                  <TableCell>Tenant</TableCell>
                  <TableCell>Plan</TableCell>
                  <TableCell>Users</TableCell>
                  <TableCell>Revenue</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell>Created</TableCell>
                  <TableCell>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {tenants.map((tenant) => (
                  <TableRow key={tenant.name} hover>
                    <TableCell>
                      <Stack direction="row" spacing={2} alignItems="center">
                        <Avatar sx={{ bgcolor: tenant.initialsColor, borderRadius: 2, fontWeight: 700 }}>
                          {tenant.initials}
                        </Avatar>
                        <Box>
                          <Typography variant="subtitle2" fontWeight={600} color="text.primary">
                            {tenant.name}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            {tenant.domain}
                          </Typography>
                        </Box>
                      </Stack>
                    </TableCell>
                    <TableCell>
                      <Chip label={tenant.plan} size="small" color={tenant.planColor as any} variant="outlined" />
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" color="text.primary">
                        {tenant.users}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="subtitle2" fontWeight={600} color="text.primary">
                        {tenant.revenue}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Chip label={tenant.status} size="small" color={tenant.statusColor as any} />
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" color="text.primary">
                        {tenant.created}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Stack direction="row" spacing={1}>
                        <IconButton size="small">
                          <Eye size={16} />
                        </IconButton>
                        <IconButton size="small">
                          <MoreVertical size={16} />
                        </IconButton>
                      </Stack>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Box>
        </Card>
      </Box>
    </Box>
  );
}
