import { useState } from "react";
import { Link as RouterLink } from "react-router";
import {
  BarChart3,
  Settings,
  Users,
  Shield,
  FileText,
  Save,
} from "lucide-react";
import {
  Box,
  Breadcrumbs,
  Button,
  Card,
  CardContent,
  Checkbox,
  Link,
  Stack,
  Tab,
  Tabs,
  Typography,
} from "@mui/material";

interface Permission {
  feature: string;
  description: string;
  icon: any;
  iconColor: string;
  superAdmin: boolean;
  administrator: boolean;
  manager: boolean;
  powerUser: boolean;
  standardUser: boolean;
}

export function ProductFeaturePermissionMatrix() {
  const [hasChanges, setHasChanges] = useState(false);

  const permissions: Permission[] = [
    {
      feature: "User Management",
      description: "Create, edit, and delete users",
      icon: Users,
      iconColor: "#2563EB",
      superAdmin: true,
      administrator: true,
      manager: false,
      powerUser: false,
      standardUser: false,
    },
    {
      feature: "Role Management",
      description: "Create and assign roles",
      icon: Shield,
      iconColor: "#16A34A",
      superAdmin: true,
      administrator: true,
      manager: true,
      powerUser: false,
      standardUser: false,
    },
    {
      feature: "Analytics & Reports",
      description: "View system analytics",
      icon: BarChart3,
      iconColor: "#7C3AED",
      superAdmin: true,
      administrator: true,
      manager: true,
      powerUser: true,
      standardUser: false,
    },
    {
      feature: "System Configuration",
      description: "Modify system settings",
      icon: Settings,
      iconColor: "#EA580C",
      superAdmin: true,
      administrator: true,
      manager: false,
      powerUser: false,
      standardUser: false,
    },
    {
      feature: "Audit Logs",
      description: "Access system audit trails",
      icon: FileText,
      iconColor: "#DC2626",
      superAdmin: true,
      administrator: true,
      manager: true,
      powerUser: false,
      standardUser: false,
    },
  ];

  const togglePermission = () => {
    setHasChanges(true);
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
          <Button variant="contained" sx={{ bgcolor: "#F97316", "&:hover": { bgcolor: "#EA580C" } }}>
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
          <Tabs value="features" sx={{ px: 2, borderBottom: "1px solid #E5E7EB" }}>
            {["Overview", "Users", "Roles", "Features", "Access"].map((tab) => (
              <Tab key={tab} value={tab.toLowerCase()} label={tab} />
            ))}
          </Tabs>
        </Card>

        <Card sx={{ borderRadius: 3, border: "1px solid #E5E7EB" }}>
          <CardContent sx={{ borderBottom: "1px solid #E5E7EB" }}>
            <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }} justifyContent="space-between">
              <Box>
                <Typography variant="h6" fontWeight={700} color="#111827">
                  Permission Matrix
                </Typography>
                <Typography variant="body2" color="#6B7280">
                  Configure feature access permissions for each role
                </Typography>
              </Box>
              <Stack direction="row" spacing={2}>
                <Button variant="outlined">Select User</Button>
                <Button variant="outlined">Reset Changes</Button>
                <Button variant="contained" sx={{ bgcolor: "#2563EB", "&:hover": { bgcolor: "#1D4ED8" } }}>
                  Preview Changes
                </Button>
              </Stack>
            </Stack>
          </CardContent>

          <CardContent>
            <Box component="table" sx={{ width: "100%", borderCollapse: "collapse" }}>
              <Box component="thead">
                <Box component="tr" sx={{ borderBottom: "1px solid #E5E7EB" }}>
                  <Box component="th" sx={{ textAlign: "left", pb: 2, pr: 2, fontSize: 12, textTransform: "uppercase", color: "#374151" }}>
                    Features
                  </Box>
                  {["Super Admin", "Administrator", "Manager", "Power User", "Standard User"].map((role) => (
                    <Box key={role} component="th" sx={{ textAlign: "center", pb: 2, px: 2, fontSize: 12, textTransform: "uppercase", color: "#374151" }}>
                      {role}
                    </Box>
                  ))}
                </Box>
              </Box>
              <Box component="tbody">
                {permissions.map((permission) => {
                  const Icon = permission.icon;
                  return (
                    <Box key={permission.feature} component="tr" sx={{ borderBottom: "1px solid #F3F4F6" }}>
                      <Box component="td" sx={{ py: 2, pr: 2 }}>
                        <Stack direction="row" spacing={2} alignItems="center">
                          <Box sx={{ width: 40, height: 40, bgcolor: "#F3F4F6", borderRadius: 2, display: "flex", alignItems: "center", justifyContent: "center" }}>
                            <Icon size={18} color={permission.iconColor} />
                          </Box>
                          <Box>
                            <Typography fontWeight={600} color="#111827">
                              {permission.feature}
                            </Typography>
                            <Typography variant="body2" color="#6B7280">
                              {permission.description}
                            </Typography>
                          </Box>
                        </Stack>
                      </Box>
                      {[
                        permission.superAdmin,
                        permission.administrator,
                        permission.manager,
                        permission.powerUser,
                        permission.standardUser,
                      ].map((value, idx) => (
                        <Box key={idx} component="td" sx={{ textAlign: "center", py: 2, px: 2 }}>
                          <Checkbox checked={value} onChange={togglePermission} />
                        </Box>
                      ))}
                    </Box>
                  );
                })}
              </Box>
            </Box>
          </CardContent>
        </Card>

        {hasChanges && (
          <Box sx={{ mt: 2 }}>
            <Chip label="Unsaved changes" color="warning" />
          </Box>
        )}
      </Box>
    </Box>
  );
}
