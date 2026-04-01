import { useEffect, useState } from "react";
import { Search, Grid, List, Download, Plus, Phone, Mail, MapPin, MoreVertical } from "lucide-react";
import {
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Divider,
  FormControl,
  Grid as MuiGrid,
  IconButton,
  InputAdornment,
  MenuItem,
  Select,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  TextField,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
} from "@mui/material";
import { employeeService, type Employee } from "../../../services/mockData";

export function EmployeeDirectory() {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [employees, setEmployees] = useState<Employee[]>([]);

  useEffect(() => {
    employeeService.getAll().then(setEmployees);
  }, []);

  const stats = [
    { label: "Total Employees", value: "247", color: "primary.main" },
    { label: "New Hires", value: "42", color: "success.main" },
    { label: "Managers", value: "15", color: "secondary.main" },
    { label: "Departments", value: "8", color: "warning.main" },
    { label: "On Leave", value: "12", color: "info.main" },
    { label: "Remote", value: "3", color: "error.main" },
  ];

  return (
    <Box sx={{ p: 3 }}>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h4" fontWeight={700} color="text.primary">
          Employee Directory
        </Typography>
        <Stack direction="row" spacing={1} sx={{ mt: 1 }} color="text.secondary">
          <Typography variant="body2">Home</Typography>
          <Typography variant="body2">/</Typography>
          <Typography variant="body2">HRM</Typography>
          <Typography variant="body2">/</Typography>
          <Typography variant="body2" color="text.primary">
            Employee Directory
          </Typography>
        </Stack>
      </Box>

      <Card variant="outlined" sx={{ borderRadius: 3, mb: 3 }}>
        <CardContent>
          <Stack direction={{ xs: "column", lg: "row" }} spacing={2} alignItems={{ lg: "center" }}>
            <Box sx={{ flex: 1 }}>
              <TextField
                fullWidth
                placeholder="Search employees..."
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Search size={18} />
                    </InputAdornment>
                  ),
                }}
              />
            </Box>
            <FormControl sx={{ minWidth: 200 }}>
              <Select value="All Departments">
                <MenuItem value="All Departments">All Departments</MenuItem>
                <MenuItem value="Engineering">Engineering</MenuItem>
                <MenuItem value="Marketing">Marketing</MenuItem>
                <MenuItem value="Sales">Sales</MenuItem>
              </Select>
            </FormControl>
            <FormControl sx={{ minWidth: 160 }}>
              <Select value="All Roles">
                <MenuItem value="All Roles">All Roles</MenuItem>
                <MenuItem value="Manager">Manager</MenuItem>
                <MenuItem value="Engineer">Engineer</MenuItem>
                <MenuItem value="Designer">Designer</MenuItem>
              </Select>
            </FormControl>
            <Stack direction="row" spacing={1} alignItems="center">
              <Button variant="outlined" startIcon={<Download size={16} />}>
                Export
              </Button>
              <ToggleButtonGroup
                value={viewMode}
                exclusive
                onChange={(_, value) => value && setViewMode(value)}
                size="small"
              >
                <ToggleButton value="grid">
                  <Grid size={16} />
                </ToggleButton>
                <ToggleButton value="list">
                  <List size={16} />
                </ToggleButton>
              </ToggleButtonGroup>
              <Button variant="contained" color="warning" startIcon={<Plus size={16} />}>
                New Employee
              </Button>
            </Stack>
          </Stack>
        </CardContent>
      </Card>

      <MuiGrid container spacing={2} sx={{ mb: 3 }}>
        {stats.map((stat) => (
          <MuiGrid item xs={6} md={4} lg={2} key={stat.label}>
            <Card variant="outlined" sx={{ borderRadius: 3, textAlign: "center" }}>
              <CardContent>
                <Typography variant="h5" fontWeight={700} sx={{ color: stat.color }}>
                  {stat.value}
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                  {stat.label}
                </Typography>
              </CardContent>
            </Card>
          </MuiGrid>
        ))}
      </MuiGrid>

      {viewMode === "grid" && (
        <MuiGrid container spacing={3}>
          {employees.map((employee) => (
            <MuiGrid item xs={12} md={6} lg={3} key={employee.id}>
              <Card variant="outlined" sx={{ borderRadius: 3, height: "100%" }}>
                <CardContent sx={{ textAlign: "center" }}>
                  <Avatar sx={{ width: 80, height: 80, mx: "auto", mb: 2 }} src={employee.avatar} />
                  <Typography fontWeight={700}>
                    {employee.firstName} {employee.lastName}
                  </Typography>
                  <Typography variant="body2" color="primary.main">
                    {employee.role}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {employee.department}
                  </Typography>
                </CardContent>
                <Divider />
                <Box sx={{ px: 2, py: 2, bgcolor: "grey.50" }}>
                  <Stack spacing={1}>
                    <Stack direction="row" spacing={1} alignItems="center" color="text.secondary">
                      <Mail size={16} />
                      <Typography variant="body2" noWrap>
                        {employee.email}
                      </Typography>
                    </Stack>
                    <Stack direction="row" spacing={1} alignItems="center" color="text.secondary">
                      <Phone size={16} />
                      <Typography variant="body2">{employee.phone}</Typography>
                    </Stack>
                    <Stack direction="row" spacing={1} alignItems="center" color="text.secondary">
                      <MapPin size={16} />
                      <Typography variant="body2">{employee.location}</Typography>
                    </Stack>
                  </Stack>
                </Box>
                <Divider />
                <Box sx={{ p: 2 }}>
                  <Button fullWidth variant="contained">
                    View Profile
                  </Button>
                </Box>
              </Card>
            </MuiGrid>
          ))}
        </MuiGrid>
      )}

      {viewMode === "list" && (
        <Card variant="outlined" sx={{ borderRadius: 3 }}>
          <CardContent>
            <Typography fontWeight={700}>Showing 1-8 of 247 employees</Typography>
          </CardContent>
          <Divider />
          <Box sx={{ overflowX: "auto" }}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Employee</TableCell>
                  <TableCell>Role</TableCell>
                  <TableCell>Department</TableCell>
                  <TableCell>Contact</TableCell>
                  <TableCell>Location</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell align="right">Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {employees.map((employee) => (
                  <TableRow key={employee.id} hover>
                    <TableCell>
                      <Stack direction="row" spacing={2} alignItems="center">
                        <Avatar src={employee.avatar} />
                        <Box>
                          <Typography fontWeight={600}>
                            {employee.firstName} {employee.lastName}
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            {employee.email}
                          </Typography>
                        </Box>
                      </Stack>
                    </TableCell>
                    <TableCell>{employee.role}</TableCell>
                    <TableCell>{employee.department}</TableCell>
                    <TableCell>{employee.phone}</TableCell>
                    <TableCell>{employee.location}</TableCell>
                    <TableCell>
                      <Chip
                        size="small"
                        label={employee.status}
                        color={
                          employee.status === "active"
                            ? "success"
                            : employee.status === "pending"
                              ? "warning"
                              : "error"
                        }
                      />
                    </TableCell>
                    <TableCell align="right">
                      <IconButton>
                        <MoreVertical size={16} />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Box>
        </Card>
      )}
    </Box>
  );
}
