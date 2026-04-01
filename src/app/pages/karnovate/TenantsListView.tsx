import { useState } from "react";
import { Link as RouterLink } from "react-router";
import {
  Box,
  Stack,
  Typography,
  Card,
  Button,
  Chip,
  TextField,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Checkbox,
  Avatar,
  Link,
} from "@mui/material";
import { Shield, Users, Building2, CheckCircle, Filter, Download, LayoutGrid, X, Crown, Search } from "lucide-react";

export function TenantsListView() {
  const [activeFilters, setActiveFilters] = useState([
    { label: "Status: Active", value: "status-active" },
    { label: "Plan: Enterprise", value: "plan-enterprise" },
  ]);

  const stats = [
    { icon: Building2, label: "Total Tenants", value: "8" },
    { icon: CheckCircle, label: "Active Tenants", value: "6" },
    { icon: Crown, label: "Enterprise Plans", value: "3" },
    { icon: Users, label: "Total Users", value: "247" },
  ];

  const tenants = [
    {
      initials: "AC",
      initialsColor: "#2563eb",
      name: "Acme Corporation",
      id: "TNT-001",
      domain: "acme.example.com",
      subscription: "Enterprise",
      users: 47,
      status: "Active",
      statusColor: "success",
      created: "Jan 15, 2024",
    },
    {
      initials: "GS",
      initialsColor: "#0f766e",
      name: "GlobalSync Inc",
      id: "TNT-002",
      domain: "globalsync.app",
      subscription: "Enterprise",
      users: 89,
      status: "Active",
      statusColor: "success",
      created: "Dec 8, 2023",
    },
    {
      initials: "TI",
      initialsColor: "#f97316",
      name: "TechInnovate",
      id: "TNT-003",
      domain: "techinnovate.io",
      subscription: "Professional",
      users: 32,
      status: "Active",
      statusColor: "success",
      created: "Nov 22, 2023",
    },
    {
      initials: "DS",
      initialsColor: "#db2777",
      name: "DataStream Co",
      id: "TNT-004",
      domain: "datastream.net",
      subscription: "Enterprise",
      users: 56,
      status: "Suspended",
      statusColor: "warning",
      created: "Oct 5, 2023",
    },
    {
      initials: "CS",
      initialsColor: "#0891b2",
      name: "CloudSphere Ltd",
      id: "TNT-005",
      domain: "cloudsphere.com",
      subscription: "Starter",
      users: 12,
      status: "Active",
      statusColor: "success",
      created: "Feb 1, 2024",
    },
  ];

  const removeFilter = (value: string) => {
    setActiveFilters(activeFilters.filter((filter) => filter.value !== value));
  };

  const clearAllFilters = () => {
    setActiveFilters([]);
  };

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
          <Button variant="contained" color="warning">
            Add Tenant
          </Button>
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
                <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                  {stat.label}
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
            <Button variant="outlined" startIcon={<Filter size={16} />}>
              Filters
            </Button>
          </Stack>

          {activeFilters.length > 0 && (
            <Stack direction="row" spacing={1} flexWrap="wrap" alignItems="center" sx={{ mt: 2 }}>
              <Typography variant="body2" color="text.secondary">
                Active Filters:
              </Typography>
              {activeFilters.map((filter) => (
                <Chip
                  key={filter.value}
                  label={filter.label}
                  onDelete={() => removeFilter(filter.value)}
                  deleteIcon={<X size={12} />}
                  color="primary"
                  variant="outlined"
                />
              ))}
              <Button variant="text" size="small" onClick={clearAllFilters} sx={{ textTransform: "none" }}>
                Clear All
              </Button>
            </Stack>
          )}
        </Card>

        <Card sx={{ overflow: "hidden" }}>
          <Stack
            direction={{ xs: "column", md: "row" }}
            spacing={2}
            alignItems={{ xs: "flex-start", md: "center" }}
            justifyContent="space-between"
            sx={{ px: 3, py: 2.5, borderBottom: "1px solid", borderColor: "divider" }}
          >
            <Stack direction="row" spacing={2} alignItems="center">
              <Checkbox />
              <Typography variant="body2" color="text.secondary">
                Select all
              </Typography>
            </Stack>
            <Stack direction="row" spacing={1}>
              <Button variant="outlined" size="small" startIcon={<Download size={16} />}>
                Export
              </Button>
              <Button variant="outlined" size="small" startIcon={<LayoutGrid size={16} />}>
                View
              </Button>
            </Stack>
          </Stack>

          <Box sx={{ overflowX: "auto" }}>
            <Table>
              <TableHead sx={{ bgcolor: "grey.50" }}>
                <TableRow>
                  <TableCell />
                  <TableCell>Tenant</TableCell>
                  <TableCell>Domain</TableCell>
                  <TableCell>Subscription</TableCell>
                  <TableCell>Users</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell>Created</TableCell>
                  <TableCell>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {tenants.map((tenant) => (
                  <TableRow key={tenant.id} hover>
                    <TableCell>
                      <Checkbox />
                    </TableCell>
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
                            {tenant.id}
                          </Typography>
                        </Box>
                      </Stack>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" color="text.primary">
                        {tenant.domain}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={tenant.subscription}
                        size="small"
                        color={tenant.subscription === "Enterprise" ? "secondary" : tenant.subscription === "Professional" ? "primary" : "default"}
                        icon={tenant.subscription === "Enterprise" ? <Crown size={14} /> : undefined}
                        variant="outlined"
                      />
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" color="text.primary">
                        {tenant.users}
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
                      <Button variant="text" size="small">
                        Actions
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Box>

          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={2}
            alignItems={{ xs: "flex-start", sm: "center" }}
            justifyContent="space-between"
            sx={{ px: 3, py: 2.5, borderTop: "1px solid", borderColor: "divider" }}
          >
            <Typography variant="body2" color="text.secondary">
              Showing 1-5 of 8 tenants
            </Typography>
            <Stack direction="row" spacing={1}>
              <Button variant="outlined" size="small">
                Prev
              </Button>
              <Button variant="contained" size="small">
                1
              </Button>
              <Button variant="outlined" size="small">
                2
              </Button>
              <Button variant="outlined" size="small">
                Next
              </Button>
            </Stack>
          </Stack>
        </Card>
      </Box>
    </Box>
  );
}
