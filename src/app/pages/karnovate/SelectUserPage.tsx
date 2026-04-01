import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { Users, UserPlus, Upload, Download, SlidersHorizontal, Search, Bell, ArrowLeft, ArrowRight } from "lucide-react";
import {
  Avatar,
  Box,
  Breadcrumbs,
  Button,
  Card,
  CardContent,
  Chip,
  IconButton,
  InputAdornment,
  Link as MUILink,
  Stack,
  Tab,
  Tabs,
  TextField,
  Typography,
} from "@mui/material";

export function SelectUserPage() {
  const navigate = useNavigate();
  const [selectedTab, setSelectedTab] = useState(0);

  const users = [
    {
      id: "1",
      name: "Sarah Johnson",
      email: "sarah.johnson@company.com",
      avatar: "https://i.pravatar.cc/150?img=1",
      status: "Active",
      statusColor: "#DCFCE7",
      statusText: "#166534",
      role: "Manager",
      roleColor: "#EDE9FE",
      roleText: "#6D28D9",
      department: "Product Development",
      lastLogin: "2 hours ago",
      products: "Analytics Pro, CRM",
    },
    {
      id: "2",
      name: "Michael Chen",
      email: "michael.chen@company.com",
      avatar: "https://i.pravatar.cc/150?img=2",
      status: "Active",
      statusColor: "#DCFCE7",
      statusText: "#166534",
      role: "Admin",
      roleColor: "#FEE2E2",
      roleText: "#B91C1C",
      department: "Engineering",
      lastLogin: "30 minutes ago",
      products: "All Products",
    },
    {
      id: "3",
      name: "Emily Rodriguez",
      email: "emily.rodriguez@company.com",
      avatar: "https://i.pravatar.cc/150?img=3",
      status: "Pending",
      statusColor: "#FEF3C7",
      statusText: "#A16207",
      role: "User",
      roleColor: "#DBEAFE",
      roleText: "#1D4ED8",
      department: "Marketing",
      lastLogin: "Never",
      products: "CRM Suite",
    },
    {
      id: "4",
      name: "David Kim",
      email: "d.kim@company.com",
      avatar: "https://i.pravatar.cc/150?img=4",
      status: "Active",
      statusColor: "#DCFCE7",
      statusText: "#166534",
      role: "Manager",
      roleColor: "#EDE9FE",
      roleText: "#6D28D9",
      department: "Sales",
      lastLogin: "1 day ago",
      products: "CRM Suite, Reports",
    },
    {
      id: "5",
      name: "Lisa Wang",
      email: "lisa.wang@company.com",
      avatar: "https://i.pravatar.cc/150?img=5",
      status: "Inactive",
      statusColor: "#F3F4F6",
      statusText: "#374151",
      role: "User",
      roleColor: "#DBEAFE",
      roleText: "#1D4ED8",
      department: "HR",
      lastLogin: "3 weeks ago",
      products: "HR Portal",
    },
    {
      id: "6",
      name: "James Wilson",
      email: "james.wilson@company.com",
      avatar: "https://i.pravatar.cc/150?img=6",
      status: "Active",
      statusColor: "#DCFCE7",
      statusText: "#166534",
      role: "User",
      roleColor: "#DBEAFE",
      roleText: "#1D4ED8",
      department: "Engineering",
      lastLogin: "5 hours ago",
      products: "Analytics Pro",
    },
  ];

  const quickActions = [
    { icon: UserPlus, color: "#2563EB", bg: "#DBEAFE", title: "Add New User", description: "Create account", action: () => navigate("/karnovate/create-new-user-single") },
    { icon: Upload, color: "#16A34A", bg: "#DCFCE7", title: "Bulk Import", description: "Upload CSV", action: () => {} },
    { icon: Download, color: "#7C3AED", bg: "#EDE9FE", title: "Export Users", description: "Download list", action: () => {} },
    { icon: SlidersHorizontal, color: "#EA580C", bg: "#FFEDD5", title: "Advanced Filter", description: "Custom search", action: () => {} },
  ];

  const tabs = ["All Users", "Active", "Inactive", "Pending", "Recently Added"];

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#F8FAFC" }}>
      <Box sx={{ bgcolor: "#FFFFFF", borderBottom: "1px solid #E5E7EB", px: 4, py: 3 }}>
        <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }} justifyContent="space-between">
          <Box>
            <Typography variant="h4" fontWeight={800} color="#111827">Select User</Typography>
            <Breadcrumbs sx={{ color: "#6B7280", mt: 1 }}>
              <MUILink component={Link} to="/karnovate" underline="hover" color="#2563EB">Home</MUILink>
              <MUILink component={Link} to="/karnovate/iam" underline="hover" color="#2563EB">IAM</MUILink>
              <MUILink component={Link} to="/karnovate/users" underline="hover" color="#2563EB">Users</MUILink>
              <Typography color="#111827">Select</Typography>
            </Breadcrumbs>
          </Box>
          <Stack direction="row" spacing={2} alignItems="center">
            <Box sx={{ position: "relative" }}>
              <Box sx={{ position: "absolute", top: -4, right: -4, bgcolor: "#EF4444", color: "#FFFFFF", width: 20, height: 20, borderRadius: "50%", fontSize: 12, display: "flex", alignItems: "center", justifyContent: "center" }}>3</Box>
              <IconButton sx={{ bgcolor: "#F3F4F6" }}>
                <Bell size={18} color="#475569" />
              </IconButton>
            </Box>
            <Button variant="contained" startIcon={<ArrowLeft size={16} />} sx={{ bgcolor: "#2563EB", "&:hover": { bgcolor: "#1D4ED8" } }}>
              Back to Users
            </Button>
          </Stack>
        </Stack>
      </Box>

      <Box sx={{ maxWidth: 1200, mx: "auto", p: 4 }}>
        <Card sx={{ borderRadius: 3, border: "1px solid #BFDBFE", bgcolor: "#EFF6FF", mb: 3 }}>
          <CardContent>
            <Stack direction="row" spacing={2} alignItems="center">
              <Box sx={{ width: 40, height: 40, bgcolor: "#2563EB", borderRadius: 2, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Users size={20} color="#FFFFFF" />
              </Box>
              <Box>
                <Typography fontWeight={700} color="#111827">Select User to Manage</Typography>
                <Typography variant="body2" color="#6B7280">Choose a user from the list below or search to find specific users</Typography>
              </Box>
            </Stack>
          </CardContent>
        </Card>

        <Card sx={{ borderRadius: 3, border: "1px solid #E5E7EB", mb: 3 }}>
          <CardContent>
            <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }}>
              <TextField
                fullWidth
                placeholder="Search by name, email, or department..."
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Search size={18} color="#94A3B8" />
                    </InputAdornment>
                  ),
                }}
              />
              <Button variant="outlined">All Departments</Button>
              <Button variant="outlined">All Roles</Button>
            </Stack>
          </CardContent>
        </Card>

        <Card sx={{ borderRadius: 3, border: "1px solid #E5E7EB", mb: 3 }}>
          <Tabs value={selectedTab} onChange={(_, value) => setSelectedTab(value)}>
            {tabs.map((label, index) => (
              <Tab key={label} label={label} value={index} />
            ))}
          </Tabs>
          <Box sx={{ p: 3 }}>
            <Stack direction={{ xs: "column", lg: "row" }} spacing={3} flexWrap="wrap">
              {users.map((user) => (
                <Card key={user.id} onClick={() => navigate("/karnovate/user-profile-page")} sx={{ flex: "1 1 300px", borderRadius: 3, border: "1px solid #E5E7EB", cursor: "pointer", "&:hover": { boxShadow: 4, borderColor: "#93C5FD" } }}>
                  <CardContent>
                    <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
                      <Avatar src={user.avatar} sx={{ width: 56, height: 56 }} />
                      <Box sx={{ flex: 1, minWidth: 0 }}>
                        <Typography fontWeight={700} color="#111827" noWrap>{user.name}</Typography>
                        <Typography variant="caption" color="#6B7280" noWrap>{user.email}</Typography>
                        <Stack direction="row" spacing={1} sx={{ mt: 1 }}>
                          <Chip label={user.status} size="small" sx={{ bgcolor: user.statusColor, color: user.statusText, fontWeight: 600 }} />
                          <Chip label={user.role} size="small" sx={{ bgcolor: user.roleColor, color: user.roleText, fontWeight: 600 }} />
                        </Stack>
                      </Box>
                    </Stack>
                    <Stack spacing={1}>
                      <Stack direction="row" justifyContent="space-between">
                        <Typography variant="caption" color="#6B7280">Department</Typography>
                        <Typography variant="caption" fontWeight={600} color="#111827">{user.department}</Typography>
                      </Stack>
                      <Stack direction="row" justifyContent="space-between">
                        <Typography variant="caption" color="#6B7280">Last Login</Typography>
                        <Typography variant="caption" fontWeight={600} color="#111827">{user.lastLogin}</Typography>
                      </Stack>
                      <Stack direction="row" justifyContent="space-between">
                        <Typography variant="caption" color="#6B7280">Products</Typography>
                        <Typography variant="caption" fontWeight={600} color="#111827" noWrap>{user.products}</Typography>
                      </Stack>
                    </Stack>
                  </CardContent>
                </Card>
              ))}
            </Stack>

            <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }} justifyContent="space-between" sx={{ mt: 3, pt: 2, borderTop: "1px solid #E5E7EB" }}>
              <Typography variant="body2" color="#6B7280">Showing 1-6 of 247 users</Typography>
              <Stack direction="row" spacing={1} alignItems="center">
                <Button variant="outlined">Previous</Button>
                <Button variant="contained" sx={{ bgcolor: "#2563EB", "&:hover": { bgcolor: "#1D4ED8" } }}>1</Button>
                <Button variant="outlined">2</Button>
                <Button variant="outlined">3</Button>
                <Typography variant="body2" color="#6B7280">...</Typography>
                <Button variant="outlined">41</Button>
                <Button variant="outlined">Next</Button>
              </Stack>
            </Stack>
          </Box>
        </Card>

        <Card sx={{ borderRadius: 3, border: "1px solid #E5E7EB" }}>
          <CardContent>
            <Typography fontWeight={700} color="#111827" sx={{ mb: 2 }}>Quick Actions</Typography>
            <Stack direction={{ xs: "column", md: "row" }} spacing={2}>
              {quickActions.map((action) => {
                const Icon = action.icon;
                return (
                  <Card key={action.title} onClick={action.action} sx={{ flex: 1, borderRadius: 2, border: "1px solid #E5E7EB", cursor: "pointer" }}>
                    <CardContent>
                      <Stack direction="row" spacing={2} alignItems="center">
                        <Box sx={{ width: 40, height: 40, bgcolor: action.bg, borderRadius: 2, display: "flex", alignItems: "center", justifyContent: "center" }}>
                          <Icon size={18} color={action.color} />
                        </Box>
                        <Box>
                          <Typography fontWeight={700} color="#111827" variant="body2">{action.title}</Typography>
                          <Typography variant="caption" color="#6B7280">{action.description}</Typography>
                        </Box>
                      </Stack>
                    </CardContent>
                  </Card>
                );
              })}
            </Stack>
          </CardContent>
        </Card>
      </Box>
    </Box>
  );
}
