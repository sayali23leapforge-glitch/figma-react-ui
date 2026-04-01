import { useState } from "react";
import { Mail, Phone, Calendar, MapPin, Edit, UserX, MoreVertical } from "lucide-react";
import {
  Avatar,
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
  Typography,
} from "@mui/material";

export function EmployeeProfile() {
  const [tab, setTab] = useState(0);
  const directReports = [
    { name: "Emily Chen", role: "Software Engineer", avatar: "https://i.pravatar.cc/150?img=5" },
    { name: "Alex Johnson", role: "Junior Developer", avatar: "https://i.pravatar.cc/150?img=7" },
    { name: "Mike Wilson", role: "Junior Developer", avatar: "https://i.pravatar.cc/150?img=9" },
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
            John Smith
          </Typography>
        </Stack>
        <Stack direction="row" spacing={1}>
          <Button variant="contained" startIcon={<Edit size={16} />}>
            Edit Profile
          </Button>
          <Button variant="contained" color="error" startIcon={<UserX size={16} />}>
            Deactivate
          </Button>
        </Stack>
      </Stack>

      <Card variant="outlined" sx={{ borderRadius: 3, mb: 3 }}>
        <CardContent>
          <Stack direction={{ xs: "column", md: "row" }} spacing={3}>
            <Avatar sx={{ width: 96, height: 96 }} src="https://i.pravatar.cc/150?img=3" />
            <Box sx={{ flex: 1 }}>
              <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 2 }}>
                <Box>
                  <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 1 }}>
                    <Typography variant="h4" fontWeight={700}>
                      John Smith
                    </Typography>
                    <Chip label="Active" color="success" />
                  </Stack>
                  <Typography variant="h6" color="primary.main" sx={{ mb: 1 }}>
                    Senior Software Engineer
                  </Typography>
                  <Stack direction="row" spacing={2} color="text.secondary">
                    <Typography variant="body2">Engineering Department</Typography>
                    <Typography variant="body2">Joined Jan 15, 2020</Typography>
                    <Typography variant="body2">ID: EMP-2024-001</Typography>
                  </Stack>
                </Box>
                <Stack direction="row" spacing={1}>
                  <IconButton>
                    <Mail size={18} />
                  </IconButton>
                  <IconButton>
                    <Phone size={18} />
                  </IconButton>
                  <IconButton>
                    <MoreVertical size={18} />
                  </IconButton>
                </Stack>
              </Stack>

              <Tabs value={tab} onChange={(_, value) => setTab(value)}>
                {["Overview", "Employment", "Attendance", "Leave", "Performance", "Documents"].map(
                  (label, index) => (
                    <Tab key={label} label={label} value={index} />
                  )
                )}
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
                <Typography variant="h6" fontWeight={700} sx={{ mb: 3 }}>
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
                <Typography variant="h6" fontWeight={700} sx={{ mb: 3 }}>
                  Contact Information
                </Typography>
                <Stack spacing={2}>
                  <Box>
                    <Typography variant="caption" color="text.secondary">
                      Email Address
                    </Typography>
                    <Typography fontWeight={600}>john.smith@karnovate.com</Typography>
                  </Box>
                  <Box>
                    <Typography variant="caption" color="text.secondary">
                      Phone Number
                    </Typography>
                    <Typography fontWeight={600}>+1 (555) 123-4567</Typography>
                  </Box>
                  <Box>
                    <Typography variant="caption" color="text.secondary">
                      Mobile Number
                    </Typography>
                    <Typography fontWeight={600}>+1 (555) 987-6543</Typography>
                  </Box>
                  <Box>
                    <Typography variant="caption" color="text.secondary">
                      Address
                    </Typography>
                    <Typography fontWeight={600}>123 Main Street, Apt 4B</Typography>
                    <Typography fontWeight={600}>San Francisco, CA 94102</Typography>
                  </Box>
                </Stack>
              </CardContent>
            </Card>

            <Card variant="outlined" sx={{ borderRadius: 3 }}>
              <CardContent>
                <Typography variant="h6" fontWeight={700} sx={{ mb: 3 }}>
                  Emergency Contact
                </Typography>
                <Grid container spacing={2}>
                  {[
                    ["Contact Name", "Jane Smith"],
                    ["Relationship", "Spouse"],
                    ["Phone Number", "+1 (555) 234-5678"],
                    ["Email", "jane.smith@email.com"],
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
          </Stack>
        </Grid>

        <Grid item xs={12} lg={4}>
          <Stack spacing={3}>
            <Card variant="outlined" sx={{ borderRadius: 3 }}>
              <CardContent>
                <Typography fontWeight={700} sx={{ mb: 2 }}>
                  Quick Stats
                </Typography>
                <Stack spacing={2}>
                  {[
                    { label: "Days Present", value: "245", color: "info.main" },
                    { label: "Projects", value: "8", color: "success.main" },
                    { label: "Direct Reports", value: "3", color: "warning.main" },
                  ].map((stat) => (
                    <PaperStat key={stat.label} label={stat.label} value={stat.value} color={stat.color} />
                  ))}
                </Stack>
              </CardContent>
            </Card>

            <Card variant="outlined" sx={{ borderRadius: 3 }}>
              <CardContent>
                <Typography fontWeight={700} sx={{ mb: 2 }}>
                  Work Details
                </Typography>
                <Stack spacing={2}>
                  <Stack direction="row" spacing={1} alignItems="center" color="text.secondary">
                    <Calendar size={16} />
                    <Typography variant="body2">Joined Jan 15, 2020</Typography>
                  </Stack>
                  <Stack direction="row" spacing={1} alignItems="center" color="text.secondary">
                    <MapPin size={16} />
                    <Typography variant="body2">San Francisco, CA</Typography>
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

function PaperStat({ label, value, color }: { label: string; value: string; color: string }) {
  return (
    <Box sx={{ p: 2, borderRadius: 2, bgcolor: "grey.50" }}>
      <Typography variant="caption" color="text.secondary">
        {label}
      </Typography>
      <Typography variant="h6" fontWeight={700} sx={{ color }}>
        {value}
      </Typography>
    </Box>
  );
}
