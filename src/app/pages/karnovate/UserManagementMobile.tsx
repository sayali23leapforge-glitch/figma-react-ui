import { useState } from "react";
import {
  Box,
  Stack,
  Typography,
  Card,
  Button,
  TextField,
  Chip,
} from "@mui/material";
import { Menu, Search, ChevronDown, Shield, Plus, Download } from "lucide-react";

interface UserData {
  id: string;
  name: string;
  email: string;
  role: string;
  status: "Active" | "Pending";
  mfa: "Enabled" | "Disabled";
  lastLogin: string;
  avatar: string;
}

export function UserManagementMobile() {
  const [showFilters, setShowFilters] = useState(false);

  const users: UserData[] = [
    {
      id: "1",
      name: "Sarah Johnson",
      email: "sarah.johnson@company.com",
      role: "Admin",
      status: "Active",
      mfa: "Enabled",
      lastLogin: "2 min ago",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=40&h=40&fit=crop",
    },
    {
      id: "2",
      name: "Michael Chen",
      email: "michael.chen@company.com",
      role: "Super Admin",
      status: "Active",
      mfa: "Enabled",
      lastLogin: "5 min ago",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop",
    },
    {
      id: "3",
      name: "David Martinez",
      email: "david.martinez@company.com",
      role: "Manager",
      status: "Active",
      mfa: "Disabled",
      lastLogin: "1 hour ago",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=40&h=40&fit=crop",
    },
    {
      id: "4",
      name: "Emily Roberts",
      email: "emily.roberts@company.com",
      role: "User",
      status: "Pending",
      mfa: "Disabled",
      lastLogin: "Never",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop",
    },
    {
      id: "5",
      name: "James Wilson",
      email: "james.wilson@company.com",
      role: "Manager",
      status: "Active",
      mfa: "Enabled",
      lastLogin: "3 hours ago",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop",
    },
  ];

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#f5f7fb", display: "flex", flexDirection: "column" }}>
      <Box sx={{ bgcolor: "#1f2937", color: "common.white" }}>
        <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ px: 2, py: 1.5 }}>
          <Button variant="text" sx={{ color: "common.white", minWidth: 0, p: 1 }}>
            <Menu size={22} />
          </Button>
          <Box>
            <Typography variant="subtitle1" fontWeight={700} align="center">
              Karnovate
            </Typography>
            <Typography variant="caption" color="grey.300" align="center" display="block">
              User Management
            </Typography>
          </Box>
          <Box sx={{ width: 32, height: 32 }} />
        </Stack>
      </Box>

      <Box sx={{ bgcolor: "common.white", borderBottom: "1px solid", borderColor: "divider", px: 2, py: 1 }}>
        <Stack direction="row" spacing={1} alignItems="center" sx={{ color: "text.secondary" }}>
          <Typography variant="caption">Home</Typography>
          <Typography variant="caption">/</Typography>
          <Typography variant="caption">IAM</Typography>
          <Typography variant="caption">/</Typography>
          <Typography variant="caption" color="text.primary">
            Users
          </Typography>
        </Stack>
      </Box>

      <Box sx={{ bgcolor: "common.white", borderBottom: "1px solid", borderColor: "divider", px: 2, py: 2 }}>
        <TextField
          fullWidth
          placeholder="Search users..."
          InputProps={{
            startAdornment: (
              <Box sx={{ mr: 1.5, display: "flex", alignItems: "center" }}>
                <Search size={16} />
              </Box>
            ),
          }}
        />
      </Box>

      <Box sx={{ bgcolor: "common.white", borderBottom: "1px solid", borderColor: "divider", px: 2, py: 1.5 }}>
        <Button
          variant="text"
          onClick={() => setShowFilters(!showFilters)}
          endIcon={<ChevronDown size={16} style={{ transform: showFilters ? "rotate(180deg)" : "rotate(0deg)" }} />}
        >
          Advanced Filters
        </Button>
      </Box>

      <Box sx={{ bgcolor: "common.white", borderBottom: "1px solid", borderColor: "divider", px: 2, py: 2 }}>
        <Stack direction="row" alignItems="center" justifyContent="space-between">
          <Box>
            <Typography variant="subtitle1" fontWeight={700} color="text.primary">
              All Users
            </Typography>
            <Typography variant="caption" color="text.secondary">
              247 total
            </Typography>
          </Box>
          <Button variant="text">More</Button>
        </Stack>
      </Box>

      <Box sx={{ flex: 1, overflowY: "auto", p: 2 }}>
        <Stack spacing={2}>
          {users.map((user) => (
            <Card key={user.id} sx={{ p: 2 }}>
              <Stack direction="row" spacing={2} alignItems="flex-start" sx={{ mb: 2 }}>
                <Avatar src={user.avatar} sx={{ width: 48, height: 48 }} />
                <Box sx={{ flex: 1 }}>
                  <Typography variant="subtitle1" fontWeight={600} color="text.primary">
                    {user.name}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" noWrap>
                    {user.email}
                  </Typography>
                </Box>
                <Button variant="text" size="small">
                  •••
                </Button>
              </Stack>

              <Stack direction="row" spacing={1} sx={{ mb: 1 }}>
                <Chip label={user.role} size="small" color={user.role === "Super Admin" ? "error" : user.role === "Admin" ? "secondary" : user.role === "Manager" ? "primary" : "default"} />
                <Chip label={user.status} size="small" color={user.status === "Active" ? "success" : "warning"} />
              </Stack>

              <Typography variant="caption" color="text.secondary" display="block" sx={{ mb: 1 }}>
                {user.lastLogin}
              </Typography>

              <Stack direction="row" spacing={1} alignItems="center">
                <Shield size={16} color={user.mfa === "Enabled" ? "#16a34a" : "#9ca3af"} />
                <Typography variant="caption" color={user.mfa === "Enabled" ? "success.main" : "text.secondary"}>
                  {user.mfa === "Enabled" ? "MFA Enabled" : "MFA Disabled"}
                </Typography>
              </Stack>
            </Card>
          ))}
        </Stack>
      </Box>

      <Box sx={{ bgcolor: "common.white", borderTop: "1px solid", borderColor: "divider", px: 2, py: 2 }}>
        <Typography variant="caption" color="text.secondary" align="center" display="block" sx={{ mb: 2 }}>
          Showing 1 to 10 of 247 users
        </Typography>
        <Stack direction="row" spacing={1} justifyContent="center">
          <Button variant="outlined" size="small">Prev</Button>
          <Button variant="contained" size="small">1</Button>
          <Button variant="outlined" size="small">2</Button>
          <Button variant="outlined" size="small">3</Button>
          <Button variant="outlined" size="small">25</Button>
          <Button variant="outlined" size="small">Next</Button>
        </Stack>
      </Box>

      <Stack direction="column" spacing={2} sx={{ position: "fixed", bottom: 24, right: 24 }}>
        <Button variant="contained" color="inherit" sx={{ width: 56, height: 56, borderRadius: "50%" }}>
          <Download size={18} />
        </Button>
        <Button variant="contained" color="warning" sx={{ width: 56, height: 56, borderRadius: "50%" }}>
          <Plus size={20} />
        </Button>
      </Stack>
    </Box>
  );
}
