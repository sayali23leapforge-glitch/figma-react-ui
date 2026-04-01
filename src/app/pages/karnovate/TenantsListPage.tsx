import { useState } from "react";
import { Link as RouterLink } from "react-router";
import {
  Box,
  Stack,
  Typography,
  Card,
  Button,
  TextField,
  MenuItem,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Avatar,
  Chip,
  IconButton,
  Menu,
  Link,
} from "@mui/material";
import { Search, UserPlus, Users, Settings as SettingsIcon, MoreVertical } from "lucide-react";

export function TenantsListPage() {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const tenants = [
    {
      id: 1,
      name: "Acme Corporation",
      domain: "acme.corp",
      initials: "AC",
      initialsColor: "#2563eb",
      status: "Active",
      statusColor: "success",
      users: 247,
      created: "Jan 15, 2024",
    },
    {
      id: 2,
      name: "TechnoLogic Inc",
      domain: "techno.logic",
      initials: "TL",
      initialsColor: "#16a34a",
      status: "Active",
      statusColor: "success",
      users: 156,
      created: "Feb 5, 2024",
    },
    {
      id: 3,
      name: "GlobalSoft",
      domain: "global.soft",
      initials: "GS",
      initialsColor: "#f97316",
      status: "Suspended",
      statusColor: "warning",
      users: 89,
      created: "Dec 20, 2023",
    },
    {
      id: 4,
      name: "InnovateDigital",
      domain: "innovate.digital",
      initials: "ID",
      initialsColor: "#7c3aed",
      status: "Active",
      statusColor: "success",
      users: 312,
      created: "Mar 8, 2024",
    },
    {
      id: 5,
      name: "CloudSync Pro",
      domain: "cloudsync.pro",
      initials: "CS",
      initialsColor: "#3b82f6",
      status: "Inactive",
      statusColor: "error",
      users: 45,
      created: "Nov 12, 2023",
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
            <Typography variant="h4" fontWeight={800} color="text.primary">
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
          <Button variant="contained">Add Tenant</Button>
        </Stack>
      </Box>

      <Box sx={{ p: { xs: 3, md: 6 } }}>
        <Card sx={{ p: 0, overflow: "hidden" }}>
          <Box sx={{ px: 3, py: 2.5, borderBottom: "1px solid", borderColor: "divider" }}>
            <Typography variant="h6" fontWeight={700} color="text.primary">
              Manage Tenants
            </Typography>
          </Box>

          <Stack
            direction={{ xs: "column", md: "row" }}
            spacing={2}
            sx={{ px: 3, py: 2.5, borderBottom: "1px solid", borderColor: "divider" }}
          >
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
            <TextField select defaultValue="all-status" sx={{ minWidth: 180 }}>
              <MenuItem value="all-status">All Status</MenuItem>
              <MenuItem value="active">Active</MenuItem>
              <MenuItem value="suspended">Suspended</MenuItem>
              <MenuItem value="inactive">Inactive</MenuItem>
            </TextField>
          </Stack>

          <Box sx={{ overflowX: "auto" }}>
            <Table>
              <TableHead sx={{ bgcolor: "grey.50" }}>
                <TableRow>
                  <TableCell sx={{ fontWeight: 700, textTransform: "uppercase", fontSize: 12, color: "text.secondary" }}>
                    Tenant
                  </TableCell>
                  <TableCell sx={{ fontWeight: 700, textTransform: "uppercase", fontSize: 12, color: "text.secondary" }}>
                    Status
                  </TableCell>
                  <TableCell sx={{ fontWeight: 700, textTransform: "uppercase", fontSize: 12, color: "text.secondary" }}>
                    Users
                  </TableCell>
                  <TableCell sx={{ fontWeight: 700, textTransform: "uppercase", fontSize: 12, color: "text.secondary" }}>
                    Created
                  </TableCell>
                  <TableCell sx={{ fontWeight: 700, textTransform: "uppercase", fontSize: 12, color: "text.secondary" }}>
                    Actions
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {tenants.map((tenant) => (
                  <TableRow key={tenant.id} hover>
                    <TableCell>
                      <Stack direction="row" spacing={2} alignItems="center">
                        <Avatar sx={{ bgcolor: tenant.initialsColor, fontWeight: 700 }}>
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
                      <Chip label={tenant.status} size="small" color={tenant.statusColor as any} />
                    </TableCell>
                    <TableCell>
                      <Typography variant="subtitle2" fontWeight={600} color="text.primary">
                        {tenant.users}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" color="text.secondary">
                        {tenant.created}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Stack direction="row" spacing={1}>
                        <IconButton size="small">
                          <UserPlus size={16} />
                        </IconButton>
                        <IconButton size="small">
                          <SettingsIcon size={16} />
                        </IconButton>
                        <IconButton size="small" onClick={(e) => setAnchorEl(e.currentTarget)}>
                          <MoreVertical size={16} />
                        </IconButton>
                      </Stack>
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
              Showing 1 to 5 of 8 tenants
            </Typography>
            <Stack direction="row" spacing={1}>
              <Button variant="outlined" size="small" disabled>
                Previous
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

      <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={() => setAnchorEl(null)}>
        <MenuItem>View Details</MenuItem>
        <MenuItem>Edit Tenant</MenuItem>
        <MenuItem>Manage Users</MenuItem>
        <MenuItem sx={{ color: "error.main" }}>Suspend Tenant</MenuItem>
      </Menu>
    </Box>
  );
}
