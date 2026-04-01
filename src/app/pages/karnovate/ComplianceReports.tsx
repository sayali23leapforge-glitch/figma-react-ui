import {
  Box,
  Button,
  Chip,
  Grid,
  MenuItem,
  Paper,
  Select,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import { CheckCircle2, ClipboardList, AlertTriangle, Search } from "lucide-react";

const reports = [
  { name: "SOC 2 Compliance Report", type: "Security", period: "Q4 2024", status: "Completed", compliance: 98, date: "Jan 15, 2025" },
  { name: "GDPR Data Privacy Audit", type: "Privacy", period: "Q4 2024", status: "Completed", compliance: 95, date: "Jan 10, 2025" },
  { name: "ISO 27001 Audit", type: "Security", period: "Q3 2024", status: "In Progress", compliance: 87, date: "Dec 20, 2024" },
  { name: "HIPAA Compliance Check", type: "Healthcare", period: "Q4 2024", status: "Pending", compliance: 0, date: "-" },
];

export function ComplianceReports() {
  return (
    <Box sx={{ p: 4 }}>
      <Stack direction={{ xs: "column", md: "row" }} spacing={2} justifyContent="space-between" sx={{ mb: 3 }}>
        <Box>
          <Typography variant="h5" fontWeight={700}>
            Compliance Reports
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
            Home / Compliance / Reports
          </Typography>
        </Box>
        <Button variant="contained">+ Generate Report</Button>
      </Stack>

      <Grid container spacing={3} sx={{ mb: 3 }}>
        {[
          { label: "Overall Compliance", value: "94%", icon: CheckCircle2, color: "success.light" },
          { label: "Active Frameworks", value: "7", icon: ClipboardList, color: "info.light" },
          { label: "Pending Actions", value: "12", icon: AlertTriangle, color: "warning.light" },
          { label: "Last Audit", value: "15d ago", icon: Search, color: "secondary.light" },
        ].map((stat) => {
          const Icon = stat.icon;
          return (
            <Grid item xs={12} md={3} key={stat.label}>
              <Paper variant="outlined" sx={{ p: 3, borderRadius: 3 }}>
                <Box
                  sx={{
                    width: 48,
                    height: 48,
                    bgcolor: stat.color,
                    borderRadius: 2,
                    display: "grid",
                    placeItems: "center",
                    mb: 1.5,
                  }}
                >
                  <Icon size={20} />
                </Box>
                <Typography variant="h4" fontWeight={700}>
                  {stat.value}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {stat.label}
                </Typography>
              </Paper>
            </Grid>
          );
        })}
      </Grid>

      <Paper variant="outlined" sx={{ borderRadius: 3 }}>
        <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ p: 3, borderBottom: "1px solid", borderColor: "grey.200" }}>
          <Typography fontWeight={700}>Compliance Reports</Typography>
          <Stack direction="row" spacing={1.5}>
            <Select size="small" defaultValue="All Types">
              <MenuItem value="All Types">All Types</MenuItem>
              <MenuItem value="Security">Security</MenuItem>
              <MenuItem value="Privacy">Privacy</MenuItem>
            </Select>
            <Button variant="outlined" size="small">
              Export All
            </Button>
          </Stack>
        </Stack>

        <TableContainer>
          <Table>
            <TableHead>
              <TableRow sx={{ bgcolor: "grey.50" }}>
                {["Report Name", "Type", "Period", "Compliance", "Status", "Date", "Actions"].map((label) => (
                  <TableCell key={label} sx={{ textTransform: "uppercase", fontSize: 12, color: "text.secondary" }}>
                    {label}
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {reports.map((report) => (
                <TableRow key={report.name} hover>
                  <TableCell sx={{ fontWeight: 600 }}>{report.name}</TableCell>
                  <TableCell>
                    <Chip label={report.type} size="small" color="info" />
                  </TableCell>
                  <TableCell>{report.period}</TableCell>
                  <TableCell>
                    {report.compliance > 0 ? (
                      <Stack direction="row" spacing={1.5} alignItems="center">
                        <Box sx={{ width: 100, height: 8, bgcolor: "grey.200", borderRadius: 999 }}>
                          <Box
                            sx={{
                              height: 8,
                              borderRadius: 999,
                              bgcolor: report.compliance >= 95 ? "success.main" : report.compliance >= 80 ? "warning.main" : "error.main",
                              width: `${report.compliance}%`,
                            }}
                          />
                        </Box>
                        <Typography variant="body2" fontWeight={600}>
                          {report.compliance}%
                        </Typography>
                      </Stack>
                    ) : (
                      <Typography color="text.secondary">-</Typography>
                    )}
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={report.status}
                      size="small"
                      color={report.status === "Completed" ? "success" : report.status === "In Progress" ? "info" : "default"}
                    />
                  </TableCell>
                  <TableCell>{report.date}</TableCell>
                  <TableCell>
                    <Button size="small">View</Button>
                    <Button size="small">Download</Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>
    </Box>
  );
}
