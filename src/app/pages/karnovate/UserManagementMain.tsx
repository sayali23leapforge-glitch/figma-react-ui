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
  Checkbox,
  Avatar,
  Chip,
  IconButton,
  Link,
} from "@mui/material";
import {
  Search,
  Filter,
  Download,
  Users,
  UserCheck,
  UserPlus,
  UserX,
  Edit2,
  Eye,
  Trash2,
} from "lucide-react";

interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  tenant: string;
  role: string;
  status: "Active" | "Pending" | "Suspended";
  lastLogin: string;
}

export function UserManagementMain() {
  const [selectedUsers, setSelectedUsers] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [tenantFilter, setTenantFilter] = useState("All Tenants");
  const [roleFilter, setRoleFilter] = useState("All Roles");
  const [statusFilter, setStatusFilter] = useState("All Status");

  const stats = [
    { label: "Total Users", value: "1,247", change: "+8", trend: "up", icon: Users, color: "primary.main" },
    { label: "Active Users", value: "1,156", change: "+5%", trend: "up", icon: UserCheck, color: "success.main" },
    { label: "Pending Users", value: "67", change: "+12", trend: "neutral", icon: UserPlus, color: "warning.main" },
    { label: "Suspended", value: "24", change: "-3", trend: "down", icon: UserX, color: "error.main" },
  ];

  const users: User[] = [
    {
      id: "1",
      name: "Sarah Johnson",
      email: "sarah.johnson@company.com",
      avatar: "https://i.pravatar.cc/150?img=1",
      tenant: "Acme Corp",
      role: "Admin",
      status: "Active",
      lastLogin: "2 hours ago",
    },
    {
      id: "2",
      name: "Michael Chen",
      email: "michael.chen@techstart.com",
      avatar: "https://i.pravatar.cc/150?img=12",
      tenant: "TechStart Inc",
      role: "Super Admin",
      status: "Active",
      lastLogin: "5 minutes ago",
    },
    {
      id: "3",
      name: "Emily Rodriguez",
      email: "emily.rodriguez@global.com",
      avatar: "https://i.pravatar.cc/150?img=5",
      tenant: "Global Systems",
      role: "Manager",
      status: "Pending",
      lastLogin: "Never",
    },
    {
      id: "4",
      name: "David Park",
      email: "david.park@acme.com",
      avatar: "https://i.pravatar.cc/150?img=13",
      tenant: "Acme Corp",
      role: "User",
      status: "Active",
      lastLogin: "1 day ago",
    },
    {
      id: "5",
      name: "Lisa Martinez",
      email: "lisa.martinez@techstart.com",
      avatar: "https://i.pravatar.cc/150?img=9",
      tenant: "TechStart Inc",
      role: "Viewer",
      status: "Suspended",
      lastLogin: "2 weeks ago",
    },
  ];

  const toggleUserSelection = (userId: string) => {
    setSelectedUsers((prev) => (prev.includes(userId) ? prev.filter((id) => id !== userId) : [...prev, userId]));
  };

  const toggleSelectAll = () => {
    setSelectedUsers(selectedUsers.length === users.length ? [] : users.map((u) => u.id));
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Active":
        return "success";
      case "Pending":
        return "warning";
      case "Suspended":
        return "error";
      default:
        return "default";
    }
  };

  const getRoleColor = (role: string) => {
    switch (role) {
      case "Super Admin":
        return "secondary";
      case "Admin":
        return "primary";
      case "Manager":
        return "info";
      case "Viewer":
        return "warning";
      default:
        return "default";
    }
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
              <Link component={RouterLink} to="/karnovate" underline="hover" color="inherit">
                Home
              </Link>
              <Typography variant="body2">/</Typography>
              <Typography variant="body2">IAM</Typography>
              <Typography variant="body2">/</Typography>
              <Typography variant="body2" color="text.primary">
                Users
              </Typography>
            </Stack>
          </Box>
          <Button variant="contained" color="warning">
            Add New User
          </Button>
        </Stack>
      </Box>

      <Box sx={{ bgcolor: "common.white", borderBottom: "1px solid", borderColor: "divider", px: { xs: 3, md: 8 }, py: 3 }}>
        <Stack direction={{ xs: "column", lg: "row" }} spacing={2} alignItems={{ xs: "stretch", lg: "center" }}>
          <TextField
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search users..."
            sx={{ flex: 1 }}
            InputProps={{
              startAdornment: (
                <Box sx={{ mr: 1.5, display: "flex", alignItems: "center" }}>
                  <Search size={18} />
                </Box>
              ),
            }}
          />
          <TextField select value={tenantFilter} onChange={(e) => setTenantFilter(e.target.value)} sx={{ minWidth: 160 }}>
            {[
              "All Tenants",
              "Acme Corp",
              "TechStart Inc",
              "Global Systems",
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
          <TextField select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} sx={{ minWidth: 160 }}>
            {[
              "All Status",
              "Active",
              "Pending",
              "Suspended",
            ].map((option) => (
              <MenuItem key={option} value={option}>
                {option}
              </MenuItem>
            ))}
          </TextField>
          <Button variant="outlined" startIcon={<Filter size={16} />}>
            Filters
          </Button>
          <Button variant="outlined" startIcon={<Download size={16} />}>
            Export
          </Button>
        </Stack>
      </Box>

      <Box sx={{ px: { xs: 3, md: 8 }, py: 4 }}>
        <Stack direction={{ xs: "column", md: "row" }} spacing={3} sx={{ mb: 3 }}>
          {stats.map((stat) => {
            const Icon = stat.icon;
            const trendColor = stat.trend === "up" ? "success.main" : stat.trend === "down" ? "error.main" : "warning.main";
            return (
              <Card key={stat.label} sx={{ p: 3, flex: 1 }}>
                <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 1 }}>
                  <Typography variant="body2" color="text.secondary">
                    {stat.label}
                  </Typography>
                  <Box
                    sx={{
                      width: 40,
                      height: 40,
                      borderRadius: 2,
                      bgcolor: "grey.100",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: stat.color,
                    }}
                  >
                    <Icon size={18} />
                  </Box>
                </Stack>
                <Stack direction="row" alignItems="baseline" justifyContent="space-between">
                  <Typography variant="h4" fontWeight={700} color="text.primary">
                    {stat.value}
                  </Typography>
                  <Typography variant="caption" color={trendColor}>
                    {stat.change} {stat.label === "Pending Users" ? "this week" : "vs last month"}
                  </Typography>
                </Stack>
              </Card>
            );
          })}
        </Stack>

        <Card>
          <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ px: 3, py: 2.5, borderBottom: "1px solid", borderColor: "divider" }}>
            <Typography variant="h6" fontWeight={700} color="text.primary">
              User List
            </Typography>
            <Stack direction="row" spacing={1} alignItems="center">
              <Typography variant="caption" color="text.secondary">
                Show:
              </Typography>
              <TextField select defaultValue="25" size="small">
                {['25','50','100'].map((option) => (
                  <MenuItem key={option} value={option}>{option}</MenuItem>
                ))}
              </TextField>
              <Typography variant="caption" color="text.secondary">
                entries
              </Typography>
            </Stack>
          </Stack>

          <Box sx={{ overflowX: "auto" }}>
            <Table>
              <TableHead sx={{ bgcolor: "grey.50" }}>
                <TableRow>
                  <TableCell padding="checkbox">
                    <Checkbox checked={selectedUsers.length === users.length} onChange={toggleSelectAll} />
                  </TableCell>
                  <TableCell>User</TableCell>
                  <TableCell>Tenant</TableCell>
                  <TableCell>Role</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell>Last Login</TableCell>
                  <TableCell>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {users.map((user) => (
                  <TableRow key={user.id} hover>
                    <TableCell padding="checkbox">
                      <Checkbox checked={selectedUsers.includes(user.id)} onChange={() => toggleUserSelection(user.id)} />
                    </TableCell>
                    <TableCell>
                      <Stack direction="row" spacing={2} alignItems="center">
                        <Avatar src={user.avatar} />
                        <Box>
                          <Typography variant="subtitle2" fontWeight={600} color="text.primary">
                            {user.name}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            {user.email}
                          </Typography>
                        </Box>
                      </Stack>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" color="text.primary">
                        {user.tenant}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Chip label={user.role} size="small" color={getRoleColor(user.role) as any} />
                    </TableCell>
                    <TableCell>
                      <Chip label={user.status} size="small" color={getStatusColor(user.status) as any} />
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" color="text.secondary">
                        {user.lastLogin}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Stack direction="row" spacing={1}>
                        <IconButton size="small">
                          <Edit2 size={16} />
                        </IconButton>
                        <IconButton size="small">
                          <Eye size={16} />
                        </IconButton>
                        <IconButton size="small">
                          <Trash2 size={16} />
                        </IconButton>
                      </Stack>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Box>

          <Stack direction={{ xs: "column", sm: "row" }} spacing={2} alignItems={{ xs: "flex-start", sm: "center" }} justifyContent="space-between" sx={{ px: 3, py: 2.5, borderTop: "1px solid", borderColor: "divider" }}>
            <Typography variant="body2" color="text.secondary">
              Showing 1 to 5 of 1,247 results
            </Typography>
            <Stack direction="row" spacing={1}>
              <Button variant="outlined" size="small">Prev</Button>
              <Button variant="contained" size="small">1</Button>
              <Button variant="outlined" size="small">2</Button>
              <Button variant="outlined" size="small">3</Button>
              <Button variant="outlined" size="small">50</Button>
              <Button variant="outlined" size="small">Next</Button>
            </Stack>
          </Stack>
        </Card>
      </Box>
    </Box>
  );
}
