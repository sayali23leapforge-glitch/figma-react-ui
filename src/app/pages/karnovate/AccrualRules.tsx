import { Calendar, Users, TrendingUp, Plus, Edit, Copy, Trash2 } from "lucide-react";
import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Grid,
  IconButton,
  Stack,
  Tab,
  Tabs,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";

export function AccrualRules() {
  const rules = [
    {
      id: "rule-001",
      name: "Annual Leave Accrual",
      type: "Vacation accrual",
      icon: Calendar,
      color: "primary.main",
      accrualRate: "2.08 days/month",
      maxCarryOver: "5 days",
      waitingPeriod: "90 days",
      prorated: true,
      employees: 247,
      status: "active",
    },
    {
      id: "rule-002",
      name: "Sick Leave Accrual",
      type: "Medical accrual",
      icon: Calendar,
      color: "error.main",
      accrualRate: "1.0 day/month",
      maxCarryOver: "3 days",
      waitingPeriod: "30 days",
      prorated: true,
      employees: 247,
      status: "active",
    },
    {
      id: "rule-003",
      name: "Personal Time Accrual",
      type: "Personal days",
      icon: Users,
      color: "success.main",
      accrualRate: "2.0 days/quarter",
      maxCarryOver: "2 days",
      waitingPeriod: "180 days",
      prorated: false,
      employees: 198,
      status: "active",
    },
  ];

  const insights = [
    { label: "Total Active Rules", value: "6", icon: Calendar },
    { label: "Employees Covered", value: "247", icon: Users },
    { label: "Avg Accrual Rate", value: "1.69", icon: TrendingUp },
  ];

  return (
    <Box sx={{ p: 3 }}>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h4" fontWeight={700}>
          Accrual Rules Management
        </Typography>
        <Stack direction="row" spacing={1} color="text.secondary" sx={{ mt: 1 }}>
          <Typography variant="body2">Home</Typography>
          <Typography variant="body2">/</Typography>
          <Typography variant="body2">HRM</Typography>
          <Typography variant="body2">/</Typography>
          <Typography variant="body2">Leave Management</Typography>
          <Typography variant="body2">/</Typography>
          <Typography variant="body2" color="text.primary">
            Accrual Rules
          </Typography>
        </Stack>
      </Box>

      <Card variant="outlined" sx={{ borderRadius: 3, mb: 3 }}>
        <Tabs value={2} sx={{ borderBottom: 1, borderColor: "divider", px: 2 }}>
          {["General Policies", "Leave Types", "Accrual Rules", "Approval Rules", "Calendar Settings"].map(
            (label, index) => (
              <Tab key={label} label={label} value={index} />
            )
          )}
        </Tabs>
        <CardContent>
          <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 3 }}>
            <Typography variant="h6" fontWeight={700}>
              Accrual Rules
            </Typography>
            <Button variant="contained" color="warning" startIcon={<Plus size={16} />}>
              New Rule
            </Button>
          </Stack>

          <Grid container spacing={2} sx={{ mb: 3 }}>
            {insights.map((item) => (
              <Grid item xs={12} md={4} key={item.label}>
                <Card variant="outlined" sx={{ borderRadius: 3 }}>
                  <CardContent>
                    <Stack direction="row" spacing={2} alignItems="center">
                      <item.icon size={20} />
                      <Box>
                        <Typography variant="h5" fontWeight={700}>
                          {item.value}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {item.label}
                        </Typography>
                      </Box>
                    </Stack>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>

          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Rule</TableCell>
                <TableCell>Accrual Rate</TableCell>
                <TableCell>Carry Over</TableCell>
                <TableCell>Waiting Period</TableCell>
                <TableCell>Employees</TableCell>
                <TableCell>Status</TableCell>
                <TableCell align="right">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {rules.map((rule) => (
                <TableRow key={rule.id} hover>
                  <TableCell>
                    <Stack direction="row" spacing={2} alignItems="center">
                      <Box
                        sx={{
                          width: 40,
                          height: 40,
                          borderRadius: 2,
                          bgcolor: rule.color,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <rule.icon size={18} color="#fff" />
                      </Box>
                      <Box>
                        <Typography fontWeight={600}>{rule.name}</Typography>
                        <Typography variant="body2" color="text.secondary">
                          {rule.type}
                        </Typography>
                      </Box>
                    </Stack>
                  </TableCell>
                  <TableCell>{rule.accrualRate}</TableCell>
                  <TableCell>{rule.maxCarryOver}</TableCell>
                  <TableCell>{rule.waitingPeriod}</TableCell>
                  <TableCell>{rule.employees}</TableCell>
                  <TableCell>
                    <Chip label={rule.status} color="success" size="small" />
                  </TableCell>
                  <TableCell align="right">
                    <Stack direction="row" spacing={1} justifyContent="flex-end">
                      <IconButton>
                        <Edit size={16} />
                      </IconButton>
                      <IconButton>
                        <Copy size={16} />
                      </IconButton>
                      <IconButton color="error">
                        <Trash2 size={16} />
                      </IconButton>
                    </Stack>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </Box>
  );
}
