import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Grid,
  MenuItem,
  Select,
  Stack,
  TextField,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
} from "@mui/material";
import { Shield, CheckCircle, AlertTriangle, Clock, Search, Zap, BarChart3, ArrowDown, Star, Archive } from "lucide-react";

export function SLAManagementPage() {
  const slaPolicies = [
    { icon: AlertTriangle, name: "Critical Issues", desc: "System outages & critical bugs", priority: "Critical", responseTime: "15 minutes", resolutionTime: "2 hours", compliance: 98, status: "Active" },
    { icon: Zap, name: "High Priority", desc: "Important functionality issues", priority: "High", responseTime: "1 hour", resolutionTime: "8 hours", compliance: 92, status: "Active" },
    { icon: BarChart3, name: "Medium Priority", desc: "General support requests", priority: "Medium", responseTime: "4 hours", resolutionTime: "24 hours", compliance: 87, status: "Active" },
    { icon: ArrowDown, name: "Low Priority", desc: "Feature requests & questions", priority: "Low", responseTime: "8 hours", resolutionTime: "72 hours", compliance: 95, status: "Active" },
    { icon: Star, name: "VIP Customer", desc: "Premium customer support", priority: "VIP", responseTime: "5 minutes", resolutionTime: "1 hour", compliance: 100, status: "Active" },
    { icon: Archive, name: "Legacy Support", desc: "Discontinued product support", priority: "Low", responseTime: "24 hours", resolutionTime: "7 days", compliance: 65, status: "Inactive" },
  ];

  const priorityChip = (priority: string) => {
    if (priority === "Critical") return { label: priority, color: "error" as const };
    if (priority === "High") return { label: priority, color: "warning" as const };
    if (priority === "Medium") return { label: priority, color: "info" as const };
    if (priority === "VIP") return { label: priority, color: "secondary" as const };
    return { label: priority, color: "default" as const };
  };

  const statusChip = (status: string) => (status === "Active" ? { label: status, color: "success" as const } : { label: status, color: "default" as const });

  return (
    <Box sx={{ p: 3 }}>
      <Stack direction={{ xs: "column", md: "row" }} spacing={2} justifyContent="space-between" alignItems={{ xs: "flex-start", md: "center" }} mb={3}>
        <Box>
          <Typography variant="h5" fontWeight={700}>SLA Management</Typography>
          <Stack direction="row" spacing={1} mt={1}>
            <Typography variant="body2" color="primary">Home</Typography>
            <Typography variant="body2" color="text.secondary">/</Typography>
            <Typography variant="body2" color="primary">Helpdesk</Typography>
            <Typography variant="body2" color="text.secondary">/</Typography>
            <Typography variant="body2" color="text.primary">SLA</Typography>
          </Stack>
        </Box>
        <Button variant="contained">New SLA</Button>
      </Stack>

      <Grid container spacing={3} mb={3}>
        {[
          { label: "Active SLAs", value: "12", icon: Shield, color: "#dbeafe" },
          { label: "SLA Compliance", value: "94%", icon: CheckCircle, color: "#dcfce7" },
          { label: "Breached SLAs", value: "8", icon: AlertTriangle, color: "#fee2e2" },
          { label: "Avg Response Time", value: "2.3h", icon: Clock, color: "#ede9fe" },
        ].map((stat) => {
          const Icon = stat.icon;
          return (
            <Grid item xs={12} md={6} lg={3} key={stat.label}>
              <Card variant="outlined" sx={{ borderRadius: 2 }}>
                <CardContent>
                  <Box sx={{ width: 48, height: 48, borderRadius: 2, backgroundColor: stat.color, display: "flex", alignItems: "center", justifyContent: "center", mb: 2 }}>
                    <Icon size={22} />
                  </Box>
                  <Typography variant="h4" fontWeight={700}>{stat.value}</Typography>
                  <Typography variant="body2" color="text.secondary">{stat.label}</Typography>
                </CardContent>
              </Card>
            </Grid>
          );
        })}
      </Grid>

      <Card variant="outlined" sx={{ borderRadius: 2, p: 2, mb: 3 }}>
        <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ xs: "flex-start", md: "center" }}>
          <Box sx={{ position: "relative", flex: 1 }}>
            <TextField fullWidth size="small" placeholder="Search SLAs..." />
            <Search size={16} style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: "#9ca3af" }} />
          </Box>
          <Select size="small" defaultValue="All Priorities">
            <MenuItem value="All Priorities">All Priorities</MenuItem>
            <MenuItem value="Critical">Critical</MenuItem>
            <MenuItem value="High">High</MenuItem>
            <MenuItem value="Medium">Medium</MenuItem>
            <MenuItem value="Low">Low</MenuItem>
          </Select>
          <Select size="small" defaultValue="All Status">
            <MenuItem value="All Status">All Status</MenuItem>
            <MenuItem value="Active">Active</MenuItem>
            <MenuItem value="Inactive">Inactive</MenuItem>
          </Select>
        </Stack>
      </Card>

      <Card variant="outlined" sx={{ borderRadius: 2 }}>
        <Box p={3} borderBottom="1px solid" borderColor="divider">
          <Typography variant="h6" fontWeight={700}>SLA Policies</Typography>
        </Box>
        <Box sx={{ overflowX: "auto" }}>
          <Table>
            <TableHead>
              <TableRow sx={{ backgroundColor: "#f8fafc" }}>
                <TableCell>SLA Name</TableCell>
                <TableCell>Priority</TableCell>
                <TableCell>Response Time</TableCell>
                <TableCell>Resolution Time</TableCell>
                <TableCell>Compliance</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {slaPolicies.map((policy) => {
                const Icon = policy.icon;
                const priority = priorityChip(policy.priority);
                const status = statusChip(policy.status);
                return (
                  <TableRow key={policy.name} hover>
                    <TableCell>
                      <Stack direction="row" spacing={2} alignItems="center">
                        <Box sx={{ width: 40, height: 40, borderRadius: 2, backgroundColor: "#f8fafc", display: "flex", alignItems: "center", justifyContent: "center" }}>
                          <Icon size={20} />
                        </Box>
                        <Box>
                          <Typography fontWeight={600}>{policy.name}</Typography>
                          <Typography variant="body2" color="text.secondary">{policy.desc}</Typography>
                        </Box>
                      </Stack>
                    </TableCell>
                    <TableCell><Chip label={priority.label} color={priority.color} size="small" /></TableCell>
                    <TableCell>{policy.responseTime}</TableCell>
                    <TableCell>{policy.resolutionTime}</TableCell>
                    <TableCell>
                      <Stack direction="row" spacing={1} alignItems="center">
                        <Box sx={{ width: 100, height: 6, borderRadius: 999, backgroundColor: "#e5e7eb" }}>
                          <Box sx={{ width: `${policy.compliance}%`, height: "100%", borderRadius: 999, backgroundColor: policy.compliance >= 90 ? "#22c55e" : policy.compliance >= 80 ? "#f59e0b" : "#ef4444" }} />
                        </Box>
                        <Typography variant="body2" fontWeight={600}>{policy.compliance}%</Typography>
                      </Stack>
                    </TableCell>
                    <TableCell><Chip label={status.label} color={status.color} size="small" /></TableCell>
                    <TableCell>
                      <Stack direction="row" spacing={1}>
                        <Button variant="text" size="small">Edit</Button>
                        <Button variant="text" size="small" color="error">Delete</Button>
                      </Stack>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </Box>
      </Card>
    </Box>
  );
}
