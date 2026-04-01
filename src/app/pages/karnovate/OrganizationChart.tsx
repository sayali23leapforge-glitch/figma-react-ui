import { useState } from "react";
import {
  Avatar,
  Box,
  Breadcrumbs,
  Button,
  Chip,
  Grid,
  IconButton,
  Link as MuiLink,
  MenuItem,
  Paper,
  Select,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { Link as RouterLink } from "react-router";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import MailIcon from "@mui/icons-material/Mail";
import PhoneIcon from "@mui/icons-material/Phone";
import BusinessIcon from "@mui/icons-material/Business";
import SearchIcon from "@mui/icons-material/Search";
import DownloadIcon from "@mui/icons-material/Download";
import ZoomInIcon from "@mui/icons-material/ZoomIn";
import ZoomOutIcon from "@mui/icons-material/ZoomOut";
import PeopleIcon from "@mui/icons-material/People";

export function OrganizationChart() {
  const [expandedDepts, setExpandedDepts] = useState<string[]>(["engineering", "sales"]);
  const [zoomLevel, setZoomLevel] = useState(100);

  const ceo = {
    name: "Robert Anderson",
    title: "Chief Executive Officer",
    email: "robert.a@company.com",
    phone: "+1 (555) 100-0001",
    avatar: "https://i.pravatar.cc/150?img=15",
  };

  const executiveTeam = [
    {
      id: "engineering",
      name: "Michael Chen",
      title: "Chief Technology Officer",
      email: "michael.c@company.com",
      phone: "+1 (555) 100-0002",
      avatar: "https://i.pravatar.cc/150?img=8",
      department: "Engineering",
      teamSize: 82,
      color: "#3b82f6",
      teams: [
        { name: "Frontend Team", lead: "Sarah Johnson", avatar: "https://i.pravatar.cc/150?img=1", members: 24 },
        { name: "Backend Team", lead: "David Park", avatar: "https://i.pravatar.cc/150?img=16", members: 28 },
        { name: "DevOps Team", lead: "Alex Morgan", avatar: "https://i.pravatar.cc/150?img=11", members: 12 },
        { name: "QA Team", lead: "Emma Wilson", avatar: "https://i.pravatar.cc/150?img=17", members: 18 },
      ],
    },
    {
      id: "sales",
      name: "Jennifer Martinez",
      title: "Chief Sales Officer",
      email: "jennifer.m@company.com",
      phone: "+1 (555) 100-0003",
      avatar: "https://i.pravatar.cc/150?img=9",
      department: "Sales",
      teamSize: 45,
      color: "#22c55e",
      teams: [
        { name: "Enterprise Sales", lead: "Lisa Chen", avatar: "https://i.pravatar.cc/150?img=5", members: 18 },
        { name: "SMB Sales", lead: "Tom Rodriguez", avatar: "https://i.pravatar.cc/150?img=18", members: 15 },
        { name: "Sales Operations", lead: "Kate Williams", avatar: "https://i.pravatar.cc/150?img=19", members: 12 },
      ],
    },
    {
      id: "marketing",
      name: "David Rodriguez",
      title: "Chief Marketing Officer",
      email: "david.r@company.com",
      phone: "+1 (555) 100-0004",
      avatar: "https://i.pravatar.cc/150?img=4",
      department: "Marketing",
      teamSize: 35,
      color: "#f59e0b",
      teams: [
        { name: "Content Marketing", lead: "Sophie Turner", avatar: "https://i.pravatar.cc/150?img=20", members: 12 },
        { name: "Digital Marketing", lead: "Chris Anderson", avatar: "https://i.pravatar.cc/150?img=21", members: 15 },
        { name: "Brand & Creative", lead: "Maya Patel", avatar: "https://i.pravatar.cc/150?img=22", members: 8 },
      ],
    },
    {
      id: "product",
      name: "Amanda Taylor",
      title: "Chief Product Officer",
      email: "amanda.t@company.com",
      phone: "+1 (555) 100-0005",
      avatar: "https://i.pravatar.cc/150?img=23",
      department: "Product",
      teamSize: 32,
      color: "#8b5cf6",
      teams: [
        { name: "Product Management", lead: "Mark Wilson", avatar: "https://i.pravatar.cc/150?img=2", members: 18 },
        { name: "Product Design", lead: "Emily Davis", avatar: "https://i.pravatar.cc/150?img=3", members: 14 },
      ],
    },
    {
      id: "hr",
      name: "Patricia Lee",
      title: "Chief Human Resources Officer",
      email: "patricia.l@company.com",
      phone: "+1 (555) 100-0006",
      avatar: "https://i.pravatar.cc/150?img=24",
      department: "HR & Admin",
      teamSize: 25,
      color: "#ec4899",
      teams: [
        { name: "Recruitment", lead: "James Wilson", avatar: "https://i.pravatar.cc/150?img=25", members: 8 },
        { name: "HR Operations", lead: "Rachel Green", avatar: "https://i.pravatar.cc/150?img=26", members: 10 },
        { name: "L&D", lead: "Oliver Brown", avatar: "https://i.pravatar.cc/150?img=27", members: 7 },
      ],
    },
  ];

  const toggleDepartment = (deptId: string) => {
    setExpandedDepts((prev) =>
      prev.includes(deptId) ? prev.filter((id) => id !== deptId) : [...prev, deptId]
    );
  };

  const handleZoomIn = () => setZoomLevel((prev) => Math.min(prev + 10, 150));
  const handleZoomOut = () => setZoomLevel((prev) => Math.max(prev - 10, 50));

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#f8fafc" }}>
      <Box sx={{ bgcolor: "#fff", borderBottom: "1px solid", borderColor: "divider", px: 4, py: 3 }}>
        <Stack direction={{ xs: "column", lg: "row" }} spacing={2} alignItems={{ lg: "center" }} justifyContent="space-between">
          <Box>
            <Typography variant="h4" fontWeight={700} color="text.primary">
              Organization Chart
            </Typography>
            <Breadcrumbs sx={{ mt: 1 }}>
              <MuiLink component={RouterLink} to="/karnovate" underline="hover" color="text.secondary">
                Home
              </MuiLink>
              <Typography color="text.secondary">HRM</Typography>
              <Typography color="text.primary">Organization</Typography>
            </Breadcrumbs>
          </Box>
          <Stack direction="row" spacing={2} alignItems="center">
            <Paper variant="outlined" sx={{ display: "flex", alignItems: "center", px: 1 }}>
              <IconButton size="small" onClick={handleZoomOut}>
                <ZoomOutIcon fontSize="small" />
              </IconButton>
              <Typography variant="body2" sx={{ px: 1 }}>
                {zoomLevel}%
              </Typography>
              <IconButton size="small" onClick={handleZoomIn}>
                <ZoomInIcon fontSize="small" />
              </IconButton>
            </Paper>
            <Select defaultValue="all" size="small" sx={{ minWidth: 180 }}>
              <MenuItem value="all">All Departments</MenuItem>
              <MenuItem value="engineering">Engineering</MenuItem>
              <MenuItem value="sales">Sales</MenuItem>
              <MenuItem value="marketing">Marketing</MenuItem>
              <MenuItem value="product">Product</MenuItem>
              <MenuItem value="hr">HR & Admin</MenuItem>
            </Select>
            <Button variant="outlined" startIcon={<DownloadIcon />}>
              Export
            </Button>
          </Stack>
        </Stack>
      </Box>

      <Box sx={{ p: 4 }}>
        <Paper variant="outlined" sx={{ p: 2, borderRadius: 3, mb: 3 }}>
          <TextField
            placeholder="Search employees..."
            fullWidth
            InputProps={{
              startAdornment: <SearchIcon fontSize="small" />,
            }}
          />
        </Paper>

        <Box sx={{ overflowX: "auto", pb: 4, transform: `scale(${zoomLevel / 100})`, transformOrigin: "top center", transition: "transform 0.2s" }}>
          <Box sx={{ display: "inline-flex", flexDirection: "column", alignItems: "center", minWidth: "100%" }}>
            <Paper variant="outlined" sx={{ p: 3, borderRadius: 3, borderColor: "#f97316", borderWidth: 2, mb: 4, width: 320 }}>
              <Stack direction="row" spacing={2} alignItems="center">
                <Avatar src={ceo.avatar} sx={{ width: 64, height: 64 }} />
                <Box>
                  <Typography fontWeight={700} color="text.primary">
                    {ceo.name}
                  </Typography>
                  <Typography color="warning.main" fontWeight={600}>
                    {ceo.title}
                  </Typography>
                  <Stack spacing={0.5} sx={{ mt: 1 }}>
                    <Stack direction="row" spacing={1} alignItems="center">
                      <MailIcon fontSize="small" />
                      <Typography variant="caption" color="text.secondary">
                        {ceo.email}
                      </Typography>
                    </Stack>
                    <Stack direction="row" spacing={1} alignItems="center">
                      <PhoneIcon fontSize="small" />
                      <Typography variant="caption" color="text.secondary">
                        {ceo.phone}
                      </Typography>
                    </Stack>
                  </Stack>
                </Box>
              </Stack>
            </Paper>

            <Box sx={{ width: 2, height: 40, bgcolor: "#d1d5db" }} />

            <Box sx={{ position: "relative" }}>
              <Box sx={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, bgcolor: "#d1d5db" }} />
              <Box sx={{ display: "flex", gap: 4, pt: 6 }}>
                {executiveTeam.map((exec) => (
                  <Box key={exec.id} sx={{ position: "relative" }}>
                    <Box sx={{ position: "absolute", top: -48, left: "50%", transform: "translateX(-50%)", width: 2, height: 48, bgcolor: "#d1d5db" }} />
                    <Paper variant="outlined" sx={{ p: 2.5, borderRadius: 3, width: 280, mb: 2 }}>
                      <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
                        <Avatar src={exec.avatar} sx={{ width: 56, height: 56 }} />
                        <Box>
                          <Typography fontWeight={700} color="text.primary">
                            {exec.name}
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            {exec.title}
                          </Typography>
                          <Chip label={exec.department} size="small" sx={{ bgcolor: exec.color, color: "#fff", mt: 0.5 }} />
                        </Box>
                      </Stack>
                      <Stack spacing={0.5} sx={{ mb: 2 }}>
                        <Stack direction="row" spacing={1} alignItems="center">
                          <MailIcon fontSize="small" />
                          <Typography variant="caption" color="text.secondary" noWrap>
                            {exec.email}
                          </Typography>
                        </Stack>
                        <Stack direction="row" spacing={1} alignItems="center">
                          <PeopleIcon fontSize="small" />
                          <Typography variant="caption" color="text.secondary">
                            {exec.teamSize} team members
                          </Typography>
                        </Stack>
                      </Stack>
                      <Button size="small" onClick={() => toggleDepartment(exec.id)} fullWidth>
                        {expandedDepts.includes(exec.id) ? "Hide Teams" : "Show Teams"}
                        {expandedDepts.includes(exec.id) ? <ExpandMoreIcon /> : <ChevronRightIcon />}
                      </Button>
                    </Paper>

                    {expandedDepts.includes(exec.id) && exec.teams && (
                      <Box sx={{ position: "relative" }}>
                        <Box sx={{ position: "absolute", top: -16, left: "50%", transform: "translateX(-50%)", width: 2, height: 32, bgcolor: "#d1d5db" }} />
                        {exec.teams.length > 1 && (
                          <Box sx={{ position: "absolute", top: 16, left: 0, right: 0, height: 2, bgcolor: "#d1d5db" }} />
                        )}
                        <Box sx={{ display: "flex", gap: 2, pt: 4 }}>
                          {exec.teams.map((team) => (
                            <Box key={team.name} sx={{ position: "relative" }}>
                              <Box sx={{ position: "absolute", top: -32, left: "50%", transform: "translateX(-50%)", width: 2, height: 32, bgcolor: "#d1d5db" }} />
                              <Paper variant="outlined" sx={{ p: 2, borderRadius: 2, width: 220, bgcolor: "#f8fafc" }}>
                                <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 1 }}>
                                  <Avatar src={team.avatar} sx={{ width: 32, height: 32 }} />
                                  <Box>
                                    <Typography fontWeight={600} color="text.primary" sx={{ fontSize: 14 }}>
                                      {team.name}
                                    </Typography>
                                    <Typography variant="caption" color="text.secondary">
                                      {team.lead}
                                    </Typography>
                                  </Box>
                                </Stack>
                                <Stack direction="row" spacing={1} alignItems="center">
                                  <PeopleIcon fontSize="small" />
                                  <Typography variant="caption" color="text.secondary">
                                    {team.members} members
                                  </Typography>
                                </Stack>
                              </Paper>
                            </Box>
                          ))}
                        </Box>
                      </Box>
                    )}
                  </Box>
                ))}
              </Box>
            </Box>
          </Box>
        </Box>

        <Paper variant="outlined" sx={{ p: 3, borderRadius: 3 }}>
          <Typography fontWeight={700} color="text.primary" sx={{ mb: 2 }}>
            Department Overview
          </Typography>
          <Grid container spacing={2}>
            {executiveTeam.map((dept) => (
              <Grid item xs={12} sm={6} md={2.4} key={dept.id}>
                <Paper variant="outlined" sx={{ p: 2, borderRadius: 2, textAlign: "center" }}>
                  <Box sx={{ width: 48, height: 48, bgcolor: dept.color, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", mx: "auto", mb: 1 }}>
                    <BusinessIcon sx={{ color: "#fff" }} />
                  </Box>
                  <Typography fontWeight={700} color="text.primary">
                    {dept.department}
                  </Typography>
                  <Typography variant="h5" fontWeight={700} color="text.primary">
                    {dept.teamSize}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Employees
                  </Typography>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </Paper>
      </Box>
    </Box>
  );
}
