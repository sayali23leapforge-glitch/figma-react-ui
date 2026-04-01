import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Divider,
  FormControlLabel,
  Grid,
  Slider,
  Stack,
  Switch,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Typography,
  Avatar,
} from "@mui/material";
import { TrendingUp, Info, CheckCircle, Settings, Zap, MessageSquare, Clock, Crown, RefreshCw, Save } from "lucide-react";

export function PriorityUpgrade() {
  const recentUpgrades = [
    {
      ticketId: "RTK-8472",
      customer: { name: "Sarah Chen", avatar: "https://i.pravatar.cc/150?img=5" },
      from: "Low",
      to: "Medium",
      reason: "Time Threshold",
      time: "2h 14m ago",
      status: "Resolved",
    },
    {
      ticketId: "RTK-8461",
      customer: { name: "Marcus Rodriguez", avatar: "https://i.pravatar.cc/150?img=7" },
      from: "Medium",
      to: "High",
      reason: "SLA Threshold",
      time: "4h 32m ago",
      status: "In Progress",
    },
    {
      ticketId: "RTK-8445",
      customer: { name: "Emma Watson", avatar: "https://i.pravatar.cc/150?img=9" },
      from: "High",
      to: "Critical",
      reason: "VIP Customer",
      time: "6h 45m ago",
      status: "Resolved",
    },
    {
      ticketId: "RTK-8423",
      customer: { name: "David Park", avatar: "https://i.pravatar.cc/150?img=11" },
      from: "Medium",
      to: "High",
      reason: "Follow-ups",
      time: "1d 3h ago",
      status: "Resolved",
    },
  ];

  const statusChip = (status: string) => {
    if (status === "Resolved") return { label: status, color: "success" as const };
    return { label: status, color: "warning" as const };
  };

  const levelChip = (level: string) => {
    if (level === "Critical") return { label: level, color: "error" as const };
    if (level === "High") return { label: level, color: "warning" as const };
    if (level === "Medium") return { label: level, color: "info" as const };
    return { label: level, color: "default" as const };
  };

  return (
    <Box sx={{ p: 3 }}>
      <Stack direction={{ xs: "column", md: "row" }} spacing={2} justifyContent="space-between" alignItems={{ xs: "flex-start", md: "center" }} mb={3}>
        <Box>
          <Typography variant="h5" fontWeight={700}>Priority Upgrade</Typography>
          <Stack direction="row" spacing={1} mt={1}>
            <Typography variant="body2" color="primary">Home</Typography>
            <Typography variant="body2" color="text.secondary">/</Typography>
            <Typography variant="body2" color="primary">SLA Management</Typography>
            <Typography variant="body2" color="text.secondary">/</Typography>
            <Typography variant="body2" color="text.primary">Priority Upgrade</Typography>
          </Stack>
        </Box>
        <Button variant="contained">New Ticket</Button>
      </Stack>

      <Grid container spacing={3} mb={4}>
        <Grid item xs={12} md={4}>
          <Card sx={{ borderRadius: 2, background: "linear-gradient(135deg, #7c3aed, #6d28d9)", color: "#fff" }}>
            <CardContent>
              <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
                <Box sx={{ width: 48, height: 48, borderRadius: 2, backgroundColor: "rgba(255,255,255,0.2)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <TrendingUp size={22} />
                </Box>
                <Chip label="ACTIVE" size="small" sx={{ backgroundColor: "#5b21b6", color: "#fff" }} />
              </Stack>
              <Typography variant="h3" fontWeight={700} mb={1}>Auto</Typography>
              <Typography color="#e9d5ff" mb={0.5}>Priority Upgrade System</Typography>
              <Typography variant="body2" color="#ddd6fe">Automatically escalates ticket priority</Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card variant="outlined" sx={{ borderRadius: 2 }}>
            <CardContent>
              <Box sx={{ width: 48, height: 48, borderRadius: "50%", backgroundColor: "#dbeafe", display: "flex", alignItems: "center", justifyContent: "center", mb: 2 }}>
                <Info size={20} color="#2563eb" />
              </Box>
              <Typography variant="h3" fontWeight={700}>34</Typography>
              <Typography variant="body2" color="text.secondary">Upgraded This Month</Typography>
              <Typography variant="caption" color="text.secondary">Automatic priority increases</Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card variant="outlined" sx={{ borderRadius: 2 }}>
            <CardContent>
              <Box sx={{ width: 48, height: 48, borderRadius: "50%", backgroundColor: "#dcfce7", display: "flex", alignItems: "center", justifyContent: "center", mb: 2 }}>
                <CheckCircle size={20} color="#16a34a" />
              </Box>
              <Typography variant="h3" fontWeight={700}>89%</Typography>
              <Typography variant="body2" color="text.secondary">Success Rate</Typography>
              <Typography variant="caption" color="text.secondary">Resolved after upgrade</Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Card variant="outlined" sx={{ borderRadius: 2, p: 3 }}>
            <Stack direction="row" spacing={2} alignItems="center" mb={3}>
              <Box sx={{ width: 40, height: 40, borderRadius: 2, backgroundColor: "#ede9fe", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Settings size={20} color="#7c3aed" />
              </Box>
              <Box>
                <Typography variant="h6" fontWeight={700}>Upgrade Rules</Typography>
                <Typography variant="body2" color="text.secondary">Configure automatic priority escalation</Typography>
              </Box>
            </Stack>

            <Stack spacing={2}>
              {[
                { title: "Medium to High", color: "#ffedd5", label: "6 hours", min: 1, max: 24, value: 6, enabled: true },
                { title: "High to Critical", color: "#fee2e2", label: "3 hours", min: 1, max: 12, value: 3, enabled: true },
                { title: "Low to Medium", color: "#dbeafe", label: "16 hours", min: 4, max: 48, value: 16, enabled: false },
              ].map((rule) => (
                <Box key={rule.title} sx={{ border: "1px solid #e5e7eb", borderRadius: 2, p: 2, backgroundColor: rule.color }}>
                  <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
                    <Box>
                      <Typography fontWeight={700}>{rule.title}</Typography>
                      <Typography variant="caption" color="text.secondary">After {rule.label}</Typography>
                    </Box>
                    <FormControlLabel control={<Switch defaultChecked={rule.enabled} />} label="" />
                  </Stack>
                  <Typography variant="body2" fontWeight={600} mb={1}>Time Threshold</Typography>
                  <Stack direction="row" spacing={2} alignItems="center">
                    <Slider value={rule.value} min={rule.min} max={rule.max} size="small" />
                    <Typography variant="body2" color="text.secondary">{rule.label}</Typography>
                  </Stack>
                </Box>
              ))}
            </Stack>

            <Stack direction="row" spacing={2} mt={3}>
              <Button variant="contained" startIcon={<Save size={16} />}>
                Save Configuration
              </Button>
              <Button variant="outlined" startIcon={<RefreshCw size={16} />}>
                Reset
              </Button>
            </Stack>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card variant="outlined" sx={{ borderRadius: 2, p: 3 }}>
            <Stack direction="row" spacing={2} alignItems="center" mb={3}>
              <Box sx={{ width: 40, height: 40, borderRadius: 2, backgroundColor: "#dbeafe", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Zap size={20} color="#2563eb" />
              </Box>
              <Box>
                <Typography variant="h6" fontWeight={700}>Upgrade Conditions</Typography>
                <Typography variant="body2" color="text.secondary">Additional triggers for priority escalation</Typography>
              </Box>
            </Stack>

            <Stack spacing={2}>
              {[
                { title: "Customer Follow-ups", desc: "3+ messages without response", icon: MessageSquare, enabled: true },
                { title: "SLA Threshold", desc: "Upgrade at 80% SLA consumed", icon: Clock, enabled: true },
                { title: "VIP Customer", desc: "Immediate priority boost", icon: Crown, enabled: true },
                { title: "Negative Sentiment", desc: "Detected frustration in messages", icon: AlertTriangle, enabled: false },
                { title: "Reassignment", desc: "After 2+ agent transfers", icon: RefreshCw, enabled: true },
                { title: "Smart Escalation", desc: "Multiple conditions can trigger simultaneously for faster response", icon: Zap, enabled: true },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <Box key={item.title} sx={{ p: 2, borderRadius: 2, border: "1px solid #e5e7eb", backgroundColor: item.enabled ? "#eff6ff" : "#f8fafc" }}>
                    <Stack direction="row" justifyContent="space-between" alignItems="center">
                      <Stack direction="row" spacing={2} alignItems="center">
                        <Icon size={18} />
                        <Box>
                          <Typography fontWeight={600}>{item.title}</Typography>
                          <Typography variant="caption" color="text.secondary">{item.desc}</Typography>
                        </Box>
                      </Stack>
                      <FormControlLabel control={<Switch defaultChecked={item.enabled} />} label="" />
                    </Stack>
                  </Box>
                );
              })}
            </Stack>
          </Card>
        </Grid>
      </Grid>

      <Card variant="outlined" sx={{ borderRadius: 2, mt: 3 }}>
        <Box p={3} borderBottom="1px solid" borderColor="divider">
          <Stack direction="row" spacing={2} alignItems="center">
            <Box sx={{ width: 40, height: 40, borderRadius: 2, backgroundColor: "#dcfce7", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <RefreshCw size={20} color="#16a34a" />
            </Box>
            <Box>
              <Typography variant="h6" fontWeight={700}>Recent Priority Upgrades</Typography>
              <Typography variant="body2" color="text.secondary">Last 7 days activity</Typography>
            </Box>
          </Stack>
        </Box>

        <Box sx={{ overflowX: "auto" }}>
          <Table>
            <TableHead>
              <TableRow sx={{ backgroundColor: "#f8fafc" }}>
                <TableCell>Ticket ID</TableCell>
                <TableCell>Customer</TableCell>
                <TableCell>From</TableCell>
                <TableCell>To</TableCell>
                <TableCell>Reason</TableCell>
                <TableCell>Time</TableCell>
                <TableCell>Status</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {recentUpgrades.map((upgrade) => {
                const from = levelChip(upgrade.from);
                const to = levelChip(upgrade.to);
                const status = statusChip(upgrade.status);
                return (
                  <TableRow key={upgrade.ticketId} hover>
                    <TableCell>
                      <Typography color="primary" fontWeight={600}>{upgrade.ticketId}</Typography>
                    </TableCell>
                    <TableCell>
                      <Stack direction="row" spacing={1} alignItems="center">
                        <Avatar src={upgrade.customer.avatar} sx={{ width: 32, height: 32 }} />
                        <Typography variant="body2">{upgrade.customer.name}</Typography>
                      </Stack>
                    </TableCell>
                    <TableCell>
                      <Chip label={from.label} color={from.color} size="small" />
                    </TableCell>
                    <TableCell>
                      <Chip label={to.label} color={to.color} size="small" />
                    </TableCell>
                    <TableCell>{upgrade.reason}</TableCell>
                    <TableCell>{upgrade.time}</TableCell>
                    <TableCell>
                      <Chip label={status.label} color={status.color} size="small" />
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
