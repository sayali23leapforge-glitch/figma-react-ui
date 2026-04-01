import { Users, Shield, Crown, FileText } from "lucide-react";
import {
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Grid,
  Stack,
  Switch,
  Typography,
} from "@mui/material";

export function AdminRoleDetail() {
  const roleInfo = {
    name: "Admin",
    description: "Administrative access role",
    displayName: "Admin",
    roleKey: "admin",
    status: "Active",
    type: "System Role",
    created: "Jan 15, 2024",
    createdBy: { name: "Michael Chen", avatar: "https://i.pravatar.cc/150?img=1" },
    lastModified: "2 hours ago",
    modifiedBy: { name: "Sarah Johnson", avatar: "https://i.pravatar.cc/150?img=2" },
    roleId: "role_al*82jm4n",
    usersAssigned: 143,
    userGrowth: "+12% this month",
    permissions: 87,
    permissionsTotal: 156,
  };

  const permissions = [
    { category: "User Management", icon: Users, enabled: true },
    { category: "Security", icon: Shield, enabled: true },
    { category: "Role Management", icon: Crown, enabled: true },
    { category: "Audit Logs", icon: FileText, enabled: false },
  ];

  return (
    <Box sx={{ p: 3 }}>
      <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 3 }}>
        <Box>
          <Typography variant="h5" fontWeight={700}>
            Admin Role Detail
          </Typography>
          <Typography color="text.secondary">{roleInfo.description}</Typography>
        </Box>
        <Button variant="contained">Edit Role</Button>
      </Stack>

      <Grid container spacing={3}>
        <Grid item xs={12} lg={8}>
          <Card variant="outlined" sx={{ borderRadius: 3, mb: 3 }}>
            <CardContent>
              <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
                Role Overview
              </Typography>
              <Stack spacing={1}>
                <Typography variant="body2">Role Key: {roleInfo.roleKey}</Typography>
                <Typography variant="body2">Role ID: {roleInfo.roleId}</Typography>
                <Typography variant="body2">Type: {roleInfo.type}</Typography>
                <Chip label={roleInfo.status} color="success" size="small" sx={{ width: "fit-content" }} />
              </Stack>
            </CardContent>
          </Card>

          <Card variant="outlined" sx={{ borderRadius: 3 }}>
            <CardContent>
              <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
                Permissions
              </Typography>
              <Stack spacing={2}>
                {permissions.map((perm) => (
                  <Stack key={perm.category} direction="row" spacing={2} alignItems="center">
                    <perm.icon size={18} />
                    <Typography sx={{ flex: 1 }}>{perm.category}</Typography>
                    <Switch defaultChecked={perm.enabled} />
                  </Stack>
                ))}
              </Stack>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} lg={4}>
          <Stack spacing={3}>
            <Card variant="outlined" sx={{ borderRadius: 3 }}>
              <CardContent>
                <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
                  Users Assigned
                </Typography>
                <Typography variant="h4" fontWeight={700}>
                  {roleInfo.usersAssigned}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {roleInfo.userGrowth}
                </Typography>
              </CardContent>
            </Card>
            <Card variant="outlined" sx={{ borderRadius: 3 }}>
              <CardContent>
                <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
                  Created By
                </Typography>
                <Stack direction="row" spacing={2} alignItems="center">
                  <Avatar src={roleInfo.createdBy.avatar} />
                  <Box>
                    <Typography fontWeight={600}>{roleInfo.createdBy.name}</Typography>
                    <Typography variant="body2" color="text.secondary">
                      {roleInfo.created}
                    </Typography>
                  </Box>
                </Stack>
              </CardContent>
            </Card>
            <Card variant="outlined" sx={{ borderRadius: 3 }}>
              <CardContent>
                <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
                  Last Modified
                </Typography>
                <Stack direction="row" spacing={2} alignItems="center">
                  <Avatar src={roleInfo.modifiedBy.avatar} />
                  <Box>
                    <Typography fontWeight={600}>{roleInfo.modifiedBy.name}</Typography>
                    <Typography variant="body2" color="text.secondary">
                      {roleInfo.lastModified}
                    </Typography>
                  </Box>
                </Stack>
              </CardContent>
            </Card>
          </Stack>
        </Grid>
      </Grid>
    </Box>
  );
}
