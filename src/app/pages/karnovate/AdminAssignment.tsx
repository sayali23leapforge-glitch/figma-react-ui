import {
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Checkbox,
  Chip,
  Grid,
  Stack,
  Typography,
} from "@mui/material";

export function AdminAssignment() {
  const users = [
    { name: "Sarah Johnson", email: "sarah.johnson@acme.com", dept: "Engineering • Senior Developer", avatar: "https://i.pravatar.cc/150?img=5", status: "Active", checked: false },
    { name: "David Wilson", email: "david.wilson@acme.com", dept: "Marketing • Team Lead", avatar: "https://i.pravatar.cc/150?img=7", status: "Active", checked: true },
    { name: "Emma Davis", email: "emma.davis@acme.com", dept: "Sales • Account Manager", avatar: "https://i.pravatar.cc/150?img=9", status: "Active", checked: true },
    { name: "James Miller", email: "james.miller@acme.com", dept: "Engineering • Backend Developer", avatar: "https://i.pravatar.cc/150?img=11", status: "Pending", checked: false },
  ];

  const roles = [
    { icon: "👑", name: "Tenant Admin", desc: "Full access to tenant settings and user management" },
    { icon: "👥", name: "Department Admin", desc: "Manage users within specific departments" },
    { icon: "🔒", name: "Security Admin", desc: "Security policies and compliance management" },
    { icon: "🛟", name: "Support Admin", desc: "User support and issue resolution access" },
  ];

  return (
    <Box sx={{ p: 3 }}>
      <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 3 }}>
        <Box>
          <Typography variant="h5" fontWeight={700}>
            Admin Assignment
          </Typography>
          <Typography color="text.secondary">Assign admin roles to tenant users</Typography>
        </Box>
        <Button variant="contained" color="warning">
          Assign Roles
        </Button>
      </Stack>

      <Card variant="outlined" sx={{ borderRadius: 3, mb: 3 }}>
        <CardContent>
          <Stack direction="row" spacing={2} alignItems="center">
            <Box
              sx={{
                width: 64,
                height: 64,
                borderRadius: 2,
                bgcolor: "secondary.main",
                color: "#fff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: 700,
              }}
            >
              AC
            </Box>
            <Box sx={{ flex: 1 }}>
              <Typography variant="h6" fontWeight={700}>
                Acme Corporation
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Tenant ID: TKT-001 · Domain: acme.example.com
              </Typography>
              <Stack direction="row" spacing={1} sx={{ mt: 1 }}>
                <Chip label="Enterprise Plan" color="secondary" size="small" />
                <Chip label="Active" color="success" size="small" />
                <Typography variant="caption" color="text.secondary" sx={{ alignSelf: "center" }}>
                  47 Users · 8 Admins
                </Typography>
              </Stack>
            </Box>
          </Stack>
        </CardContent>
      </Card>

      <Grid container spacing={2} sx={{ mb: 3 }}>
        {roles.map((role) => (
          <Grid item xs={12} md={6} lg={3} key={role.name}>
            <Card variant="outlined" sx={{ borderRadius: 3 }}>
              <CardContent>
                <Box sx={{ fontSize: 22 }}>{role.icon}</Box>
                <Typography fontWeight={700} sx={{ mt: 1 }}>
                  {role.name}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {role.desc}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Card variant="outlined" sx={{ borderRadius: 3 }}>
        <CardContent>
          <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
            Users
          </Typography>
          <Stack spacing={2}>
            {users.map((user) => (
              <Card key={user.email} variant="outlined" sx={{ borderRadius: 3 }}>
                <CardContent>
                  <Stack direction="row" spacing={2} alignItems="center">
                    <Checkbox defaultChecked={user.checked} />
                    <Avatar src={user.avatar} />
                    <Box sx={{ flex: 1 }}>
                      <Typography fontWeight={700}>{user.name}</Typography>
                      <Typography variant="body2" color="text.secondary">
                        {user.email} · {user.dept}
                      </Typography>
                    </Box>
                    <Chip label={user.status} color={user.status === "Active" ? "success" : "warning"} size="small" />
                  </Stack>
                </CardContent>
              </Card>
            ))}
          </Stack>
        </CardContent>
      </Card>
    </Box>
  );
}
