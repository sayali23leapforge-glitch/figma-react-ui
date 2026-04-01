import {
  Avatar,
  Box,
  Breadcrumbs,
  Button,
  Chip,
  Grid,
  Stack,
  Tab,
  Tabs,
  Typography,
} from "@mui/material";
import EmailIcon from "@mui/icons-material/Email";
import PhoneIcon from "@mui/icons-material/Phone";
import PlaceIcon from "@mui/icons-material/Place";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import DescriptionIcon from "@mui/icons-material/Description";
import BeachAccessIcon from "@mui/icons-material/BeachAccess";

const stats = [
  { label: "Years", value: "2.5", color: "#1d4ed8", bg: "#e3f2fd" },
  { label: "Projects", value: "15", color: "#15803d", bg: "#dcfce7" },
  { label: "Rating", value: "4.8", color: "#6b21a8", bg: "#f3e8ff" },
  { label: "Team Size", value: "5", color: "#c2410c", bg: "#ffedd5" },
];

export function EmployeeProfileOverview() {
  return (
    <Box sx={{ p: 3 }}>
      <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }} justifyContent="space-between" sx={{ mb: 3 }}>
        <Box>
          <Typography variant="h5" fontWeight={700} color="text.primary">
            Employee Profile
          </Typography>
          <Breadcrumbs sx={{ mt: 0.5 }}>
            <Typography color="primary">Home</Typography>
            <Typography color="primary">Employee Directory</Typography>
            <Typography color="text.primary">John Smith</Typography>
          </Breadcrumbs>
        </Box>
        <Button variant="contained">Edit Profile</Button>
      </Stack>

      <Box sx={{ bgcolor: "#fff", borderRadius: 3, border: "1px solid", borderColor: "divider", p: 3 }}>
        <Stack direction={{ xs: "column", md: "row" }} spacing={3} alignItems={{ md: "center" }} sx={{ mb: 3 }}>
          <Avatar src="https://i.pravatar.cc/150?img=7" alt="John Smith" sx={{ width: 80, height: 80, borderRadius: 2 }} />
          <Box>
            <Typography variant="h6" fontWeight={700} color="text.primary">
              John Smith
            </Typography>
            <Typography color="text.secondary">Senior Software Engineer</Typography>
            <Typography variant="body2" color="text.secondary">
              Engineering Department
            </Typography>
            <Stack direction={{ xs: "column", sm: "row" }} spacing={2} sx={{ mt: 1 }}>
              <Stack direction="row" spacing={1} alignItems="center">
                <EmailIcon fontSize="small" color="action" />
                <Typography variant="body2" color="text.secondary">
                  john.smith@karnovate.com
                </Typography>
              </Stack>
              <Stack direction="row" spacing={1} alignItems="center">
                <PhoneIcon fontSize="small" color="action" />
                <Typography variant="body2" color="text.secondary">
                  +1 (555) 123-4567
                </Typography>
              </Stack>
              <Stack direction="row" spacing={1} alignItems="center">
                <PlaceIcon fontSize="small" color="action" />
                <Typography variant="body2" color="text.secondary">
                  San Francisco, CA
                </Typography>
              </Stack>
              <Typography variant="body2" color="text.secondary">
                Joined: Jan 15, 2022
              </Typography>
            </Stack>
          </Box>
          <Box sx={{ ml: { md: "auto" } }}>
            <Chip label="Active" sx={{ bgcolor: "#dcfce7", color: "#15803d", fontWeight: 600 }} />
          </Box>
        </Stack>

        <Tabs value={0} sx={{ borderBottom: "1px solid", borderColor: "divider", mb: 3 }}>
          {[
            "Overview",
            "Personal Info",
            "Employment",
            "Performance",
            "Documents",
            "Activity Log",
          ].map((tab) => (
            <Tab key={tab} label={tab} />
          ))}
        </Tabs>

        <Grid container spacing={3} sx={{ mb: 3 }}>
          {stats.map((stat) => (
            <Grid item xs={12} sm={6} md={3} key={stat.label}>
              <Box sx={{ bgcolor: stat.bg, borderRadius: 2, p: 2, textAlign: "center" }}>
                <Typography variant="h4" fontWeight={700} sx={{ color: stat.color }}>
                  {stat.value}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {stat.label}
                </Typography>
              </Box>
            </Grid>
          ))}
        </Grid>

        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <Typography fontWeight={700} color="text.primary" sx={{ mb: 2 }}>
              Recent Activity
            </Typography>
            <Stack spacing={2}>
              <Stack direction="row" spacing={2} alignItems="center">
                <Box sx={{ width: 32, height: 32, bgcolor: "#dcfce7", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <CheckCircleIcon fontSize="small" sx={{ color: "#15803d" }} />
                </Box>
                <Box>
                  <Typography variant="body2" fontWeight={600} color="text.primary">
                    Completed quarterly review
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    2 hours ago
                  </Typography>
                </Box>
              </Stack>
              <Stack direction="row" spacing={2} alignItems="center">
                <Box sx={{ width: 32, height: 32, bgcolor: "#e3f2fd", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <DescriptionIcon fontSize="small" sx={{ color: "#1d4ed8" }} />
                </Box>
                <Box>
                  <Typography variant="body2" fontWeight={600} color="text.primary">
                    Submitted expense report
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    1 day ago
                  </Typography>
                </Box>
              </Stack>
              <Stack direction="row" spacing={2} alignItems="center">
                <Box sx={{ width: 32, height: 32, bgcolor: "#f3e8ff", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <BeachAccessIcon fontSize="small" sx={{ color: "#6b21a8" }} />
                </Box>
                <Box>
                  <Typography variant="body2" fontWeight={600} color="text.primary">
                    Requested time off for vacation
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    3 days ago
                  </Typography>
                </Box>
              </Stack>
            </Stack>
          </Grid>

          <Grid item xs={12} md={6}>
            <Typography fontWeight={700} color="text.primary" sx={{ mb: 2 }}>
              Skills
            </Typography>
            <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
              {["JavaScript", "React", "Node.js", "Python", "AWS", "Docker"].map((skill) => (
                <Chip key={skill} label={skill} sx={{ bgcolor: "#e3f2fd", color: "#1d4ed8", fontWeight: 600 }} />
              ))}
            </Stack>
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
}
