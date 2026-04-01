import { CheckCircle2, Shield, UserPlus, ArrowLeft, Bell, Search } from "lucide-react";
import {
  Badge,
  Box,
  Breadcrumbs,
  Button,
  Card,
  CardContent,
  Chip,
  IconButton,
  Link,
  Stack,
  Typography,
} from "@mui/material";
import { Link as RouterLink, useNavigate } from "react-router";

export function RoleCreatedSuccess() {
  const navigate = useNavigate();

  const roleDetails = {
    name: "Senior Developer - Copy",
    department: "Engineering",
    permissionsAssigned: "11 permissions",
    status: "Active",
    createdBy: "Michael Chen",
    createdAt: "Dec 22, 2024 at 3:45 PM",
  };

  const auditLog = {
    id: "AUD-2024-12-001847",
    timestamp: "2024-12-22T15:45:32Z",
    user: "michael.chen@karnovate.com",
    ipAddress: "192.168.1.45",
    resource: "roles/senior-developer-copy",
    changes: "Created new role with 11 permissions (cloned from Senior Developer)",
  };

  const permissionSummary = [
    { category: "User Management", count: "3 permissions" },
    { category: "Repository Access", count: "4 permissions" },
    { category: "Deployment", count: "2 permissions" },
  ];

  const nextSteps = [
    "Assign users to this role",
    "Review permission settings",
    "Set up role-based notifications",
  ];

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#F9FAFB" }}>
      <Box sx={{ bgcolor: "#FFFFFF", borderBottom: "1px solid #E5E7EB", px: 4, py: 3 }}>
        <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }} justifyContent="space-between" sx={{ mb: 2 }}>
          <Link component={RouterLink} to="/karnovate/roles" underline="hover" color="#6B7280" sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <ArrowLeft size={16} />
            Back to Roles
          </Link>
          <Stack direction="row" spacing={2} alignItems="center">
            <Badge badgeContent={3} color="error">
              <IconButton sx={{ border: "1px solid #E5E7EB" }}>
                <Bell size={18} />
              </IconButton>
            </Badge>
            <Button variant="contained" sx={{ bgcolor: "#F97316", "&:hover": { bgcolor: "#EA580C" } }}>
              New Role
            </Button>
          </Stack>
        </Stack>

        <Box>
          <Typography variant="h4" fontWeight={700} color="#111827">
            Role Management
          </Typography>
          <Breadcrumbs sx={{ mt: 1, color: "#6B7280" }}>
            <Link component={RouterLink} to="/karnovate" underline="hover" color="#2563EB">
              Home
            </Link>
            <Link component={RouterLink} to="/karnovate/iam" underline="hover" color="#2563EB">
              IAM
            </Link>
            <Link component={RouterLink} to="/karnovate/roles" underline="hover" color="#2563EB">
              Roles
            </Link>
            <Typography color="#111827">Save Confirmation</Typography>
          </Breadcrumbs>
        </Box>
      </Box>

      <Box sx={{ maxWidth: 1000, mx: "auto", px: 4, py: 4 }}>
        <Card sx={{ borderRadius: 3, bgcolor: "#16A34A", color: "#FFFFFF", textAlign: "center", mb: 0 }}>
          <CardContent sx={{ py: 6 }}>
            <Box sx={{ display: "flex", justifyContent: "center", mb: 2 }}>
              <Box sx={{ width: 72, height: 72, bgcolor: "#FFFFFF", borderRadius: "999px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <CheckCircle2 size={36} color="#16A34A" />
              </Box>
            </Box>
            <Typography variant="h4" fontWeight={700} sx={{ mb: 1 }}>
              Role Created Successfully!
            </Typography>
            <Typography variant="body2" sx={{ color: "#DCFCE7" }}>
              {roleDetails.name} has been added to the system
            </Typography>
          </CardContent>
        </Card>

        <Card sx={{ borderRadius: 3, border: "1px solid #E5E7EB", borderTopLeftRadius: 0, borderTopRightRadius: 0 }}>
          <CardContent>
            <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 3 }}>
              <Shield size={18} color="#2563EB" />
              <Typography fontWeight={700} color="#111827">
                Role Details
              </Typography>
            </Stack>

            <Box sx={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 2, mb: 3 }}>
              {[
                { label: "Role Name", value: roleDetails.name },
                { label: "Department", value: roleDetails.department },
                { label: "Permissions Assigned", value: roleDetails.permissionsAssigned, highlight: true },
                { label: "Status", value: roleDetails.status, chip: true },
                { label: "Created By", value: roleDetails.createdBy },
                { label: "Created At", value: roleDetails.createdAt },
              ].map((item) => (
                <Box key={item.label} sx={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid #F3F4F6", py: 1 }}>
                  <Typography variant="body2" color="#6B7280">
                    {item.label}
                  </Typography>
                  {item.chip ? (
                    <Chip label={item.value} size="small" sx={{ bgcolor: "#DCFCE7", color: "#166534", fontWeight: 600 }} />
                  ) : (
                    <Typography variant="body2" fontWeight={600} color={item.highlight ? "#2563EB" : "#111827"}>
                      {item.value}
                    </Typography>
                  )}
                </Box>
              ))}
            </Box>

            <Card sx={{ borderRadius: 2, bgcolor: "#EFF6FF", border: "1px solid #BFDBFE", mb: 3 }}>
              <CardContent>
                <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1 }}>
                  <Search size={16} color="#2563EB" />
                  <Typography fontWeight={700} color="#1E3A8A">
                    Audit Log Updated
                  </Typography>
                </Stack>
                <Typography variant="body2" color="#1E3A8A">
                  This action has been recorded in the system audit log with ID: <strong>{auditLog.id}</strong>
                </Typography>
              </CardContent>
            </Card>

            <Box sx={{ mb: 3 }}>
              <Typography fontWeight={700} color="#111827" sx={{ mb: 2 }}>
                Permission Summary
              </Typography>
              <Stack spacing={1.5}>
                {permissionSummary.map((item) => (
                  <Box key={item.category} sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", p: 2, bgcolor: "#ECFDF3", borderRadius: 2 }}>
                    <Stack direction="row" spacing={1} alignItems="center">
                      <Box sx={{ width: 8, height: 8, bgcolor: "#16A34A", borderRadius: "999px" }} />
                      <Typography fontWeight={600} color="#111827">
                        {item.category}
                      </Typography>
                    </Stack>
                    <Typography variant="body2" color="#6B7280">
                      {item.count}
                    </Typography>
                  </Box>
                ))}
              </Stack>
            </Box>

            <Card sx={{ borderRadius: 2, bgcolor: "#FFFBEB", border: "1px solid #FDE68A", mb: 3 }}>
              <CardContent>
                <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1 }}>
                  <Search size={16} color="#D97706" />
                  <Typography fontWeight={700} color="#92400E">
                    Next Steps
                  </Typography>
                </Stack>
                <Stack spacing={1}>
                  {nextSteps.map((step) => (
                    <Stack key={step} direction="row" spacing={1} alignItems="center">
                      <Box sx={{ width: 6, height: 6, bgcolor: "#D97706", borderRadius: "999px" }} />
                      <Typography variant="body2" color="#7C2D12">
                        {step}
                      </Typography>
                    </Stack>
                  ))}
                </Stack>
              </CardContent>
            </Card>

            <Stack direction={{ xs: "column", md: "row" }} spacing={2}>
              <Button variant="contained" sx={{ bgcolor: "#2563EB", "&:hover": { bgcolor: "#1D4ED8" } }} fullWidth startIcon={<Shield size={16} />} onClick={() => navigate(`/karnovate/roles/${roleDetails.name.toLowerCase().replace(/ /g, "-")}`)}>
                View Role Details
              </Button>
              <Button variant="contained" sx={{ bgcolor: "#F97316", "&:hover": { bgcolor: "#EA580C" } }} fullWidth startIcon={<UserPlus size={16} />} onClick={() => navigate("/karnovate/users")}
              >
                Assign Users
              </Button>
              <Button variant="outlined" fullWidth startIcon={<ArrowLeft size={16} />} onClick={() => navigate("/karnovate/roles")}>
                Back to Roles
              </Button>
            </Stack>
          </CardContent>
        </Card>

        <Card sx={{ borderRadius: 3, border: "1px solid #E5E7EB", mt: 3 }}>
          <CardContent>
            <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 2 }}>
              <Search size={16} color="#6B7280" />
              <Typography fontWeight={700} color="#111827">
                Recent Audit Log Entry
              </Typography>
            </Stack>
            <Box sx={{ bgcolor: "#F9FAFB", borderRadius: 2, p: 2, fontFamily: "monospace", fontSize: 12 }}>
              <Box sx={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 2, mb: 2 }}>
                <Typography variant="caption" color="#6B7280">
                  Timestamp: <span style={{ color: "#111827" }}>{auditLog.timestamp}</span>
                </Typography>
                <Typography variant="caption" color="#6B7280">
                  Action: <Chip label="ROLE_CREATED" size="small" sx={{ bgcolor: "#DCFCE7", color: "#166534", fontWeight: 600, ml: 1 }} />
                </Typography>
                <Typography variant="caption" color="#6B7280">
                  User: <span style={{ color: "#111827" }}>{auditLog.user}</span>
                </Typography>
                <Typography variant="caption" color="#6B7280">
                  IP Address: <span style={{ color: "#111827" }}>{auditLog.ipAddress}</span>
                </Typography>
              </Box>
              <Box sx={{ borderTop: "1px solid #E5E7EB", pt: 2 }}>
                <Typography variant="caption" color="#6B7280">
                  Resource: <span style={{ color: "#111827" }}>{auditLog.resource}</span>
                </Typography>
              </Box>
              <Box sx={{ borderTop: "1px solid #E5E7EB", pt: 2 }}>
                <Typography variant="caption" color="#6B7280">
                  Changes:
                </Typography>
                <Typography variant="body2" color="#111827">
                  {auditLog.changes}
                </Typography>
              </Box>
            </Box>
          </CardContent>
        </Card>
      </Box>
    </Box>
  );
}
