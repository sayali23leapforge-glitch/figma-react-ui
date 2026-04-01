import React from "react";
import { Download, Save } from "lucide-react";
import {
  Box,
  Breadcrumbs,
  Button,
  Card,
  CardContent,
  Checkbox,
  Link,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";

export function PermissionMatrix() {
  const roles = ["Super Admin", "Admin", "Manager", "Editor", "Viewer"];
  const permissions = [
    { category: "User Management", items: ["Create Users", "Edit Users", "Delete Users", "View Users"] },
    { category: "Role Management", items: ["Create Roles", "Edit Roles", "Delete Roles", "Assign Roles"] },
    { category: "Security", items: ["Security Policies", "Audit Logs", "MFA Settings", "Session Management"] },
    { category: "Billing", items: ["View Billing", "Manage Billing", "Payment Methods", "Invoices"] },
    { category: "System", items: ["System Config", "Integrations", "API Access", "Webhooks"] },
  ];

  const hasPermission = (roleIndex: number, permissionIndex: number) => {
    if (roleIndex === 0) return true;
    if (roleIndex === 1 && permissionIndex < 12) return true;
    if (roleIndex === 2 && permissionIndex < 8) return true;
    if (roleIndex === 3 && permissionIndex < 4) return true;
    return false;
  };

  return (
    <Box sx={{ p: 3 }}>
      <Box sx={{ display: "flex", flexWrap: "wrap", gap: 2, alignItems: "center", justifyContent: "space-between", mb: 3 }}>
        <Box>
          <Typography variant="h5" fontWeight={700} color="#111827">
            Permission Matrix
          </Typography>
          <Breadcrumbs sx={{ color: "#6B7280", mt: 0.5 }}>
            <Link underline="hover" color="#2563EB">
              Home
            </Link>
            <Link underline="hover" color="#2563EB">
              IAM
            </Link>
            <Link underline="hover" color="#2563EB">
              Roles
            </Link>
            <Typography color="#111827">Permission Matrix</Typography>
          </Breadcrumbs>
        </Box>
        <Box sx={{ display: "flex", gap: 1 }}>
          <Button variant="outlined" startIcon={<Download size={16} />}>
            Export
          </Button>
          <Button variant="contained" startIcon={<Save size={16} />} sx={{ bgcolor: "#2563EB", "&:hover": { bgcolor: "#1D4ED8" } }}>
            Save Changes
          </Button>
        </Box>
      </Box>

      <Card sx={{ borderRadius: 3, border: "1px solid #E5E7EB" }}>
        <CardContent sx={{ borderBottom: "1px solid #E5E7EB" }}>
          <Typography fontWeight={700} color="#111827">
            Role Permissions
          </Typography>
          <Typography variant="body2" color="#6B7280">
            Configure permissions for each role
          </Typography>
        </CardContent>
        <TableContainer>
          <Table stickyHeader>
            <TableHead>
              <TableRow>
                <TableCell sx={{ bgcolor: "#F9FAFB", fontWeight: 700, fontSize: 12, letterSpacing: 0.5, position: "sticky", left: 0, zIndex: 2 }}>
                  PERMISSION
                </TableCell>
                {roles.map((role) => (
                  <TableCell key={role} align="center" sx={{ bgcolor: "#F9FAFB", fontWeight: 700, fontSize: 12, letterSpacing: 0.5 }}>
                    {role}
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {permissions.map((category, catIdx) => (
                <React.Fragment key={`cat-${catIdx}`}>
                  <TableRow sx={{ bgcolor: "#F3F4F6" }}>
                    <TableCell colSpan={roles.length + 1} sx={{ fontWeight: 700, color: "#111827", position: "sticky", left: 0, zIndex: 1, bgcolor: "#F3F4F6" }}>
                      {category.category}
                    </TableCell>
                  </TableRow>
                  {category.items.map((perm, permIdx) => {
                    const globalIdx = catIdx * 4 + permIdx;
                    return (
                      <TableRow key={`perm-${catIdx}-${permIdx}`} hover>
                        <TableCell sx={{ position: "sticky", left: 0, bgcolor: "#FFFFFF", zIndex: 1 }}>
                          {perm}
                        </TableCell>
                        {roles.map((role, roleIdx) => (
                          <TableCell key={`${role}-${roleIdx}`} align="center">
                            <Checkbox defaultChecked={hasPermission(roleIdx, globalIdx)} />
                          </TableCell>
                        ))}
                      </TableRow>
                    );
                  })}
                </React.Fragment>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Card>
    </Box>
  );
}
