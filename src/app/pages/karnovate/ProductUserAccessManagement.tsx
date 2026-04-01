import { useState } from "react";
import { Link as RouterLink } from "react-router";
import { Settings, Save, Search, Filter, UserPlus, Edit2, Eye, Trash2 } from "lucide-react";
import {
  Avatar,
  Box,
  Breadcrumbs,
  Button,
  Card,
  CardContent,
  Checkbox,
  Chip,
  FormControl,
  MenuItem,
  Select,
  Stack,
  Tab,
  Tabs,
  TextField,
  Typography,
} from "@mui/material";

interface UserAccess {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: string;
  accessLevel: string;
  status: "Active" | "Pending";
  lastActivity: string;
}

export function ProductUserAccessManagement() {
  const [searchQuery, setSearchQuery] = useState("");
  const [roleFilter, setRoleFilter] = useState("All Roles");
  const [statusFilter, setStatusFilter] = useState("All Status");

  const users: UserAccess[] = [
    {
      id: "1",
      name: "Emily Carter",
      email: "emily.carter@company.com",
      avatar: "https://i.pravatar.cc/150?img=5",
      role: "Admin",
      accessLevel: "Full Access",
      status: "Active",
      lastActivity: "2 hours ago",
    },
    {
      id: "2",
      name: "James Rodriguez",
      email: "james.rodriguez@company.com",
      avatar: "https://i.pravatar.cc/150?img=13",
      role: "Manager",
      accessLevel: "Read/Write",
      status: "Active",
      lastActivity: "1 day ago",
    },
    {
      id: "3",
      name: "Lisa Thompson",
      email: "lisa.thompson@company.com",
      avatar: "https://i.pravatar.cc/150?img=9",
      role: "User",
      accessLevel: "Read Only",
      status: "Pending",
      lastActivity: "3 days ago",
    },
    {
      id: "4",
      name: "David Park",
      email: "david.park@company.com",
      avatar: "https://i.pravatar.cc/150?img=14",
      role: "Viewer",
      accessLevel: "Read Only",
      status: "Pending",
      lastActivity: "5 days ago",
    },
  ];

  const stats = [
    { label: "Total Users", value: "247", color: "#2563EB" },
    { label: "Active", value: "198", color: "#16A34A" },
    { label: "Pending", value: "32", color: "#CA8A04" },
    { label: "Inactive", value: "17", color: "#DC2626" },
  ];

  const getRoleColor = (role: string) => {
    const colors: { [key: string]: string } = {
      Admin: "#DBEAFE",
      Manager: "#DCFCE7",
      User: "#F3F4F6",
      Viewer: "#EDE9FE",
    };
    return colors[role] || "#F3F4F6";
  };

  const getAccessColor = (level: string) => {
    if (level === "Full Access") return "#DCFCE7";
    if (level === "Read/Write") return "#DBEAFE";
    return "#F3F4F6";
  };

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#F9FAFB" }}>
      <Box sx={{ bgcolor: "#FFFFFF", borderBottom: "1px solid #E5E7EB", px: 4, py: 3 }}>
        <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }} justifyContent="space-between">
          <Box>
            <Typography variant="h5" fontWeight={700} color="#111827">
              Product Access Management
            </Typography>
            <Breadcrumbs sx={{ mt: 1, color: "#6B7280" }}>
              <Link component={RouterLink} to="/karnovate" underline="hover" color="inherit">
                Home
              </Link>
              <Link component={RouterLink} to="/karnovate/products-apps-grid-view" underline="hover" color="inherit">
                Products
              </Link>
              <Typography color="#111827">Access Management</Typography>
            </Breadcrumbs>
          </Box>
          <Button variant="contained" sx={{ bgcolor: "#F97316", "&:hover": { bgcolor: "#EA580C" } }} startIcon={<UserPlus size={16} />}>
            New Product
          </Button>
        </Stack>
      </Box>

      <Box sx={{ px: 4, py: 4 }}>
        <Card sx={{ borderRadius: 3, border: "1px solid #E5E7EB", mb: 3 }}>
          <CardContent>
            <Stack direction={{ xs: "column", md: "row" }} spacing={3} alignItems={{ md: "center" }} justifyContent="space-between">
              <Stack direction="row" spacing={3} alignItems="center">
                <Box sx={{ width: 64, height: 64, bgcolor: "#3B82F6", borderRadius: 3, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Settings size={28} color="#FFFFFF" />
                </Box>
                <Box>
                  <Typography variant="h6" fontWeight={700} color="#111827">
                    IAM Security Suite
                  </Typography>
                  <Typography variant="body2" color="#6B7280">
                    Identity and Access Management Platform
                  </Typography>
                  <Stack direction="row" spacing={2} sx={{ mt: 1 }}>
                    <Stack direction="row" spacing={1} alignItems="center">
                      <Box sx={{ width: 8, height: 8, bgcolor: "#22C55E", borderRadius: "999px" }} />
                      <Typography variant="body2" color="#6B7280">
                        Active
                      </Typography>
                    </Stack>
                    <Typography variant="body2" color="#6B7280">
                      Version 2.1.0
                    </Typography>
                    <Typography variant="body2" color="#6B7280">
                      247 Users
                    </Typography>
                  </Stack>
                </Box>
              </Stack>
              <Stack direction="row" spacing={2}>
                <Button variant="outlined" startIcon={<Settings size={16} />}>
                  Configure
                </Button>
                <Button variant="contained" sx={{ bgcolor: "#2563EB", "&:hover": { bgcolor: "#1D4ED8" } }} startIcon={<Save size={16} />}>
                  Save Changes
                </Button>
              </Stack>
            </Stack>
          </CardContent>
        </Card>

        <Card sx={{ borderRadius: 3, border: "1px solid #E5E7EB", mb: 3 }}>
          <Tabs value="users" sx={{ px: 2, borderBottom: "1px solid #E5E7EB" }}>
            {["Overview", "Users", "Roles", "Features", "Access"].map((tab) => (
              <Tab key={tab} value={tab.toLowerCase()} label={tab} />
            ))}
          </Tabs>
          <CardContent>
            <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }} justifyContent="space-between" sx={{ mb: 3 }}>
              <Box>
                <Typography variant="h6" fontWeight={700} color="#111827">
                  User Access Management
                </Typography>
                <Typography variant="body2" color="#6B7280">
                  Manage user access and permissions for IAM Security Suite
                </Typography>
              </Box>
              <Button variant="contained" sx={{ bgcolor: "#2563EB", "&:hover": { bgcolor: "#1D4ED8" } }} startIcon={<UserPlus size={16} />}>
                Assign User Access
              </Button>
            </Stack>

            <Stack direction={{ xs: "column", md: "row" }} spacing={2} sx={{ mb: 3 }}>
              <TextField
                fullWidth
                placeholder="Search users by name, email, or role..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                InputProps={{ startAdornment: <Search size={18} color="#9CA3AF" /> }}
              />
              <FormControl sx={{ minWidth: 160 }}>
                <Select value={roleFilter} onChange={(e) => setRoleFilter(e.target.value)}>
                  <MenuItem value="All Roles">All Roles</MenuItem>
                  <MenuItem value="Admin">Admin</MenuItem>
                  <MenuItem value="Manager">Manager</MenuItem>
                  <MenuItem value="User">User</MenuItem>
                  <MenuItem value="Viewer">Viewer</MenuItem>
                </Select>
              </FormControl>
              <FormControl sx={{ minWidth: 160 }}>
                <Select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
                  <MenuItem value="All Status">All Status</MenuItem>
                  <MenuItem value="Active">Active</MenuItem>
                  <MenuItem value="Pending">Pending</MenuItem>
                </Select>
              </FormControl>
              <Button variant="outlined" startIcon={<Filter size={16} />}>
                Filter
              </Button>
            </Stack>

            <Stack direction={{ xs: "column", md: "row" }} spacing={2} sx={{ mb: 3 }}>
              {stats.map((stat) => (
                <Box key={stat.label} sx={{ flex: 1, bgcolor: "#F9FAFB", borderRadius: 2, p: 2, textAlign: "center" }}>
                  <Typography variant="h4" fontWeight={700} sx={{ color: stat.color }}>
                    {stat.value}
                  </Typography>
                  <Typography variant="body2" color="#6B7280">
                    {stat.label}
                  </Typography>
                </Box>
              ))}
            </Stack>

            <Box sx={{ overflowX: "auto" }}>
              <Box component="table" sx={{ width: "100%", borderCollapse: "collapse" }}>
                <Box component="thead" sx={{ bgcolor: "#F9FAFB" }}>
                  <Box component="tr">
                    <Box component="th" sx={{ px: 2, py: 1.5, textAlign: "left" }}>
                      <Checkbox />
                    </Box>
                    {["User", "Role", "Access Level", "Status", "Last Activity", "Actions"].map((header) => (
                      <Box key={header} component="th" sx={{ px: 2, py: 1.5, textAlign: "left", fontSize: 12, color: "#6B7280", textTransform: "uppercase" }}>
                        {header}
                      </Box>
                    ))}
                  </Box>
                </Box>
                <Box component="tbody">
                  {users.map((user) => (
                    <Box key={user.id} component="tr" sx={{ borderBottom: "1px solid #E5E7EB" }}>
                      <Box component="td" sx={{ px: 2, py: 2 }}>
                        <Checkbox />
                      </Box>
                      <Box component="td" sx={{ px: 2, py: 2 }}>
                        <Stack direction="row" spacing={2} alignItems="center">
                          <Avatar src={user.avatar} />
                          <Box>
                            <Typography fontWeight={600} color="#111827">
                              {user.name}
                            </Typography>
                            <Typography variant="body2" color="#6B7280">
                              {user.email}
                            </Typography>
                          </Box>
                        </Stack>
                      </Box>
                      <Box component="td" sx={{ px: 2, py: 2 }}>
                        <Chip label={user.role} size="small" sx={{ bgcolor: getRoleColor(user.role), fontWeight: 600 }} />
                      </Box>
                      <Box component="td" sx={{ px: 2, py: 2 }}>
                        <Chip label={user.accessLevel} size="small" sx={{ bgcolor: getAccessColor(user.accessLevel), fontWeight: 600 }} />
                      </Box>
                      <Box component="td" sx={{ px: 2, py: 2 }}>
                        <Chip label={user.status} size="small" sx={{ bgcolor: user.status === "Active" ? "#DCFCE7" : "#FEF9C3", color: user.status === "Active" ? "#166534" : "#854D0E", fontWeight: 600 }} />
                      </Box>
                      <Box component="td" sx={{ px: 2, py: 2, color: "#6B7280" }}>
                        {user.lastActivity}
                      </Box>
                      <Box component="td" sx={{ px: 2, py: 2 }}>
                        <Stack direction="row" spacing={1}>
                          <IconButton size="small" sx={{ color: "#2563EB" }}>
                            <Edit2 size={16} />
                          </IconButton>
                          <IconButton size="small" sx={{ color: "#2563EB" }}>
                            <Eye size={16} />
                          </IconButton>
                          <IconButton size="small" sx={{ color: "#DC2626" }}>
                            <Trash2 size={16} />
                          </IconButton>
                        </Stack>
                      </Box>
                    </Box>
                  ))}
                </Box>
              </Box>
            </Box>
          </CardContent>
        </Card>
      </Box>
    </Box>
  );
}
