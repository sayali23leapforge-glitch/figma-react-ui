import { useState } from "react";
import { Link as RouterLink } from "react-router";
import {
  Box,
  Stack,
  Typography,
  Button,
  Card,
  TextField,
  MenuItem,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Checkbox,
  Avatar,
  Chip,
  IconButton,
  Link,
} from "@mui/material";
import {
  Bell,
  Plus,
  Search,
  Upload,
  Download,
  Filter,
  Shield,
  MoreVertical,
} from "lucide-react";

interface UserData {
  id: string;
  name: string;
  email: string;
  role: string;
  status: "Active" | "Pending" | "Suspended" | "Inactive";
  mfa: "Enabled" | "Disabled";
  lastLogin: string;
  avatar: string;
}

export function UserManagementDesktop() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All Status");
  const [roleFilter, setRoleFilter] = useState("All Roles");
  const [mfaFilter, setMfaFilter] = useState("MFA Status");

  const users: UserData[] = [
    {
      id: "1",
      name: "Sarah Johnson",
      email: "sarah.johnson@company.com",
      role: "Admin",
      status: "Active",
      mfa: "Enabled",
      lastLogin: "2 minutes ago",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=40&h=40&fit=crop",
    },
    {
      id: "2",
      name: "Michael Chen",
      email: "michael.chen@company.com",
      role: "Super Admin",
      status: "Active",
      mfa: "Enabled",
      lastLogin: "5 minutes ago",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop",
    },
    {
      id: "3",
      name: "David Martinez",
      email: "david.martinez@company.com",
      role: "Manager",
      status: "Active",
      mfa: "Disabled",
      lastLogin: "1 hour ago",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=40&h=40&fit=crop",
    },
    {
      id: "4",
      name: "Emily Roberts",
      email: "emily.roberts@company.com",
      role: "User",
      status: "Pending",
      mfa: "Disabled",
      lastLogin: "Never",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop",
    },
    {
      id: "5",
      name: "James Wilson",
      email: "james.wilson@company.com",
      role: "Manager",
      status: "Active",
      mfa: "Enabled",
      lastLogin: "3 hours ago",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop",
    },
  ];

  const getRoleColor = (role: string) => {
    const styles: Record<string, "error" | "secondary" | "primary" | "default" | "success"> = {
      "Super Admin": "error",
      Admin: "secondary",
      Manager: "primary",
      User: "default",
      Viewer: "success",
    };
    return styles[role] ?? "default";
  };

  const getStatusColor = (status: string) => {
    const styles: Record<string, "success" | "warning" | "error" | "default"> = {
      Active: "success",
      Pending: "warning",
      Suspended: "error",
      Inactive: "default",
    };
    return styles[status] ?? "default";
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
              User Management
            </Typography>
            <Stack direction="row" spacing={1} alignItems="center" sx={{ mt: 1, color: "text.secondary" }}>
              <Link component={RouterLink} to="/" underline="hover" color="inherit">
                Home
              </Link>
              <Typography variant="body2">/</Typography>
              <Link component={RouterLink} to="/karnovate" underline="hover" color="inherit">
                IAM
              </Link>
              <Typography variant="body2">/</Typography>
              <Typography variant="body2" color="text.primary">
                Users
              </Typography>
            </Stack>
          </Box>
          <Stack direction="row" spacing={2}>
            <IconButton color="default">
              <Bell size={18} />
            </IconButton>
            <Button variant="outlined" startIcon={<Upload size={16} />}>
              Bulk Import
            </Button>
            <Button variant="contained" color="warning" startIcon={<Plus size={16} />}>
              Create User
            </Button>
          </Stack>
        </Stack>
      </Box>

      <Box sx={{ bgcolor: "common.white", borderBottom: "1px solid", borderColor: "divider", px: { xs: 3, md: 8 }, py: 3 }}>
        <Stack direction={{ xs: "column", lg: "row" }} spacing={2} alignItems={{ xs: "stretch", lg: "center" }}>
          <TextField
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search users by name, email..."
            sx={{ flex: 1, maxWidth: 360 }}
            InputProps={{
              startAdornment: (
                <Box sx={{ mr: 1.5, display: "flex", alignItems: "center" }}>
                  <Search size={16} />
                </Box>
              ),
            }}
          />
          <TextField select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} sx={{ minWidth: 160 }}>
            {[
              "All Status",
              "Active",
              "Pending",
              "Suspended",
              "Inactive",
            ].map((option) => (
              <MenuItem key={option} value={option}>
                {option}
              </MenuItem>
            ))}
          </TextField>
          <TextField select value={roleFilter} onChange={(e) => setRoleFilter(e.target.value)} sx={{ minWidth: 160 }}>
            {[
              "All Roles",
              "Super Admin",
              "Admin",
              "Manager",
              "User",
            ].map((option) => (
              <MenuItem key={option} value={option}>
                {option}
              </MenuItem>
            ))}
          </TextField>
          <TextField select value={mfaFilter} onChange={(e) => setMfaFilter(e.target.value)} sx={{ minWidth: 140 }}>
            {["MFA Status", "Enabled", "Disabled"].map((option) => (
              <MenuItem key={option} value={option}>
                {option}
              </MenuItem>
            ))}
          </TextField>
          <Button variant="contained">Apply Filters</Button>
          <Button variant="text">Reset</Button>
        </Stack>
      </Box>

      <Box sx={{ p: { xs: 3, md: 8 } }}>
        <Card>
          <Stack direction={{ xs: "column", sm: "row" }} spacing={2} alignItems={{ xs: "flex-start", sm: "center" }} justifyContent="space-between" sx={{ px: 3, py: 2.5, borderBottom: "1px solid", borderColor: "divider" }}>
            <Box>
              <Typography variant="h6" fontWeight={700} color="text.primary">
                All Users
              </Typography>
              <Typography variant="body2" color="text.secondary">
                247 total
              </Typography>
            </Box>
            <Stack direction="row" spacing={1}>
              <Button variant="outlined" size="small" startIcon={<Download size={16} />}>
                Export
              </Button>
              <Button variant="outlined" size="small" startIcon={<Filter size={16} />}>
                More Filters
              </Button>
            </Stack>
          </Stack>

          <Box sx={{ overflowX: "auto" }}>
            <Table>
              <TableHead sx={{ bgcolor: "grey.50" }}>
                <TableRow>
                  <TableCell padding="checkbox">
                    <Checkbox />
                  </TableCell>
                  <TableCell>Name</TableCell>
                  <TableCell>Email</TableCell>
                  <TableCell>Role</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell>MFA</TableCell>
                  <TableCell>Last Login</TableCell>
                  <TableCell>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {users.map((user) => (
                  <TableRow key={user.id} hover>
                    <TableCell padding="checkbox">
                      <Checkbox />
                    </TableCell>
                    <TableCell>
                      <Stack direction="row" spacing={2} alignItems="center">
                        <Avatar src={user.avatar} sx={{ width: 32, height: 32 }} />
                        <Typography variant="subtitle2" fontWeight={600} color="text.primary">
                          {user.name}
                        </Typography>
                      </Stack>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" color="text.secondary">
                        {user.email}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Chip label={user.role} size="small" color={getRoleColor(user.role)} />
                    </TableCell>
                    <TableCell>
                      <Chip label={user.status} size="small" color={getStatusColor(user.status)} />
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={user.mfa}
                        size="small"
                        color={user.mfa === "Enabled" ? "success" : "default"}
                        icon={user.mfa === "Enabled" ? <Shield size={12} /> : undefined}
                      />
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" color="text.secondary">
                        {user.lastLogin}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <IconButton size="small">
                        <MoreVertical size={16} />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Box>

          <Stack direction={{ xs: "column", sm: "row" }} spacing={2} alignItems={{ xs: "flex-start", sm: "center" }} justifyContent="space-between" sx={{ px: 3, py: 2.5, borderTop: "1px solid", borderColor: "divider" }}>
            <Typography variant="body2" color="text.secondary">
              Showing 1 to 10 of 247 users
            </Typography>
            <Stack direction="row" spacing={1}>
              <Button variant="outlined" size="small">Prev</Button>
              <Button variant="contained" size="small">1</Button>
              <Button variant="outlined" size="small">2</Button>
              <Button variant="outlined" size="small">3</Button>
              <Button variant="outlined" size="small">4</Button>
              <Button variant="outlined" size="small">25</Button>
              <Button variant="outlined" size="small">Next</Button>
            </Stack>
          </Stack>
        </Card>
      </Box>
    </Box>
  );
}
