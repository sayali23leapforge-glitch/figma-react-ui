import { Lock, Unlock, Download, Filter, Calendar, Users } from "lucide-react";
import {
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";

export function SalaryLockPage() {
  const periods = [
    { period: "December 2024", dateRange: "Dec 1 - Dec 31", lockStatus: "Unlocked", statusBg: "#FFEDD5", statusText: "#C2410C", lockedBy: "-", lockDate: "-", employees: 247 },
    { period: "November 2024", dateRange: "Nov 1 - Nov 30", lockStatus: "Locked", statusBg: "#DCFCE7", statusText: "#166534", lockedBy: "Michael Chen", lockDate: "Dec 5, 2024 10:30 AM", employees: 245 },
    { period: "October 2024", dateRange: "Oct 1 - Oct 31", lockStatus: "Locked", statusBg: "#DCFCE7", statusText: "#166534", lockedBy: "Sarah Johnson", lockDate: "Nov 3, 2024 2:15 PM", employees: 243 },
    { period: "September 2024", dateRange: "Sep 1 - Sep 30", lockStatus: "Locked", statusBg: "#DCFCE7", statusText: "#166534", lockedBy: "Michael Chen", lockDate: "Oct 4, 2024 9:45 AM", employees: 241 },
    { period: "August 2024", dateRange: "Aug 1 - Aug 31", lockStatus: "Locked", statusBg: "#DCFCE7", statusText: "#166534", lockedBy: "David Martinez", lockDate: "Sep 2, 2024 11:20 AM", employees: 239 },
  ];

  const authorizedUsers = [
    { name: "Michael Chen", role: "HR Manager", status: "Admin", statusBg: "#DBEAFE", statusText: "#1D4ED8", avatar: "https://i.pravatar.cc/150?img=7" },
    { name: "Sarah Johnson", role: "Finance Lead", status: "Active", statusBg: "#DCFCE7", statusText: "#166534", avatar: "https://i.pravatar.cc/150?img=5" },
    { name: "David Martinez", role: "Payroll Admin", status: "Active", statusBg: "#DCFCE7", statusText: "#166534", avatar: "https://i.pravatar.cc/150?img=11" },
    { name: "Emily Wilson", role: "Finance Manager", status: "Active", statusBg: "#DCFCE7", statusText: "#166534", avatar: "https://i.pravatar.cc/150?img=9" },
    { name: "James Anderson", role: "System Admin", status: "Active", statusBg: "#DCFCE7", statusText: "#166534", avatar: "https://i.pravatar.cc/150?img=12" },
  ];

  return (
    <Box sx={{ p: 3, bgcolor: "#F8FAFC", minHeight: "100vh" }}>
      <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }} justifyContent="space-between" sx={{ mb: 3 }}>
        <Box>
          <Typography variant="h5" fontWeight={700} color="#111827">
            Salary Lock
          </Typography>
          <Typography variant="body2" color="#6B7280" sx={{ mt: 0.5 }}>
            Home / Payroll / Salary Lock
          </Typography>
        </Box>
        <Stack direction="row" spacing={2}>
          <Button variant="contained" startIcon={<Unlock size={16} />} sx={{ bgcolor: "#2563EB", "&:hover": { bgcolor: "#1D4ED8" } }}>
            Unlock Period
          </Button>
          <Button variant="contained" startIcon={<Lock size={16} />} sx={{ bgcolor: "#16A34A", "&:hover": { bgcolor: "#15803D" } }}>
            Lock Period
          </Button>
        </Stack>
      </Stack>

      <Card sx={{ borderRadius: 3, bgcolor: "#2563EB", color: "#FFFFFF", mb: 3 }}>
        <CardContent>
          <Stack direction="row" spacing={2} alignItems="center">
            <Box sx={{ width: 48, height: 48, bgcolor: "rgba(255,255,255,0.2)", borderRadius: 2, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Lock size={22} />
            </Box>
            <Box>
              <Typography variant="h6" fontWeight={700}>
                Salary Lock Management
              </Typography>
              <Typography variant="body2" color="rgba(255,255,255,0.8)">
                Secure and control salary data access for payroll processing periods
              </Typography>
            </Box>
          </Stack>
        </CardContent>
      </Card>

      <Stack direction={{ xs: "column", lg: "row" }} spacing={3} sx={{ mb: 3 }}>
        <Card sx={{ flex: 1, borderRadius: 3, border: "1px solid #E5E7EB" }}>
          <CardContent>
            <Stack direction="row" justifyContent="space-between" sx={{ mb: 2 }}>
              <Box sx={{ width: 48, height: 48, bgcolor: "#DCFCE7", borderRadius: 2, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Lock size={20} color="#16A34A" />
              </Box>
              <Chip label="Active" size="small" sx={{ bgcolor: "#DCFCE7", color: "#166534", fontWeight: 600 }} />
            </Stack>
            <Typography variant="h4" fontWeight={700} color="#111827">
              3
            </Typography>
            <Typography variant="body2" color="#6B7280">
              Locked Periods
            </Typography>
          </CardContent>
        </Card>

        <Card sx={{ flex: 1, borderRadius: 3, border: "1px solid #E5E7EB" }}>
          <CardContent>
            <Stack direction="row" justifyContent="space-between" sx={{ mb: 2 }}>
              <Box sx={{ width: 48, height: 48, bgcolor: "#FFEDD5", borderRadius: 2, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Unlock size={20} color="#C2410C" />
              </Box>
              <Chip label="Open" size="small" sx={{ bgcolor: "#FFEDD5", color: "#C2410C", fontWeight: 600 }} />
            </Stack>
            <Typography variant="h4" fontWeight={700} color="#111827">
              1
            </Typography>
            <Typography variant="body2" color="#6B7280">
              Unlocked Periods
            </Typography>
          </CardContent>
        </Card>

        <Card sx={{ flex: 1, borderRadius: 3, border: "1px solid #E5E7EB" }}>
          <CardContent>
            <Stack direction="row" justifyContent="space-between" sx={{ mb: 2 }}>
              <Box sx={{ width: 48, height: 48, bgcolor: "#DBEAFE", borderRadius: 2, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Calendar size={20} color="#2563EB" />
              </Box>
              <Chip label="Current" size="small" sx={{ bgcolor: "#DBEAFE", color: "#1D4ED8", fontWeight: 600 }} />
            </Stack>
            <Typography variant="h4" fontWeight={700} color="#111827">
              Dec 2024
            </Typography>
            <Typography variant="body2" color="#6B7280">
              Active Period
            </Typography>
          </CardContent>
        </Card>

        <Card sx={{ flex: 1, borderRadius: 3, border: "1px solid #E5E7EB" }}>
          <CardContent>
            <Stack direction="row" justifyContent="space-between" sx={{ mb: 2 }}>
              <Box sx={{ width: 48, height: 48, bgcolor: "#EDE9FE", borderRadius: 2, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Users size={20} color="#7C3AED" />
              </Box>
              <Chip label="Admin" size="small" sx={{ bgcolor: "#EDE9FE", color: "#6D28D9", fontWeight: 600 }} />
            </Stack>
            <Typography variant="h4" fontWeight={700} color="#111827">
              5
            </Typography>
            <Typography variant="body2" color="#6B7280">
              Authorized Users
            </Typography>
          </CardContent>
        </Card>
      </Stack>

      <Stack direction={{ xs: "column", lg: "row" }} spacing={3}>
        <Card sx={{ flex: 2, borderRadius: 3, border: "1px solid #E5E7EB" }}>
          <CardContent sx={{ borderBottom: "1px solid #E5E7EB" }}>
            <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }} justifyContent="space-between">
              <Box>
                <Typography fontWeight={700} color="#111827">
                  Salary Lock Periods
                </Typography>
                <Typography variant="body2" color="#6B7280">
                  Manage lock status for payroll periods
                </Typography>
              </Box>
              <Stack direction="row" spacing={2}>
                <Button variant="outlined" startIcon={<Filter size={16} />}>Filter</Button>
                <Button variant="outlined" startIcon={<Download size={16} />}>Export</Button>
              </Stack>
            </Stack>
          </CardContent>
          <Table>
            <TableHead>
              <TableRow sx={{ bgcolor: "#F9FAFB" }}>
                {["Period", "Lock Status", "Locked By", "Lock Date", "Employees", "Actions"].map((label) => (
                  <TableCell key={label} sx={{ fontSize: 12, textTransform: "uppercase", color: "#6B7280", fontWeight: 700 }}>
                    {label}
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {periods.map((period) => (
                <TableRow key={period.period} hover>
                  <TableCell>
                    <Typography fontWeight={600} color="#111827">{period.period}</Typography>
                    <Typography variant="body2" color="#6B7280">{period.dateRange}</Typography>
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={period.lockStatus}
                      size="small"
                      sx={{ bgcolor: period.statusBg, color: period.statusText, fontWeight: 600 }}
                    />
                  </TableCell>
                  <TableCell>{period.lockedBy}</TableCell>
                  <TableCell>{period.lockDate}</TableCell>
                  <TableCell>{period.employees}</TableCell>
                  <TableCell>
                    <Button
                      variant="contained"
                      size="small"
                      startIcon={period.lockStatus === "Locked" ? <Unlock size={14} /> : <Lock size={14} />}
                      sx={{ bgcolor: "#2563EB", "&:hover": { bgcolor: "#1D4ED8" } }}
                    >
                      {period.lockStatus === "Locked" ? "Unlock" : "Lock"}
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          <Box sx={{ px: 3, py: 2, bgcolor: "#F9FAFB", borderTop: "1px solid #E5E7EB" }}>
            <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }} justifyContent="space-between">
              <Typography variant="body2" color="#6B7280">Showing 1 to 5 of 12 entries</Typography>
              <Stack direction="row" spacing={1}>
                <Button variant="outlined">Previous</Button>
                <Button variant="contained" sx={{ bgcolor: "#2563EB", "&:hover": { bgcolor: "#1D4ED8" } }}>1</Button>
                <Button variant="outlined">2</Button>
                <Button variant="outlined">3</Button>
                <Button variant="outlined">Next</Button>
              </Stack>
            </Stack>
          </Box>
        </Card>

        <Card sx={{ flex: 1, borderRadius: 3, border: "1px solid #E5E7EB" }}>
          <CardContent>
            <Typography fontWeight={700} color="#111827" sx={{ mb: 2 }}>
              Authorized Users
            </Typography>
            <Stack spacing={2}>
              {authorizedUsers.map((user) => (
                <Stack key={user.name} direction="row" spacing={2} alignItems="center" sx={{ p: 2, bgcolor: "#F9FAFB", borderRadius: 2 }}>
                  <Avatar src={user.avatar} />
                  <Box sx={{ flex: 1 }}>
                    <Typography fontWeight={600} color="#111827" variant="body2">
                      {user.name}
                    </Typography>
                    <Typography variant="caption" color="#6B7280">
                      {user.role}
                    </Typography>
                  </Box>
                  <Chip label={user.status} size="small" sx={{ bgcolor: user.statusBg, color: user.statusText, fontWeight: 600 }} />
                </Stack>
              ))}
            </Stack>
          </CardContent>
        </Card>
      </Stack>
    </Box>
  );
}
