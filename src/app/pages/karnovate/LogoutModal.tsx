import { Box, Button, Paper, Stack, Typography } from "@mui/material";
import LogoutIcon from "@mui/icons-material/Logout";

export function LogoutModal() {
  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#9ca3af", display: "flex", alignItems: "center", justifyContent: "center", p: 2 }}>
      <Paper variant="outlined" sx={{ p: 3, borderRadius: 3, width: "100%", maxWidth: 380 }}>
        <Stack alignItems="center" spacing={2}>
          <Box sx={{ width: 64, height: 64, bgcolor: "#fee2e2", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <LogoutIcon sx={{ color: "#dc2626", fontSize: 32 }} />
          </Box>
          <Typography variant="h6" fontWeight={700} color="text.primary">
            Confirm Logout
          </Typography>
          <Typography variant="body2" color="text.secondary" align="center">
            You will be signed out from this session
          </Typography>
          <Stack direction="row" spacing={2} sx={{ width: "100%" }}>
            <Button variant="outlined" color="inherit" fullWidth>
              Cancel
            </Button>
            <Button variant="contained" color="error" fullWidth>
              Logout
            </Button>
          </Stack>
        </Stack>
      </Paper>
    </Box>
  );
}
