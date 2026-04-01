import { Link as RouterLink } from "react-router";
import {
  Box,
  Stack,
  Typography,
  Card,
  Button,
  TextField,
  MenuItem,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Avatar,
  Chip,
  Link,
} from "@mui/material";
import { Search, Users, CheckCircle, PauseCircle, TrendingUp } from "lucide-react";

export function UsersManagement() {
  const users = [
    { name: "Sarah Johnson", email: "sarah.johnson@acme.com", role: "Admin", status: "Active", avatar: "https://i.pravatar.cc/150?img=5", dept: "Engineering", lastLogin: "2 hours ago" },
    { name: "Michael Chen", email: "michael.chen@acme.com", role: "Manager", status: "Active", avatar: "https://i.pravatar.cc/150?img=7", dept: "Marketing", lastLogin: "5 hours ago" },
    { name: "Emma Davis", email: "emma.davis@acme.com", role: "User", status: "Active", avatar: "https://i.pravatar.cc/150?img=9", dept: "Sales", lastLogin: "1 day ago" },
    { name: "James Wilson", email: "james.wilson@acme.com", role: "User", status: "Inactive", avatar: "https://i.pravatar.cc/150?img=11", dept: "Support", lastLogin: "2 weeks ago" },
  ];

  return (
    <Box sx={{ p: { xs: 3, md: 6 }, bgcolor: "#f5f7fb", minHeight: "100vh" }}>
      <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ xs: "flex-start", md: "center" }} justifyContent="space-between" sx={{ mb: 4 }}>
        <Box>
          <Typography variant="h5" fontWeight={700} color="text.primary">
            User Management
          </Typography>
          <Stack direction="row" spacing={1} alignItems="center" sx={{ mt: 1, color: "text.secondary" }}>
            <Link component={RouterLink} to="/karnovate" underline="hover" color="inherit">
              Home
            </Link>
            <Typography variant="body2">/</Typography>
            <Typography variant="body2" color="text.primary">
              Users
            </Typography>
          </Stack>
        </Box>
        <Button variant="contained" color="warning">
          Add User
        </Button>
      </Stack>

      <Stack direction={{ xs: "column", md: "row" }} spacing={3} sx={{ mb: 3 }}>
        {[
          { label: "Total Users", value: "247", icon: Users, color: "primary.main" },
          { label: "Active Users", value: "234", icon: CheckCircle, color: "success.main" },
          { label: "Inactive Users", value: "13", icon: PauseCircle, color: "grey.600" },
          { label: "New This Month", value: "18", icon: TrendingUp, color: "secondary.main" },
        ].map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.label} sx={{ p: 3, flex: 1 }}>
              <Stack direction="row" spacing={2} alignItems="center">
                <Box
                  sx={{
                    width: 44,
                    height: 44,
                    borderRadius: 2,
                    bgcolor: "grey.100",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: stat.color,
                  }}
                >
                  <Icon size={20} />
                </Box>
                <Box>
                  <Typography variant="h5" fontWeight={700} color="text.primary">
                    {stat.value}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {stat.label}
                  </Typography>
                </Box>
              </Stack>
            </Card>
          );
        })}
      </Stack>

      <Card>
        <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ xs: "stretch", md: "center" }} justifyContent="space-between" sx={{ px: 3, py: 2.5, borderBottom: "1px solid", borderColor: "divider" }}>
          <Box>
            <Typography variant="h6" fontWeight={700} color="text.primary">
              Users
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Manage user accounts and permissions
            </Typography>
          </Box>
          <Stack direction="row" spacing={2}>
            <TextField
              placeholder="Search users..."
              size="small"
              InputProps={{
                startAdornment: (
                  <Box sx={{ mr: 1.5, display: "flex", alignItems: "center" }}>
                    <Search size={16} />
                  </Box>
                ),
              }}
            />
            <TextField select size="small" defaultValue="all-roles">
              <MenuItem value="all-roles">All Roles</MenuItem>
              <MenuItem value="admin">Admin</MenuItem>
              <MenuItem value="manager">Manager</MenuItem>
              <MenuItem value="user">User</MenuItem>
            </TextField>
          </Stack>
        </Stack>

        <Box sx={{ overflowX: "auto" }}>
          <Table>
            <TableHead sx={{ bgcolor: "grey.50" }}>
              <TableRow>
                <TableCell>User</TableCell>
                <TableCell>Department</TableCell>
                <TableCell>Role</TableCell>
                <TableCell>Last Login</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {users.map((user) => (
                <TableRow key={user.email} hover>
                  <TableCell>
                    <Stack direction="row" spacing={2} alignItems="center">
                      <Avatar src={user.avatar} />
                      <Box>
                        <Typography variant="subtitle2" fontWeight={600} color="text.primary">
                          {user.name}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {user.email}
                        </Typography>
                      </Box>
                    </Stack>
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2" color="text.primary">
                      {user.dept}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Chip label={user.role} size="small" color="primary" variant="outlined" />
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2" color="text.primary">
                      {user.lastLogin}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Chip label={user.status} size="small" color={user.status === "Active" ? "success" : "default"} />
                  </TableCell>
                  <TableCell>
                    <Stack direction="row" spacing={2}>
                      <Button variant="text" size="small">Edit</Button>
                      <Button variant="text" size="small">View</Button>
                    </Stack>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Box>
      </Card>
    </Box>
  );
}
