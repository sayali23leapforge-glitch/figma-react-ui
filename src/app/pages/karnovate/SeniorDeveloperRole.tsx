import { Shield, MoreHorizontal } from "lucide-react";
import { Box, Button, Card, CardContent, Stack, TextField, Typography } from "@mui/material";

export function SeniorDeveloperRole() {
  return (
    <Box sx={{ p: 3, bgcolor: "#F8FAFC", minHeight: "100vh" }}>
      <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }} justifyContent="space-between" sx={{ mb: 3 }}>
        <Box>
          <Typography variant="h5" fontWeight={700} color="#111827">Role Management</Typography>
          <Typography variant="body2" color="#6B7280" sx={{ mt: 0.5 }}>Home / IAM / Roles / Edit Role</Typography>
        </Box>
        <Button variant="contained" sx={{ bgcolor: "#F97316", "&:hover": { bgcolor: "#EA580C" } }}>New Role</Button>
      </Stack>

      <Stack direction={{ xs: "column", lg: "row" }} spacing={3}>
        <Card sx={{ flex: 2, borderRadius: 3, border: "1px solid #E5E7EB" }}>
          <CardContent>
            <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 3 }}>
              <Box sx={{ width: 56, height: 56, bgcolor: "#2563EB", borderRadius: 3, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Shield size={24} color="#FFFFFF" />
              </Box>
              <Box>
                <Typography variant="h6" fontWeight={700} color="#111827">Senior Developer Role</Typography>
                <Typography variant="body2" color="#6B7280">Modify permissions and access controls</Typography>
              </Box>
              <Stack direction="row" spacing={1} alignItems="center" sx={{ ml: "auto" }}>
                <Box sx={{ px: 1.5, py: 0.5, bgcolor: "#DCFCE7", color: "#166534", borderRadius: 999, fontSize: 12, fontWeight: 700 }}>
                  Active
                </Box>
                <Button variant="text" sx={{ minWidth: 32, px: 1 }}><MoreHorizontal size={16} /></Button>
              </Stack>
            </Stack>

            <Stack spacing={2}>
              <TextField label="Role Name" defaultValue="Senior Developer" fullWidth />
              <TextField
                label="Description"
                defaultValue="Senior development role with elevated permissions for code review, deployment, and team leadership responsibilities."
                multiline
                rows={3}
                fullWidth
              />
            </Stack>
          </CardContent>
        </Card>

        <Card sx={{ flex: 1, borderRadius: 3, border: "1px solid #E5E7EB" }}>
          <CardContent>
            <Typography fontWeight={700} color="#111827" sx={{ mb: 2 }}>Role Statistics</Typography>
            <Stack spacing={2}>
              <Box>
                <Typography variant="caption" color="#6B7280">Assigned Users</Typography>
                <Typography variant="h4" fontWeight={700} color="#111827">24</Typography>
              </Box>
              <Box>
                <Typography variant="caption" color="#6B7280">Permissions</Typography>
                <Typography variant="h4" fontWeight={700} color="#111827">18</Typography>
              </Box>
              <Box>
                <Typography variant="caption" color="#6B7280">Last Modified</Typography>
                <Typography fontWeight={600} color="#111827">2 days ago</Typography>
              </Box>
            </Stack>
            <Button variant="contained" sx={{ mt: 3, bgcolor: "#2563EB", "&:hover": { bgcolor: "#1D4ED8" } }} fullWidth>
              Modify Permissions
            </Button>
          </CardContent>
        </Card>
      </Stack>
    </Box>
  );
}
