import { Mail, Phone, Calendar, Send, Eye, FileText, Heart, Building, CheckCircle } from "lucide-react";
import {
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Grid,
  Stack,
  Tab,
  Tabs,
  Typography,
} from "@mui/material";

export function EmployeePersonalDetails() {
  const quickActions = [
    { icon: Mail, label: "Send Email", color: "primary.main" },
    { icon: Calendar, label: "Schedule Meeting", color: "success.main" },
    { icon: FileText, label: "Generate Report", color: "secondary.main" },
  ];

  const directReports = [
    { name: "Emily Davis", role: "Junior Developer", avatar: "https://i.pravatar.cc/150?img=5" },
    { name: "Robert Martinez", role: "Junior Developer", avatar: "https://i.pravatar.cc/150?img=7" },
  ];

  return (
    <Box sx={{ p: 3 }}>
      <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 3 }}>
        <Stack direction="row" spacing={1} color="text.secondary">
          <Typography variant="body2">Home</Typography>
          <Typography variant="body2">/</Typography>
          <Typography variant="body2">Employee Directory</Typography>
          <Typography variant="body2">/</Typography>
          <Typography variant="body2" color="text.primary">
            Personal Details
          </Typography>
        </Stack>
        <Stack direction="row" spacing={1}>
          <Button variant="outlined" startIcon={<Eye size={16} />}>
            Print Profile
          </Button>
          <Button variant="contained" color="warning" startIcon={<FileText size={16} />}>
            Edit Profile
          </Button>
        </Stack>
      </Stack>

      <Card variant="outlined" sx={{ borderRadius: 3, mb: 3 }}>
        <CardContent>
          <Stack direction={{ xs: "column", md: "row" }} spacing={3}>
            <Avatar sx={{ width: 96, height: 96 }} src="https://i.pravatar.cc/150?img=3" />
            <Box sx={{ flex: 1 }}>
              <Typography variant="h4" fontWeight={700} sx={{ mb: 1 }}>
                John Smith
              </Typography>
              <Typography variant="h6" color="primary.main" sx={{ mb: 2 }}>
                Senior Software Engineer
              </Typography>

              <Stack direction="row" spacing={1} flexWrap="wrap" sx={{ mb: 2 }}>
                <Chip color="success" label="Active" />
                <Chip color="info" label="Engineering" />
                <Chip color="secondary" label="San Francisco Office" />
                <Typography variant="body2" color="text.secondary" sx={{ alignSelf: "center" }}>
                  Joined: Jan 15, 2020
                </Typography>
              </Stack>

              <Tabs value={0}>
                {[
                  "Personal Details",
                  "Employment Info",
                  "Contact Details",
                  "Emergency Contact",
                  "Documents",
                  "More",
                ].map((label) => (
                  <Tab key={label} label={label} />
                ))}
              </Tabs>
            </Box>
          </Stack>
        </CardContent>
      </Card>

      <Grid container spacing={3}>
        <Grid item xs={12} lg={8}>
          <Stack spacing={3}>
            <Card variant="outlined" sx={{ borderRadius: 3 }}>
              <CardContent>
                <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
                  Personal Information
                </Typography>
                <Grid container spacing={2}>
                  {[
                    ["Full Name", "John Michael Smith"],
                    ["Date of Birth", "March 15, 1990"],
                    ["Gender", "Male"],
                    ["Marital Status", "Married"],
                    ["Nationality", "United States"],
                    ["Blood Group", "O+"],
                  ].map(([label, value]) => (
                    <Grid item xs={12} md={6} key={label}>
                      <Typography variant="caption" color="text.secondary">
                        {label}
                      </Typography>
                      <Typography fontWeight={600}>{value}</Typography>
                    </Grid>
                  ))}
                </Grid>
              </CardContent>
            </Card>

            <Card variant="outlined" sx={{ borderRadius: 3 }}>
              <CardContent>
                <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
                  Contact Information
                </Typography>
                <Stack spacing={2}>
                  <Stack direction="row" spacing={1} alignItems="center">
                    <Mail size={16} />
                    <Typography fontWeight={600}>john.smith@karnovate.com</Typography>
                  </Stack>
                  <Stack direction="row" spacing={1} alignItems="center">
                    <Phone size={16} />
                    <Typography fontWeight={600}>+1 (555) 123-4567</Typography>
                  </Stack>
                  <Stack direction="row" spacing={1} alignItems="center">
                    <Send size={16} />
                    <Typography fontWeight={600}>+1 (555) 987-6543</Typography>
                  </Stack>
                  <Stack direction="row" spacing={1} alignItems="center">
                    <Building size={16} />
                    <Typography fontWeight={600}>
                      123 Main Street, Apt 4B, San Francisco, CA 94102
                    </Typography>
                  </Stack>
                </Stack>
              </CardContent>
            </Card>
          </Stack>
        </Grid>

        <Grid item xs={12} lg={4}>
          <Stack spacing={3}>
            <Card variant="outlined" sx={{ borderRadius: 3 }}>
              <CardContent>
                <Typography fontWeight={700} sx={{ mb: 2 }}>
                  Quick Actions
                </Typography>
                <Stack spacing={2}>
                  {quickActions.map((action) => (
                    <Button
                      key={action.label}
                      variant="contained"
                      sx={{ justifyContent: "flex-start", bgcolor: action.color }}
                      startIcon={<action.icon size={16} />}
                    >
                      {action.label}
                    </Button>
                  ))}
                </Stack>
              </CardContent>
            </Card>

            <Card variant="outlined" sx={{ borderRadius: 3 }}>
              <CardContent>
                <Typography fontWeight={700} sx={{ mb: 2 }}>
                  Health Details
                </Typography>
                <Stack spacing={1}>
                  <Stack direction="row" spacing={1} alignItems="center">
                    <Heart size={16} />
                    <Typography variant="body2">Blood Group: O+</Typography>
                  </Stack>
                  <Stack direction="row" spacing={1} alignItems="center">
                    <CheckCircle size={16} />
                    <Typography variant="body2">Medical Insurance Active</Typography>
                  </Stack>
                </Stack>
              </CardContent>
            </Card>

            <Card variant="outlined" sx={{ borderRadius: 3 }}>
              <CardContent>
                <Typography fontWeight={700} sx={{ mb: 2 }}>
                  Direct Reports
                </Typography>
                <Stack spacing={2}>
                  {directReports.map((report) => (
                    <Stack key={report.name} direction="row" spacing={2} alignItems="center">
                      <Avatar src={report.avatar} />
                      <Box>
                        <Typography fontWeight={600}>{report.name}</Typography>
                        <Typography variant="body2" color="text.secondary">
                          {report.role}
                        </Typography>
                      </Box>
                    </Stack>
                  ))}
                </Stack>
              </CardContent>
            </Card>
          </Stack>
        </Grid>
      </Grid>
    </Box>
  );
}
