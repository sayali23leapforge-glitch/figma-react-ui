import { Search, Download, List, Grid, Plus } from "lucide-react";
import {
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Grid as MuiGrid,
  Stack,
  TextField,
  Typography,
} from "@mui/material";

export function EmployeeDirectoryGrid() {
  const employees = [
    { name: "John Smith", role: "Senior Software Engineer", dept: "Engineering", email: "john.smith@karnovate.com", phone: "+1 (555) 123-4567", location: "San Francisco, CA", empId: "EMP001", joined: "Jan 15, 2020", dob: "March 12, 1985", avatar: "https://i.pravatar.cc/150?img=7" },
    { name: "Lisa Chen", role: "Marketing Manager", dept: "Marketing", email: "lisa.chen@karnovate.com", phone: "+1 (555) 234-5678", location: "New York, NY", empId: "EMP002", joined: "Feb 20, 2019", dob: "July 8, 1988", avatar: "https://i.pravatar.cc/150?img=5" },
    { name: "David Park", role: "Sales Director", dept: "Sales", email: "david.park@karnovate.com", phone: "+1 (555) 345-6789", location: "Chicago, IL", empId: "EMP003", joined: "May 10, 2018", dob: "Nov 21, 1982", avatar: "https://i.pravatar.cc/150?img=11" },
    { name: "Maria Garcia", role: "Product Designer", dept: "Design", email: "maria.garcia@karnovate.com", phone: "+1 (555) 456-7890", location: "Austin, TX", empId: "EMP004", joined: "Aug 5, 2021", dob: "Apr 18, 1990", avatar: "https://i.pravatar.cc/150?img=9" },
  ];

  return (
    <Box sx={{ p: 3 }}>
      <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 3 }}>
        <Box>
          <Typography variant="h4" fontWeight={700}>
            Employee Directory
          </Typography>
          <Typography color="text.secondary">Grid view of employees</Typography>
        </Box>
        <Button variant="contained" color="warning" startIcon={<Plus size={16} />}>
          New Employee
        </Button>
      </Stack>

      <Card variant="outlined" sx={{ borderRadius: 3, mb: 3 }}>
        <CardContent>
          <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }}>
            <TextField
              fullWidth
              placeholder="Search employees..."
              InputProps={{
                startAdornment: <Search size={16} />,
              }}
            />
            <Button variant="outlined" startIcon={<Download size={16} />}>
              Export
            </Button>
          </Stack>
        </CardContent>
      </Card>

      <MuiGrid container spacing={3}>
        {employees.map((employee) => (
          <MuiGrid item xs={12} md={6} lg={4} key={employee.empId}>
            <Card variant="outlined" sx={{ borderRadius: 3 }}>
              <CardContent>
                <Stack spacing={2} alignItems="center">
                  <Avatar src={employee.avatar} sx={{ width: 72, height: 72 }} />
                  <Box textAlign="center">
                    <Typography fontWeight={700}>{employee.name}</Typography>
                    <Typography variant="body2" color="text.secondary">
                      {employee.role}
                    </Typography>
                    <Chip label={employee.dept} size="small" sx={{ mt: 1 }} />
                  </Box>
                  <Stack spacing={0.5} alignItems="center">
                    <Typography variant="caption" color="text.secondary">
                      {employee.email}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {employee.phone}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {employee.location}
                    </Typography>
                  </Stack>
                </Stack>
              </CardContent>
            </Card>
          </MuiGrid>
        ))}
      </MuiGrid>
    </Box>
  );
}
