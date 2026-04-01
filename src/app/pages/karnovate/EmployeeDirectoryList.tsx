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
  Menu,
  MenuItem,
  OutlinedInput,
  Paper,
  Select,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
} from "@mui/material";
import { Link as RouterLink } from "react-router";
import SearchIcon from "@mui/icons-material/Search";
import DownloadIcon from "@mui/icons-material/Download";
import FilterListIcon from "@mui/icons-material/FilterList";
import ViewListIcon from "@mui/icons-material/ViewList";
import GridViewIcon from "@mui/icons-material/GridView";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import GroupsIcon from "@mui/icons-material/Groups";

export function EmployeeDirectoryList() {
  const [viewMode, setViewMode] = useState<"list" | "grid">("list");
  const [menuAnchor, setMenuAnchor] = useState<null | HTMLElement>(null);
  const [activeEmployeeId, setActiveEmployeeId] = useState<string | null>(null);

  const employees = [
    {
      id: "1",
      name: "Sarah Johnson",
      email: "sarah.johnson@company.com",
      department: "Engineering",
      departmentColor: "#e3f2fd",
      departmentText: "#1d4ed8",
      position: "Senior Developer",
      location: "San Francisco",
      status: "Active",
      statusColor: "#dcfce7",
      statusText: "#15803d",
      avatar: "https://i.pravatar.cc/150?img=1",
    },
    {
      id: "2",
      name: "Mark Wilson",
      email: "mark.wilson@company.com",
      department: "Product",
      departmentColor: "#f3e8ff",
      departmentText: "#6b21a8",
      position: "Product Manager",
      location: "New York",
      status: "Onboarding",
      statusColor: "#fef3c7",
      statusText: "#b45309",
      avatar: "https://i.pravatar.cc/150?img=2",
    },
    {
      id: "3",
      name: "Emily Davis",
      email: "emily.davis@company.com",
      department: "Design",
      departmentColor: "#fce7f3",
      departmentText: "#be185d",
      position: "UX Designer",
      location: "London",
      status: "Active",
      statusColor: "#dcfce7",
      statusText: "#15803d",
      avatar: "https://i.pravatar.cc/150?img=3",
    },
    {
      id: "4",
      name: "David Rodriguez",
      email: "david.rodriguez@company.com",
      department: "Marketing",
      departmentColor: "#dcfce7",
      departmentText: "#15803d",
      position: "Marketing Director",
      location: "Remote",
      status: "Active",
      statusColor: "#dcfce7",
      statusText: "#15803d",
      avatar: "https://i.pravatar.cc/150?img=4",
    },
    {
      id: "5",
      name: "Lisa Chen",
      email: "lisa.chen@company.com",
      department: "Sales",
      departmentColor: "#ffedd5",
      departmentText: "#c2410c",
      position: "Sales Manager",
      location: "San Francisco",
      status: "Active",
      statusColor: "#dcfce7",
      statusText: "#15803d",
      avatar: "https://i.pravatar.cc/150?img=5",
    },
  ];

  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>, employeeId: string) => {
    setMenuAnchor(event.currentTarget);
    setActiveEmployeeId(employeeId);
  };

  const handleMenuClose = () => {
    setMenuAnchor(null);
    setActiveEmployeeId(null);
  };

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#f8fafc" }}>
      <Box sx={{ bgcolor: "#fff", borderBottom: "1px solid", borderColor: "divider", px: 4, py: 3 }}>
        <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }} justifyContent="space-between">
          <Box>
            <Typography variant="h4" fontWeight={700} color="text.primary">
              Employee Directory
            </Typography>
            <Breadcrumbs sx={{ mt: 1 }}>
              <MuiLink component={RouterLink} to="/karnovate" underline="hover" color="text.secondary">
                Home
              </MuiLink>
              <Typography color="text.secondary">HRM</Typography>
              <Typography color="text.primary">Employee Directory</Typography>
            </Breadcrumbs>
          </Box>
          <Button variant="contained" color="warning" startIcon={<PersonAddIcon />}>
            New Employee
          </Button>
        </Stack>
      </Box>

      <Box sx={{ p: 4 }}>
        <Grid container spacing={3} sx={{ mb: 3 }}>
          {[
            { label: "Total Employees", value: "247", icon: <GroupsIcon sx={{ color: "#1d4ed8" }} />, bg: "#e3f2fd" },
            { label: "Active", value: "234", icon: <PersonAddIcon sx={{ color: "#15803d" }} />, bg: "#dcfce7" },
            { label: "On Leave", value: "8", icon: <GroupsIcon sx={{ color: "#b45309" }} />, bg: "#fef3c7" },
            { label: "Onboarding", value: "5", icon: <GroupsIcon sx={{ color: "#6b21a8" }} />, bg: "#f3e8ff" },
          ].map((stat) => (
            <Grid item xs={12} sm={6} lg={3} key={stat.label}>
              <Paper variant="outlined" sx={{ p: 3, borderRadius: 2 }}>
                <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 1 }}>
                  <Box sx={{ bgcolor: stat.bg, p: 1.5, borderRadius: 2 }}>{stat.icon}</Box>
                  <Typography variant="h4" fontWeight={700} color="text.primary">
                    {stat.value}
                  </Typography>
                </Stack>
                <Typography variant="body2" color="text.secondary">
                  {stat.label}
                </Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>

        <Paper variant="outlined" sx={{ p: 2, borderRadius: 2, mb: 3 }}>
          <Stack direction={{ xs: "column", lg: "row" }} spacing={2} alignItems={{ lg: "center" }} justifyContent="space-between">
            <OutlinedInput
              placeholder="Search employees..."
              startAdornment={<SearchIcon sx={{ mr: 1, color: "text.secondary" }} />}
              sx={{ maxWidth: 420, width: "100%" }}
            />

            <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }}>
              <Select defaultValue="all" sx={{ width: 180 }}>
                <MenuItem value="all">All Departments</MenuItem>
                <MenuItem value="engineering">Engineering</MenuItem>
                <MenuItem value="product">Product</MenuItem>
                <MenuItem value="design">Design</MenuItem>
                <MenuItem value="marketing">Marketing</MenuItem>
                <MenuItem value="sales">Sales</MenuItem>
              </Select>

              <Select defaultValue="all" sx={{ width: 180 }}>
                <MenuItem value="all">All Locations</MenuItem>
                <MenuItem value="sf">San Francisco</MenuItem>
                <MenuItem value="ny">New York</MenuItem>
                <MenuItem value="london">London</MenuItem>
                <MenuItem value="remote">Remote</MenuItem>
              </Select>

              <IconButton color="inherit">
                <DownloadIcon />
              </IconButton>
              <IconButton color="inherit">
                <FilterListIcon />
              </IconButton>

              <ToggleButtonGroup
                value={viewMode}
                exclusive
                onChange={(_, value) => value && setViewMode(value)}
                size="small"
              >
                <ToggleButton value="list">
                  <ViewListIcon fontSize="small" />
                </ToggleButton>
                <ToggleButton value="grid">
                  <GridViewIcon fontSize="small" />
                </ToggleButton>
              </ToggleButtonGroup>
            </Stack>
          </Stack>
        </Paper>

        <Paper variant="outlined" sx={{ borderRadius: 2, overflow: "hidden" }}>
          <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }} justifyContent="space-between" sx={{ px: 3, py: 2, borderBottom: "1px solid", borderColor: "divider" }}>
            <Typography variant="h6" fontWeight={600} color="text.primary">
              All Employees
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Showing 1-20 of 247
            </Typography>
          </Stack>

          <TableContainer>
            <Table>
              <TableHead sx={{ bgcolor: "#f8fafc" }}>
                <TableRow>
                  <TableCell>Employee</TableCell>
                  <TableCell>Department</TableCell>
                  <TableCell>Position</TableCell>
                  <TableCell>Location</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {employees.map((employee) => (
                  <TableRow key={employee.id} hover>
                    <TableCell>
                      <Stack direction="row" spacing={2} alignItems="center">
                        <Avatar src={employee.avatar} alt={employee.name} />
                        <Box>
                          <Typography fontWeight={600} color="text.primary">
                            {employee.name}
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            {employee.email}
                          </Typography>
                        </Box>
                      </Stack>
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={employee.department}
                        sx={{ bgcolor: employee.departmentColor, color: employee.departmentText, fontWeight: 600 }}
                      />
                    </TableCell>
                    <TableCell>{employee.position}</TableCell>
                    <TableCell>{employee.location}</TableCell>
                    <TableCell>
                      <Chip
                        label={employee.status}
                        sx={{ bgcolor: employee.statusColor, color: employee.statusText, fontWeight: 600 }}
                      />
                    </TableCell>
                    <TableCell>
                      <Stack direction="row" spacing={1} alignItems="center">
                        <Button component={RouterLink} to={`/karnovate/hrm/employee/${employee.id}`} size="small">
                          View
                        </Button>
                        <IconButton onClick={(event) => handleMenuOpen(event, employee.id)}>
                          <MoreVertIcon fontSize="small" />
                        </IconButton>
                      </Stack>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Paper>

        <Menu anchorEl={menuAnchor} open={Boolean(menuAnchor)} onClose={handleMenuClose}>
          <MenuItem onClick={handleMenuClose}>Edit Profile</MenuItem>
          <MenuItem onClick={handleMenuClose}>View Performance</MenuItem>
          <MenuItem onClick={handleMenuClose}>Manage Leave</MenuItem>
          <MenuItem onClick={handleMenuClose} sx={{ color: "error.main" }}>
            Deactivate
          </MenuItem>
        </Menu>
      </Box>
    </Box>
  );
}
