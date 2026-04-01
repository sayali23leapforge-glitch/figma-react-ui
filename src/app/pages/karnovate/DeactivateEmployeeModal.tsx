import { useState } from "react";
import { Link } from "react-router";
import {
  Box,
  Button,
  Checkbox,
  Dialog,
  DialogContent,
  DialogTitle,
  FormControlLabel,
  MenuItem,
  Paper,
  Stack,
  TextField,
  Typography,
  Avatar,
} from "@mui/material";
import { AlertTriangle, User } from "lucide-react";

export function DeactivateEmployeeModal() {
  const [showModal, setShowModal] = useState(true);
  const [confirmed, setConfirmed] = useState(false);

  return (
    <Box sx={{ p: 4 }}>
      <Stack spacing={1} sx={{ mb: 3 }}>
        <Typography variant="h5" fontWeight={700}>
          Employee Profile
        </Typography>
        <Stack direction="row" spacing={1} alignItems="center">
          <Typography component={Link} to="/karnovate" style={{ textDecoration: "none", color: "#1976d2" }}>
            Home
          </Typography>
          <Typography color="text.secondary">/</Typography>
          <Typography component={Link} to="/karnovate/employees" style={{ textDecoration: "none", color: "#1976d2" }}>
            Employee Directory
          </Typography>
          <Typography color="text.secondary">/</Typography>
          <Typography color="text.primary">John Smith</Typography>
        </Stack>
      </Stack>

      <Box sx={{ opacity: showModal ? 0.5 : 1, pointerEvents: showModal ? "none" : "auto" }}>
        <Paper variant="outlined" sx={{ p: 3, borderRadius: 3 }}>
          <Stack direction="row" spacing={2} alignItems="center">
            <Avatar src="https://i.pravatar.cc/150?img=12" sx={{ width: 80, height: 80 }} />
            <Box>
              <Typography variant="h6" fontWeight={700}>
                John Smith
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Senior Software Engineer
              </Typography>
              <Typography variant="caption" color="text.secondary">
                ID: EMP-2024-001
              </Typography>
            </Box>
          </Stack>
        </Paper>
      </Box>

      <Dialog open={showModal} onClose={() => setShowModal(false)} maxWidth="sm" fullWidth>
        <DialogTitle>
          <Stack spacing={1} alignItems="center">
            <Box sx={{ width: 64, height: 64, bgcolor: "error.light", borderRadius: "50%", display: "grid", placeItems: "center" }}>
              <AlertTriangle size={22} />
            </Box>
            <Typography variant="h6" fontWeight={700}>
              Deactivate Employee
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Are you sure you want to deactivate this employee account?
            </Typography>
          </Stack>
        </DialogTitle>
        <DialogContent>
          <Stack spacing={3}>
            <Paper variant="outlined" sx={{ p: 2, borderRadius: 2, bgcolor: "grey.50" }}>
              <Stack direction="row" spacing={2} alignItems="center">
                <Avatar src="https://i.pravatar.cc/150?img=12" sx={{ width: 48, height: 48 }} />
                <Box>
                  <Typography fontWeight={700}>John Smith</Typography>
                  <Typography variant="body2" color="text.secondary">
                    Senior Software Engineer
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    ID: EMP-2024-001
                  </Typography>
                </Box>
              </Stack>
            </Paper>

            <Paper variant="outlined" sx={{ p: 2, borderRadius: 2, bgcolor: "warning.light" }}>
              <Typography fontWeight={700} sx={{ mb: 1 }}>
                This action will:
              </Typography>
              <Stack spacing={0.5}>
                {[
                  "Revoke system access immediately",
                  "Disable email and communication tools",
                  "Archive employee records",
                  "Notify relevant departments",
                ].map((item) => (
                  <Typography key={item} variant="body2">
                    • {item}
                  </Typography>
                ))}
              </Stack>
            </Paper>

            <Stack spacing={2}>
              <TextField select label="Reason for Deactivation" required fullWidth defaultValue="">
                <MenuItem value="">Select a reason...</MenuItem>
                {["Employment Terminated", "Resignation", "Retirement", "Contract Ended", "Other"].map((reason) => (
                  <MenuItem key={reason} value={reason}>
                    {reason}
                  </MenuItem>
                ))}
              </TextField>
              <TextField label="Effective Date" type="date" defaultValue="2024-03-23" InputLabelProps={{ shrink: true }} fullWidth />
              <TextField label="Additional Notes" multiline rows={3} placeholder="Add any additional information..." fullWidth />
            </Stack>

            <FormControlLabel
              control={<Checkbox checked={confirmed} onChange={(e) => setConfirmed(e.target.checked)} />}
              label="I understand that this action will immediately deactivate the employee's access and cannot be easily reversed."
            />

            <Stack direction="row" spacing={2}>
              <Button variant="outlined" fullWidth onClick={() => setShowModal(false)}>
                Cancel
              </Button>
              <Button
                variant="contained"
                color="error"
                fullWidth
                component={Link}
                to="/karnovate/user-deactivated-successfully"
                disabled={!confirmed}
                startIcon={<User size={16} />}
              >
                Confirm Deactivation
              </Button>
            </Stack>
          </Stack>
        </DialogContent>
      </Dialog>
    </Box>
  );
}
