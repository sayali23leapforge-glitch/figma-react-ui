import { useState } from "react";
import { Link as RouterLink } from "react-router";
import {
  Box,
  Stack,
  Typography,
  Card,
  Button,
  Chip,
  TextField,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Checkbox,
  Avatar,
  Link,
} from "@mui/material";
import {
  Bell,
  Plus,
  Search,
  Shield,
  AlertTriangle,
  X,
  Users as UsersIcon,
  Download,
  Mail,
} from "lucide-react";

export function UsersMFADisabledAlert() {
  const [selectedUsers, setSelectedUsers] = useState<string[]>([]);

  const mfaDisabledUsers = [
    {
      id: "1",
      name: "Sarah Johnson",
      email: "sarah.johnson@company.com",
      role: "Admin",
      status: "Active",
      lastLogin: "2 hours ago",
      ip: "192.168.1.100",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=40&h=40&fit=crop",
    },
    {
      id: "2",
      name: "James Wilson",
      email: "james.wilson@company.com",
      role: "Manager",
      status: "Active",
      lastLogin: "5 hours ago",
      ip: "10.0.0.45",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop",
    },
    {
      id: "3",
      name: "Emily Rodriguez",
      email: "emily.rodriguez@company.com",
      role: "User",
      status: "Active",
      lastLogin: "1 day ago",
      ip: "172.16.1.25",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop",
    },
    {
      id: "4",
      name: "David Martinez",
      email: "david.martinez@company.com",
      role: "Developer",
      status: "Active",
      lastLogin: "3 hours ago",
      ip: "192.168.1.52",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=40&h=40&fit=crop",
    },
    {
      id: "5",
      name: "Lisa Thompson",
      email: "lisa.thompson@company.com",
      role: "User",
      status: "Active",
      lastLogin: "6 hours ago",
      ip: "10.0.0.126",
      avatar: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=40&h=40&fit=crop",
    },
  ];

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#f5f7fb" }}>
      <Box sx={{ bgcolor: "common.white", borderBottom: "1px solid", borderColor: "divider" }}>
        <Stack
          direction={{ xs: "column", md: "row" }}
          spacing={2}
          alignItems={{ xs: "flex-start", md: "center" }}
          justifyContent="space-between"
          sx={{ px: { xs: 3, md: 8 }, py: 3 }}
        >
          <Box>
            <Typography variant="h5" fontWeight={700} color="text.primary">
              Users
            </Typography>
            <Stack direction="row" spacing={1} alignItems="center" sx={{ mt: 1, color: "text.secondary" }}>
              <Link component={RouterLink} to="/" underline="hover" color="inherit">
                Home
              </Link>
              <Typography variant="body2">/</Typography>
              <Link component={RouterLink} to="/karnovate" underline="hover" color="inherit">
                IAM
              </Link>
              <Typography variant="body2">/</Typography>
              <Typography variant="body2" color="text.primary">
                Users
              </Typography>
            </Stack>
          </Box>
          <Stack direction="row" spacing={2}>
            <Button variant="outlined" startIcon={<Bell size={16} />}>
              Alerts
            </Button>
            <Button variant="contained" color="warning" startIcon={<Plus size={16} />}>
              Add User
            </Button>
          </Stack>
        </Stack>
      </Box>

      <Card sx={{ m: { xs: 3, md: 8 }, p: 3, borderLeft: "6px solid", borderLeftColor: "warning.main", bgcolor: "warning.light" }}>
        <Stack direction={{ xs: "column", md: "row" }} spacing={3} alignItems="flex-start">
          <Box
            sx={{
              width: 44,
              height: 44,
              borderRadius: 2,
              bgcolor: "warning.main",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "common.white",
            }}
          >
            <AlertTriangle size={22} />
          </Box>
          <Box sx={{ flex: 1 }}>
            <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1 }}>
              <Typography variant="subtitle1" fontWeight={700} color="warning.dark">
                Security Alert: MFA Disabled Users
              </Typography>
              <Chip label="Warning" size="small" color="warning" />
            </Stack>
            <Typography variant="body2" color="warning.dark" sx={{ mb: 2 }}>
              38 users have Multi-Factor Authentication disabled, making their accounts vulnerable to unauthorized access.
            </Typography>
            <Stack direction="row" spacing={2}>
              <Button variant="contained" color="warning" startIcon={<Shield size={16} />}>
                Enable MFA for All
              </Button>
              <Button variant="outlined" color="warning" startIcon={<Mail size={16} />}>
                Send Reminder Email
              </Button>
            </Stack>
          </Box>
        </Stack>
      </Card>

      <Box sx={{ px: { xs: 3, md: 8 } }}>
        <Stack spacing={2} sx={{ mb: 3 }}>
          <Stack direction="row" spacing={1} alignItems="center" justifyContent="space-between">
            <Typography variant="subtitle2" color="text.secondary">
              Active Filters
            </Typography>
            <Button variant="text" size="small">
              Clear All
            </Button>
          </Stack>
          <Stack direction="row" spacing={1} flexWrap="wrap">
            <Chip label="MFA: Disabled" icon={<AlertTriangle size={14} />} color="warning" />
            <Chip label="Status: Active" color="success" />
            <Button variant="text" size="small" startIcon={<Plus size={14} />}>
              Add Filter
            </Button>
          </Stack>
        </Stack>

        <Stack direction={{ xs: "column", md: "row" }} spacing={3} sx={{ mb: 3 }}>
          {[
            { label: "MFA Disabled", value: "38", icon: AlertTriangle, color: "warning.main" },
            { label: "Total Users", value: "247", icon: UsersIcon, color: "primary.main" },
            { label: "At Risk", value: "15.4%", icon: AlertTriangle, color: "error.main" },
            { label: "Last 30 Days", value: "12", icon: AlertTriangle, color: "info.main" },
          ].map((stat) => {
            const Icon = stat.icon;
            return (
              <Card key={stat.label} sx={{ p: 3, flex: 1 }}>
                <Stack direction="row" spacing={2} alignItems="center">
                  <Box
                    sx={{
                      width: 40,
                      height: 40,
                      borderRadius: 2,
                      bgcolor: "grey.100",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: stat.color,
                    }}
                  >
                    <Icon size={18} />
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

        <Card sx={{ p: 2, mb: 3 }}>
          <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ xs: "flex-start", md: "center" }} justifyContent="space-between">
            <Stack direction="row" spacing={2} alignItems="center">
              <Checkbox />
              <Typography variant="subtitle2" color="text.secondary">
                Select All (38 users)
              </Typography>
            </Stack>
            <Stack direction="row" spacing={2}>
              <Button variant="contained" startIcon={<Shield size={16} />}>
                Enable MFA for Selected
              </Button>
              <Button variant="outlined" startIcon={<Mail size={16} />}>
                Send Notification
              </Button>
              <Button variant="outlined" startIcon={<Download size={16} />}>
                Export
              </Button>
            </Stack>
          </Stack>
        </Card>

        <Card sx={{ overflow: "hidden" }}>
          <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ px: 3, py: 2.5, borderBottom: "1px solid", borderColor: "divider" }}>
            <Typography variant="h6" fontWeight={700} color="text.primary">
              Users List
            </Typography>
            <Stack direction="row" spacing={1} alignItems="center">
              <Search size={16} />
              <TextField placeholder="Search users..." size="small" />
              <Button variant="outlined" size="small">
                Filters
              </Button>
            </Stack>
          </Stack>

          <Box sx={{ overflowX: "auto" }}>
            <Table>
              <TableHead sx={{ bgcolor: "grey.50" }}>
                <TableRow>
                  <TableCell padding="checkbox">
                    <Checkbox />
                  </TableCell>
                  <TableCell>User</TableCell>
                  <TableCell>Role</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell>MFA Status</TableCell>
                  <TableCell>Last Login</TableCell>
                  <TableCell>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {mfaDisabledUsers.map((user) => (
                  <TableRow key={user.id} hover>
                    <TableCell padding="checkbox">
                      <Checkbox checked={selectedUsers.includes(user.id)} />
                    </TableCell>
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
                      <Chip label={user.role} size="small" color="primary" variant="outlined" />
                    </TableCell>
                    <TableCell>
                      <Chip label={user.status} size="small" color="success" />
                    </TableCell>
                    <TableCell>
                      <Chip label="Disabled" size="small" color="warning" icon={<AlertTriangle size={12} />} />
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" color="text.secondary">
                        {user.lastLogin}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {user.ip}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Button variant="contained" size="small">
                        Enable MFA
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Box>

          <Box sx={{ px: 3, py: 2, borderTop: "1px solid", borderColor: "divider" }}>
            <Typography variant="body2" color="text.secondary">
              Showing 1-5 of 38 users
            </Typography>
          </Box>
        </Card>
      </Box>
    </Box>
  );
}
