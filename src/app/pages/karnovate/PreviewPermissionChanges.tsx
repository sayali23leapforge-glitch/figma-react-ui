import { useState } from "react";
import {
  Shield,
  Settings,
  Users,
  BarChart3,
  Search,
  Info,
  AlertTriangle,
  Check,
  X,
} from "lucide-react";
import {
  Alert,
  Box,
  Breadcrumbs,
  Button,
  Card,
  CardContent,
  Checkbox,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Link,
  Snackbar,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import { Link as RouterLink } from "react-router";

export function PreviewPermissionChanges() {
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  const [previewOpen, setPreviewOpen] = useState(true);

  const handleConfirm = () => {
    setShowSuccessMessage(true);
    setPreviewOpen(false);
    setTimeout(() => {
      setShowSuccessMessage(false);
    }, 3000);
  };

  const features = [
    { icon: Users, name: "User Management", desc: "Create and manage user accounts", manager: true, power: false, standard: false },
    { icon: Shield, name: "Role Management", desc: "Create and assign roles", manager: true, power: false, standard: false },
    { icon: BarChart3, name: "Analytics & Reports", desc: "View and export analytics", manager: true, power: true, standard: false },
    { icon: Settings, name: "System Configuration", desc: "Modify system-wide settings", manager: false, power: false, standard: false },
    { icon: Search, name: "Audit Logs", desc: "Access system audit trails", manager: true, power: false, standard: false },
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
            <Link component={RouterLink} to="/karnovate/products" underline="hover" color="#2563EB">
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
                  Version 2.1.0
                </Typography>
                <Typography variant="body2" color="#6B7280">
                  247 Users
                </Typography>
              </Stack>
            </Box>
            <Stack direction="row" spacing={2}>
              <Button variant="outlined" startIcon={<Settings size={16} />}>
                Configure
              </Button>
              <Button variant="contained" sx={{ bgcolor: "#2563EB", "&:hover": { bgcolor: "#1D4ED8" } }} startIcon={<Check size={16} />}>
                Save Changes
              </Button>
            </Stack>
          </Stack>
        </CardContent>
      </Card>

      <Card sx={{ borderRadius: 3, border: "1px solid #E5E7EB" }}>
        <CardContent sx={{ borderBottom: "1px solid #E5E7EB" }}>
          <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }} justifyContent="space-between">
            <Typography fontWeight={700} color="#111827">
              Permissions
            </Typography>
            <Stack direction="row" spacing={2}>
              <Button variant="outlined">Reset Changes</Button>
              <Button variant="contained" sx={{ bgcolor: "#2563EB", "&:hover": { bgcolor: "#1D4ED8" } }} onClick={() => setPreviewOpen(true)}>
                Preview Changes
              </Button>
            </Stack>
          </Stack>
        </CardContent>
        <CardContent>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell sx={{ fontWeight: 600, color: "#374151" }}>Features</TableCell>
                <TableCell align="center" sx={{ fontWeight: 600, color: "#374151" }}>Manager</TableCell>
                <TableCell align="center" sx={{ fontWeight: 600, color: "#374151" }}>Power User</TableCell>
                <TableCell align="center" sx={{ fontWeight: 600, color: "#374151" }}>Standard User</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {features.map((feature) => {
                const Icon = feature.icon;
                return (
                  <TableRow key={feature.name}>
                    <TableCell>
                      <Stack direction="row" spacing={2} alignItems="center">
                        <Icon size={20} color="#2563EB" />
                        <Box>
                          <Typography fontWeight={600} color="#111827">
                            {feature.name}
                          </Typography>
                          <Typography variant="body2" color="#6B7280">
                            {feature.desc}
                          </Typography>
                        </Box>
                      </Stack>
                    </TableCell>
                    <TableCell align="center">
                      <Checkbox defaultChecked={feature.manager} />
                    </TableCell>
                    <TableCell align="center">
                      <Checkbox defaultChecked={feature.power} />
                    </TableCell>
                    <TableCell align="center">
                      <Checkbox defaultChecked={feature.standard} />
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Dialog open={previewOpen} onClose={() => setPreviewOpen(false)} maxWidth="md" fullWidth>
        <DialogTitle>
          <Stack direction="row" spacing={2} alignItems="center" justifyContent="space-between">
            <Typography variant="h6" fontWeight={700} color="#111827">
              Preview Permission Changes
            </Typography>
            <Button onClick={() => setPreviewOpen(false)} variant="text" startIcon={<X size={16} />}>
              Close
            </Button>
          </Stack>
        </DialogTitle>
        <DialogContent dividers>
          <Stack spacing={3}>
            <Alert icon={<Info size={18} />} severity="info">
              <Typography fontWeight={600}>Changes Summary</Typography>
              <Typography variant="body2">
                The following permissions will be updated when you save these changes.
              </Typography>
            </Alert>

            <Box>
              <Typography fontWeight={700} color="#111827" sx={{ mb: 1 }}>
                Role: Manager
              </Typography>
              <Stack spacing={1}>
                <Stack direction="row" spacing={1} alignItems="center">
                  <Check size={16} color="#16A34A" />
                  <Typography variant="body2" color="#374151">
                    Role Management
                  </Typography>
                  <Typography variant="body2" color="#16A34A" fontWeight={600}>
                    Access Granted
                  </Typography>
                </Stack>
                <Stack direction="row" spacing={1} alignItems="center">
                  <Check size={16} color="#16A34A" />
                  <Typography variant="body2" color="#374151">
                    Audit Logs
                  </Typography>
                  <Typography variant="body2" color="#16A34A" fontWeight={600}>
                    Access Granted
                  </Typography>
                </Stack>
              </Stack>
            </Box>

            <Box>
              <Typography fontWeight={700} color="#111827" sx={{ mb: 1 }}>
                Role: Power User
              </Typography>
              <Stack spacing={1}>
                <Stack direction="row" spacing={1} alignItems="center">
                  <Check size={16} color="#16A34A" />
                  <Typography variant="body2" color="#374151">
                    Analytics & Reports
                  </Typography>
                  <Typography variant="body2" color="#16A34A" fontWeight={600}>
                    Access Granted
                  </Typography>
                </Stack>
              </Stack>
            </Box>

            <Alert icon={<AlertTriangle size={18} />} severity="warning">
              <Typography fontWeight={600}>Impact Assessment</Typography>
              <Typography variant="body2">
                These changes will affect 70 users across 2 roles. Changes will take effect immediately after saving.
              </Typography>
            </Alert>
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button variant="outlined" onClick={() => setPreviewOpen(false)}>
            Cancel
          </Button>
          <Button variant="contained" onClick={handleConfirm} sx={{ bgcolor: "#2563EB", "&:hover": { bgcolor: "#1D4ED8" } }}>
            Confirm & Save
          </Button>
        </DialogActions>
      </Dialog>

      <Snackbar open={showSuccessMessage} anchorOrigin={{ vertical: "bottom", horizontal: "center" }}>
        <Alert severity="success" icon={<Check size={16} />} sx={{ bgcolor: "#16A34A", color: "#FFFFFF" }}>
          <Typography fontWeight={700}>Changes Saved Successfully</Typography>
          <Typography variant="body2" sx={{ color: "#D1FAE5" }}>
            Permission matrix has been updated and all affected users have been notified of the changes.
          </Typography>
        </Alert>
      </Snackbar>
    </Box>
  );
}
