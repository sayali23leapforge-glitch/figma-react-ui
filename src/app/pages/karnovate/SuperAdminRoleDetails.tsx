import { Crown, Users, Shield, FileText, Download, Copy, Trash2, UserPlus, AlertCircle, Bell, ArrowLeft } from "lucide-react";
import { Link as RouterLink } from "react-router";
import {
  Avatar,
  Box,
  Breadcrumbs,
  Button,
  Card,
  CardContent,
  Chip,
  IconButton,
  LinearProgress,
  Link,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";

export function SuperAdminRoleDetails() {
  const roleInfo = {
    name: "Super Admin",
    description: "Full system access with all permissions",
    status: "Active",
    type: "System Role",
    usersAssigned: 12,
    permissions: 156,
    created: "Jan 15, 2024",
    lastModified: "Mar 20, 2024",
  };

  const permissions = [
    {
      category: "User Management",
      icon: Users,
      iconBg: "#DBEAFE",
      iconColor: "#2563EB",
      count: "8 permissions",
      items: ["Create Users", "Delete Users", "Edit Users", "View Users"],
    },
    {
      category: "Role Management",
      icon: Shield,
      iconBg: "#EDE9FE",
      iconColor: "#7C3AED",
      count: "6 permissions",
      items: ["Create Roles", "Delete Roles", "Edit Roles", "Assign Roles"],
    },
    {
      category: "Tenant Management",
      icon: FileText,
      iconBg: "#DCFCE7",
      iconColor: "#16A34A",
      count: "5 permissions",
      items: ["Create Tenants", "Delete Tenants", "Edit Tenants", "View Tenants"],
    },
    {
      category: "Security & Audit",
      icon: Shield,
      iconBg: "#FEE2E2",
      iconColor: "#DC2626",
      count: "4 permissions",
      items: ["View Audit Logs", "Security Settings", "Manage Policies", "System Config"],
    },
  ];

  const assignedUsers = [
    {
      name: "Michael Chen",
      email: "michael.chen@company.com",
      tenant: "Global Admin",
      status: "Active",
      statusColor: "#DCFCE7",
      statusText: "#166534",
      avatar: "https://i.pravatar.cc/150?img=1",
    },
    {
      name: "Sarah Johnson",
      email: "sarah@company.com",
      tenant: "Acme Corp",
      status: "Active",
      statusColor: "#DCFCE7",
      statusText: "#166534",
      avatar: "https://i.pravatar.cc/150?img=2",
    },
    {
      name: "David Martinez",
      email: "d.martinez@company.com",
      tenant: "TechStart Inc",
      status: "Active",
      statusColor: "#DCFCE7",
      statusText: "#166534",
      avatar: "https://i.pravatar.cc/150?img=3",
    },
  ];

  const recentActivity = [
    { icon: UserPlus, iconBg: "#DBEAFE", iconColor: "#2563EB", action: "User assigned", description: "Sarah Johnson added", time: "2 hours ago" },
    { icon: Shield, iconBg: "#DCFCE7", iconColor: "#16A34A", action: "Permission updated", description: "Security settings modified", time: "5 hours ago" },
    { icon: FileText, iconBg: "#EDE9FE", iconColor: "#7C3AED", action: "Role modified", description: "Description updated", time: "1 day ago" },
    { icon: AlertCircle, iconBg: "#FFEDD5", iconColor: "#EA580C", action: "Security audit", description: "Permission reviewed", time: "3 days ago" },
  ];

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#F8FAFC" }}>
      <Box sx={{ bgcolor: "#FFFFFF", borderBottom: "1px solid #E5E7EB", px: 4, py: 3 }}>
        <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }} justifyContent="space-between" sx={{ mb: 2 }}>
          <Button component={RouterLink} to="/karnovate/roles" startIcon={<ArrowLeft size={16} />}>
            Back
          </Button>
          <Stack direction="row" spacing={2} alignItems="center">
            <Box sx={{ position: "relative" }}>
              <Box sx={{ position: "absolute", top: -4, right: -4, bgcolor: "#EF4444", color: "#FFFFFF", width: 20, height: 20, borderRadius: "50%", fontSize: 12, display: "flex", alignItems: "center", justifyContent: "center" }}>3</Box>
              <IconButton sx={{ bgcolor: "#F3F4F6" }}>
                <Bell size={18} color="#475569" />
              </IconButton>
            </Box>
            <Button variant="contained" sx={{ bgcolor: "#F97316", "&:hover": { bgcolor: "#EA580C" } }}>
              Edit Role
            </Button>
          </Stack>
        </Stack>

        <Box>
          <Typography variant="h4" fontWeight={800} color="#111827">Role Details</Typography>
          <Breadcrumbs sx={{ color: "#6B7280", mt: 1 }}>
            <Link component={RouterLink} to="/karnovate" underline="hover" color="#2563EB">Home</Link>
            <Link component={RouterLink} to="/karnovate/roles" underline="hover" color="#2563EB">Roles</Link>
            <Typography color="#111827">Super Admin</Typography>
          </Breadcrumbs>
        </Box>
      </Box>

      <Box sx={{ maxWidth: 1200, mx: "auto", p: 4 }}>
        <Stack direction={{ xs: "column", lg: "row" }} spacing={3}>
          <Stack spacing={3} sx={{ flex: 2 }}>
            <Card sx={{ borderRadius: 3, border: "1px solid #E5E7EB" }}>
              <CardContent>
                <Stack direction={{ xs: "column", md: "row" }} spacing={3} alignItems={{ md: "center" }}>
                  <Box sx={{ width: 72, height: 72, bgcolor: "#7C3AED", borderRadius: 3, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Crown size={32} color="#FFFFFF" />
                  </Box>
                  <Box sx={{ flex: 1 }}>
                    <Typography variant="h5" fontWeight={800} color="#111827">{roleInfo.name}</Typography>
                    <Typography variant="body2" color="#6B7280" sx={{ mt: 0.5 }}>{roleInfo.description}</Typography>
                    <Stack direction="row" spacing={1} sx={{ mt: 1 }}>
                      <Chip label={roleInfo.status} size="small" sx={{ bgcolor: "#DCFCE7", color: "#166534", fontWeight: 600 }} />
                      <Chip label={roleInfo.type} size="small" sx={{ bgcolor: "#DBEAFE", color: "#1D4ED8", fontWeight: 600 }} />
                    </Stack>
                  </Box>
                </Stack>
                <Stack direction={{ xs: "column", md: "row" }} spacing={2} sx={{ mt: 3 }}>
                  <Card variant="outlined" sx={{ flex: 1, textAlign: "center" }}><CardContent><Typography variant="h4" fontWeight={700}>{roleInfo.usersAssigned}</Typography><Typography variant="body2" color="#6B7280">Users Assigned</Typography></CardContent></Card>
                  <Card variant="outlined" sx={{ flex: 1, textAlign: "center" }}><CardContent><Typography variant="h4" fontWeight={700}>{roleInfo.permissions}</Typography><Typography variant="body2" color="#6B7280">Permissions</Typography></CardContent></Card>
                  <Card variant="outlined" sx={{ flex: 1, textAlign: "center" }}><CardContent><Typography fontWeight={600}>{roleInfo.created}</Typography><Typography variant="body2" color="#6B7280">Created</Typography></CardContent></Card>
                  <Card variant="outlined" sx={{ flex: 1, textAlign: "center" }}><CardContent><Typography fontWeight={600}>{roleInfo.lastModified}</Typography><Typography variant="body2" color="#6B7280">Last Modified</Typography></CardContent></Card>
                </Stack>
              </CardContent>
            </Card>

            <Card sx={{ borderRadius: 3, border: "1px solid #E5E7EB" }}>
              <CardContent>
                <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
                  <Typography variant="h6" fontWeight={700} color="#111827">Permissions</Typography>
                  <Button variant="text">Add Permission</Button>
                </Stack>
                <Stack direction={{ xs: "column", md: "row" }} spacing={2} flexWrap="wrap">
                  {permissions.map((permission) => {
                    const Icon = permission.icon;
                    return (
                      <Card key={permission.category} variant="outlined" sx={{ flex: "1 1 260px", borderRadius: 2 }}>
                        <CardContent>
                          <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
                            <Box sx={{ width: 36, height: 36, bgcolor: permission.iconBg, borderRadius: 2, display: "flex", alignItems: "center", justifyContent: "center" }}>
                              <Icon size={18} color={permission.iconColor} />
                            </Box>
                            <Box>
                              <Typography fontWeight={700} color="#111827">{permission.category}</Typography>
                              <Typography variant="caption" color="#6B7280">{permission.count}</Typography>
                            </Box>
                          </Stack>
                          <Stack spacing={1}>
                            {permission.items.map((item) => (
                              <Stack key={item} direction="row" justifyContent="space-between">
                                <Typography variant="body2" color="#374151">{item}</Typography>
                                <Box sx={{ width: 8, height: 8, bgcolor: "#2563EB", borderRadius: "50%" }} />
                              </Stack>
                            ))}
                          </Stack>
                        </CardContent>
                      </Card>
                    );
                  })}
                </Stack>
              </CardContent>
            </Card>

            <Card sx={{ borderRadius: 3, border: "1px solid #E5E7EB" }}>
              <CardContent>
                <Typography variant="h6" fontWeight={700} color="#111827" sx={{ mb: 2 }}>Assigned Users ({assignedUsers.length})</Typography>
                <Table>
                  <TableHead>
                    <TableRow sx={{ bgcolor: "#F9FAFB" }}>
                      {['User','Email','Tenant','Status'].map((label) => (
                        <TableCell key={label} sx={{ fontSize: 12, textTransform: "uppercase", color: "#6B7280", fontWeight: 700 }}>{label}</TableCell>
                      ))}
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {assignedUsers.map((user) => (
                      <TableRow key={user.email} hover>
                        <TableCell>
                          <Stack direction="row" spacing={2} alignItems="center">
                            <Avatar src={user.avatar} />
                            <Typography fontWeight={600} color="#111827">{user.name}</Typography>
                          </Stack>
                        </TableCell>
                        <TableCell>{user.email}</TableCell>
                        <TableCell>{user.tenant}</TableCell>
                        <TableCell><Chip label={user.status} size="small" sx={{ bgcolor: user.statusColor, color: user.statusText, fontWeight: 600 }} /></TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </Stack>

          <Stack spacing={3} sx={{ flex: 1 }}>
            <Card sx={{ borderRadius: 3, border: "1px solid #E5E7EB" }}>
              <CardContent>
                <Typography fontWeight={700} color="#111827" sx={{ mb: 2 }}>Quick Actions</Typography>
                <Stack spacing={1}>
                  <Button variant="outlined" startIcon={<UserPlus size={16} />}>Assign Users</Button>
                  <Button variant="outlined" startIcon={<Copy size={16} />}>Duplicate Role</Button>
                  <Button variant="outlined" startIcon={<Download size={16} />}>Export Details</Button>
                  <Button variant="outlined" color="error" startIcon={<Trash2 size={16} />}>Delete Role</Button>
                </Stack>
              </CardContent>
            </Card>

            <Card sx={{ borderRadius: 3, border: "1px solid #E5E7EB" }}>
              <CardContent>
                <Typography fontWeight={700} color="#111827" sx={{ mb: 2 }}>Recent Activity</Typography>
                <Stack spacing={2}>
                  {recentActivity.map((activity) => {
                    const Icon = activity.icon;
                    return (
                      <Stack key={activity.action} direction="row" spacing={2} alignItems="flex-start">
                        <Box sx={{ width: 32, height: 32, bgcolor: activity.iconBg, borderRadius: 2, display: "flex", alignItems: "center", justifyContent: "center" }}>
                          <Icon size={16} color={activity.iconColor} />
                        </Box>
                        <Box>
                          <Typography fontWeight={600} color="#111827" variant="body2">{activity.action}</Typography>
                          <Typography variant="caption" color="#6B7280">{activity.description}</Typography>
                          <Typography variant="caption" color="#9CA3AF" sx={{ display: "block" }}>{activity.time}</Typography>
                        </Box>
                      </Stack>
                    );
                  })}
                </Stack>
              </CardContent>
            </Card>

            <Card sx={{ borderRadius: 3, border: "1px solid #E5E7EB" }}>
              <CardContent>
                <Typography fontWeight={700} color="#111827" sx={{ mb: 2 }}>Usage Statistics</Typography>
                <Stack spacing={2}>
                  {[{ label: "Permission Coverage", value: 100 }, { label: "User Capacity", value: 48 }, { label: "Active Sessions", value: 75 }].map((stat) => (
                    <Box key={stat.label}>
                      <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
                        <Typography variant="body2" color="#6B7280">{stat.label}</Typography>
                        <Typography variant="body2" fontWeight={700} color="#111827">{stat.value}%</Typography>
                      </Stack>
                      <LinearProgress variant="determinate" value={stat.value} sx={{ height: 6, borderRadius: 999, bgcolor: "#E5E7EB", "& .MuiLinearProgress-bar": { bgcolor: "#2563EB" } }} />
                    </Box>
                  ))}
                </Stack>
              </CardContent>
            </Card>
          </Stack>
        </Stack>
      </Box>
    </Box>
  );
}
