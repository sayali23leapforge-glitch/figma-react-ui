import {
  Shield,
  Users,
  Search,
  Settings,
  UserCog,
  BarChart3,
  DollarSign,
  Check,
  Minus,
  X,
  Plus,
  Edit3,
} from "lucide-react";
import {
  Avatar,
  Box,
  Breadcrumbs,
  Button,
  Card,
  CardContent,
  Chip,
  Link,
  Stack,
  Tab,
  Tabs,
  TextField,
  Typography,
  Select,
  MenuItem,
} from "@mui/material";
import { Link as RouterLink } from "react-router";

export function ProductAccessDetail() {
  const assignedRoles = [
    { icon: UserCog, name: "Administrator", desc: "Full system management access", perms: 42, color: "#7C3AED" },
    { icon: Users, name: "Team Lead", desc: "Project management features", perms: 22, color: "#EA580C" },
    { icon: Shield, name: "Finance Viewer", desc: "Read-only financial data", perms: 8, color: "#2563EB" },
  ];

  const detailedSections = [
    {
      title: "User Management",
      description: "Create, update, delete, and manage user accounts",
      color: "#22C55E",
      perms: ["Create Users", "Edit Users", "Delete Users", "View Users"],
      source: "Administrator / Team Lead",
    },
    {
      title: "Project Management",
      description: "Manage projects, tasks, and team workflows",
      color: "#3B82F6",
      perms: ["Create Projects", "Edit Projects", "Delete Projects", "Assign Tasks"],
      source: "Team Lead",
    },
    {
      title: "Analytics & Reporting",
      description: "View and generate system analytics and reports",
      color: "#8B5CF6",
      perms: ["View Reports", "Create Reports", "Export Data", "Schedule Reports"],
      source: "Administrator",
    },
    {
      title: "Financial Data",
      description: "Access to financial reports and transactions",
      color: "#EAB308",
      perms: [
        "View Reports",
        "View Transactions",
        "Edit Financial Data",
        "Delete Records",
      ],
      restricted: true,
      source: "Finance Viewer",
    },
    {
      title: "System Settings",
      description: "Configure global settings and preferences",
      color: "#EF4444",
      perms: ["View Settings", "Edit Settings", "Manage Integrations", "Security Config"],
      source: "Administrator",
    },
  ];

  const recentChanges = [
    { action: "Role Added: Team Lead", by: "Michael Chen", time: "2 days ago", icon: Plus },
    { action: "Permission Modified", by: "System", time: "5 days ago", icon: Edit3 },
    { action: "Security Review Completed", by: "Security Team", time: "1 week ago", icon: Check },
  ];

  return (
    <Box sx={{ p: 3 }}>
      <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }} justifyContent="space-between" sx={{ mb: 3 }}>
        <Box>
          <Typography variant="h5" fontWeight={700} color="#111827">
            Product Access Management
          </Typography>
          <Breadcrumbs sx={{ color: "#6B7280", mt: 0.5 }}>
            <Link component={RouterLink} to="/karnovate" underline="hover" color="#2563EB">
              Home
            </Link>
            <Link component={RouterLink} to="/karnovate/product-access-management" underline="hover" color="#2563EB">
              Products
            </Link>
            <Typography color="#111827">Access Management</Typography>
          </Breadcrumbs>
        </Box>
        <Button variant="contained" sx={{ bgcolor: "#F97316", "&:hover": { bgcolor: "#EA580C" } }}>
          New Product
        </Button>
      </Stack>

      <Card sx={{ borderRadius: 3, border: "1px solid #E5E7EB", mb: 3 }}>
        <CardContent>
          <Stack direction={{ xs: "column", md: "row" }} spacing={3} alignItems={{ md: "center" }}>
            <Box sx={{ width: 64, height: 64, bgcolor: "#2563EB", borderRadius: 3, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Shield size={28} color="#FFFFFF" />
            </Box>
            <Box sx={{ flex: 1 }}>
              <Typography variant="h6" fontWeight={700} color="#111827">
                IAM Security Suite
              </Typography>
              <Typography variant="body2" color="#6B7280">
                Identity and Access Management Platform
              </Typography>
              <Stack direction="row" spacing={2} sx={{ mt: 1 }}>
                <Chip label="Active" size="small" sx={{ bgcolor: "#DCFCE7", color: "#166534", fontWeight: 600 }} />
                <Typography variant="body2" color="#6B7280">
                  Version 3.1.0
                </Typography>
                <Typography variant="body2" color="#6B7280">
                  247 Users
                </Typography>
              </Stack>
            </Box>
          </Stack>

          <Tabs value={4} sx={{ mt: 3, borderBottom: "1px solid #E5E7EB" }}>
            {["Overview", "Users", "Roles", "Features", "Access"].map((tab, i) => (
              <Tab key={tab} label={tab} value={i} />
            ))}
          </Tabs>
        </CardContent>
      </Card>

      <Card sx={{ borderRadius: 3, border: "1px solid #E5E7EB", mb: 3 }}>
        <CardContent>
          <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }} justifyContent="space-between" sx={{ mb: 3 }}>
            <Typography fontWeight={700} color="#111827">
              Effective Access Analysis
            </Typography>
            <Button variant="text" startIcon={<BarChart3 size={16} />} sx={{ color: "#2563EB" }}>
              Export Report
            </Button>
          </Stack>

          <Stack direction={{ xs: "column", md: "row" }} spacing={3} sx={{ mb: 3 }}>
            <Box sx={{ flex: 1 }}>
              <Typography variant="body2" fontWeight={600} color="#374151" sx={{ mb: 1 }}>
                Select User
              </Typography>
              <TextField fullWidth defaultValue="Sarah Johnson - sarah.johnson@company.com" />
            </Box>
            <Box sx={{ flex: 1 }}>
              <Typography variant="body2" fontWeight={600} color="#374151" sx={{ mb: 1 }}>
                Filter by Permission Type
              </Typography>
              <Select fullWidth defaultValue="All Permissions">
                <MenuItem value="All Permissions">All Permissions</MenuItem>
                <MenuItem value="Read Only">Read Only</MenuItem>
                <MenuItem value="Write Access">Write Access</MenuItem>
                <MenuItem value="Admin Access">Admin Access</MenuItem>
              </Select>
            </Box>
          </Stack>

          <Card sx={{ bgcolor: "#EFF6FF", border: "1px solid #BFDBFE" }}>
            <CardContent>
              <Stack direction={{ xs: "column", md: "row" }} spacing={3} alignItems={{ md: "center" }}>
                <Avatar src="https://i.pravatar.cc/150?img=5" sx={{ width: 64, height: 64 }} />
                <Box sx={{ flex: 1 }}>
                  <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 0.5 }}>
                    <Typography fontWeight={700} color="#111827">
                      Sarah Johnson
                    </Typography>
                    <Chip label="Active User" size="small" sx={{ bgcolor: "#DCFCE7", color: "#166534", fontWeight: 600 }} />
                    <Chip label="Verified" size="small" sx={{ bgcolor: "#DBEAFE", color: "#1D4ED8", fontWeight: 600 }} />
                  </Stack>
                  <Typography variant="body2" color="#6B7280">
                    sarah.johnson@company.com
                  </Typography>
                </Box>
              </Stack>
              <Stack direction={{ xs: "column", md: "row" }} spacing={3} sx={{ mt: 3 }}>
                <Box>
                  <Typography variant="body2" color="#6B7280">
                    Assigned Roles
                  </Typography>
                  <Typography variant="h5" fontWeight={700} color="#111827">
                    3
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="body2" color="#6B7280">
                    Total Permissions
                  </Typography>
                  <Typography variant="h5" fontWeight={700} color="#2563EB">
                    47
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="body2" color="#6B7280">
                    Access Level
                  </Typography>
                  <Typography variant="h5" fontWeight={700} color="#7C3AED">
                    12
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="body2" color="#6B7280">
                    Last Login
                  </Typography>
                  <Typography variant="body2" fontWeight={700} color="#111827">
                    2 hours ago
                  </Typography>
                </Box>
              </Stack>
            </CardContent>
          </Card>
        </CardContent>
      </Card>

      <Card sx={{ borderRadius: 3, border: "1px solid #E5E7EB", mb: 3 }}>
        <CardContent>
          <Typography fontWeight={700} color="#111827" sx={{ mb: 2 }}>
            Assigned Roles Summary
          </Typography>
          <Stack direction={{ xs: "column", md: "row" }} spacing={2}>
            {assignedRoles.map((role) => {
              const Icon = role.icon;
              return (
                <Card key={role.name} variant="outlined" sx={{ flex: 1, borderRadius: 2, borderColor: role.color }}>
                  <CardContent>
                    <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
                      <Box sx={{ width: 40, height: 40, bgcolor: role.color, borderRadius: 2, display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <Icon size={18} color="#FFFFFF" />
                      </Box>
                      <Box sx={{ flex: 1 }}>
                        <Typography fontWeight={700} color="#111827">
                          {role.name}
                        </Typography>
                        <Typography variant="caption" color="#6B7280">
                          {role.desc}
                        </Typography>
                      </Box>
                    </Stack>
                    <Stack direction="row" justifyContent="space-between" alignItems="center">
                      <Typography variant="body2" color="#6B7280">
                        Permissions:
                      </Typography>
                      <Typography fontWeight={700} color="#111827">
                        {role.perms}
                      </Typography>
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
          <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }} justifyContent="space-between" sx={{ mb: 3 }}>
            <Typography fontWeight={700} color="#111827">
              Detailed Permissions Breakdown
            </Typography>
            <Stack direction="row" spacing={1}>
              {["All", "Read", "Write", "Admin"].map((filter) => (
                <Button key={filter} size="small" variant="outlined">
                  {filter}
                </Button>
              ))}
            </Stack>
          </Stack>

          <Stack spacing={2}>
            {detailedSections.map((section) => (
              <Card key={section.title} variant="outlined" sx={{ borderRadius: 2, borderColor: section.color }}>
                <CardContent>
                  <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }} justifyContent="space-between" sx={{ mb: 2 }}>
                    <Stack direction="row" spacing={2} alignItems="center">
                      <Box sx={{ width: 40, height: 40, bgcolor: section.color, borderRadius: 2, display: "flex", alignItems: "center", justifyContent: "center" }}>
                        {section.title === "Financial Data" ? (
                          <DollarSign size={18} color="#FFFFFF" />
                        ) : section.title === "System Settings" ? (
                          <Settings size={18} color="#FFFFFF" />
                        ) : section.title === "Project Management" ? (
                          <BarChart3 size={18} color="#FFFFFF" />
                        ) : (
                          <Users size={18} color="#FFFFFF" />
                        )}
                      </Box>
                      <Box>
                        <Typography fontWeight={700} color="#111827">
                          {section.title}
                        </Typography>
                        <Typography variant="body2" color="#6B7280">
                          {section.description}
                        </Typography>
                      </Box>
                    </Stack>
                    <Chip
                      label={section.restricted ? "Read Only" : "Full Access"}
                      size="small"
                      sx={{ bgcolor: section.color, color: "#FFFFFF", fontWeight: 600 }}
                    />
                  </Stack>
                  <Stack direction={{ xs: "column", md: "row" }} spacing={2}>
                    {section.perms.map((perm) => {
                      const allowed = !section.restricted || perm.startsWith("View");
                      return (
                        <Stack key={perm} direction="row" spacing={1} alignItems="center" sx={{ flex: 1 }}>
                          {allowed ? <Check size={16} color="#16A34A" /> : <Minus size={16} color="#9CA3AF" />}
                          <Typography variant="body2" color={allowed ? "#374151" : "#9CA3AF"}>
                            {perm}
                          </Typography>
                          {allowed && (
                            <Typography variant="caption" color="#6B7280">
                              Source: {section.source}
                            </Typography>
                          )}
                        </Stack>
                      );
                    })}
                  </Stack>
                </CardContent>
              </Card>
            ))}
          </Stack>

          <Box sx={{ mt: 3, pt: 3, borderTop: "1px solid #E5E7EB" }}>
            <Typography fontWeight={700} color="#111827" sx={{ mb: 2 }}>
              Recent Access Changes
            </Typography>
            <Stack spacing={1.5}>
              {recentChanges.map((change) => {
                const Icon = change.icon;
                return (
                  <Box key={change.action} sx={{ p: 2, bgcolor: "#F9FAFB", borderRadius: 2, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <Stack direction="row" spacing={2} alignItems="center">
                      <Icon size={18} color="#2563EB" />
                      <Box>
                        <Typography variant="body2" fontWeight={600} color="#111827">
                          {change.action}
                        </Typography>
                        <Typography variant="caption" color="#6B7280">
                          Added by {change.by}
                        </Typography>
                      </Box>
                    </Stack>
                    <Typography variant="caption" color="#6B7280">
                      {change.time}
                    </Typography>
                  </Box>
                );
              })}
            </Stack>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
}
