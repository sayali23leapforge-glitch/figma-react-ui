import { useState } from "react";
import {
  Box,
  Button,
  Dialog,
  DialogContent,
  DialogTitle,
  Stack,
  Typography,
} from "@mui/material";
import LogoutIcon from "@mui/icons-material/Logout";
import ShieldIcon from "@mui/icons-material/Shield";

export function LogoutModalDemo() {
  const [showModal, setShowModal] = useState(false);

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#f1f5f9", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", p: 4 }}>
      <Box sx={{ textAlign: "center", mb: 4 }}>
        <Box sx={{ width: 64, height: 64, bgcolor: "#f97316", borderRadius: 3, display: "flex", alignItems: "center", justifyContent: "center", mx: "auto", mb: 2 }}>
          <ShieldIcon sx={{ color: "#fff", fontSize: 36 }} />
        </Box>
        <Typography variant="h4" fontWeight={700} color="text.primary" sx={{ mb: 1 }}>
          Karnovate
        </Typography>
        <Typography color="text.secondary">Enterprise Logout Confirmation Modal</Typography>
      </Box>

      <Button variant="contained" color="inherit" onClick={() => setShowModal(true)} startIcon={<LogoutIcon />}>
        Open Logout Modal
      </Button>

      <Box sx={{ mt: 3, textAlign: "center" }}>
        <Typography variant="body2" color="text.secondary">
          Press Esc to cancel • Tab to navigate
        </Typography>
        <Typography variant="caption" color="text.secondary">
          This component demonstrates the logout confirmation flow
        </Typography>
      </Box>

      <Dialog open={showModal} onClose={() => setShowModal(false)} maxWidth="xs" fullWidth>
        <DialogTitle sx={{ textAlign: "center" }}>Confirm Logout</DialogTitle>
        <DialogContent>
          <Stack spacing={2} alignItems="center">
            <Box sx={{ width: 64, height: 64, bgcolor: "#fee2e2", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <LogoutIcon sx={{ color: "#dc2626", fontSize: 32 }} />
            </Box>
            <Typography variant="body2" color="text.secondary" align="center">
              You will be signed out from this session
            </Typography>
            <Stack direction="row" spacing={2} sx={{ width: "100%" }}>
              <Button variant="outlined" color="inherit" fullWidth onClick={() => setShowModal(false)}>
                Cancel
              </Button>
              <Button variant="contained" color="error" fullWidth>
                Logout
              </Button>
            </Stack>
          </Stack>
        </DialogContent>
      </Dialog>
    </Box>
  );
}
