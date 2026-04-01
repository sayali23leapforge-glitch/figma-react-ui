import {
  Box,
  Button,
  Paper,
  Skeleton,
  Stack,
  Typography,
} from "@mui/material";
import ShieldIcon from "@mui/icons-material/Shield";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";
import LockIcon from "@mui/icons-material/Lock";
import CheckIcon from "@mui/icons-material/Check";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";

export function LoadingPermissionsDesktop() {
  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#fff", display: "flex", flexDirection: "column" }}>
      <Stack direction="row" spacing={2} alignItems="center" sx={{ px: 3, py: 2, borderBottom: "1px solid", borderColor: "divider" }}>
        <Box sx={{ width: 40, height: 40, bgcolor: "#1f2937", borderRadius: 2, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <ShieldIcon sx={{ color: "#f97316" }} />
        </Box>
        <Typography variant="h6" fontWeight={700} color="text.primary">
          Karnovate
        </Typography>
      </Stack>

      <Box sx={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", p: 4 }}>
        <Box sx={{ position: "relative", mb: 6 }}>
          <Box sx={{ width: 128, height: 128, bgcolor: "#1f2937", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <ShieldIcon sx={{ color: "#f97316", fontSize: 64 }} />
          </Box>
          <Box sx={{ position: "absolute", bottom: -6, right: -6, width: 48, height: 48, bgcolor: "#22c55e", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", border: "4px solid #fff" }}>
            <CheckIcon sx={{ color: "#fff" }} />
          </Box>
        </Box>

        <Typography variant="h4" fontWeight={700} color="text.primary" sx={{ mb: 2 }}>
          Loading Your Access Permissions
        </Typography>
        <Typography color="text.secondary" sx={{ mb: 3 }}>
          Fetching access policies...
        </Typography>

        <Stack spacing={2} sx={{ width: "100%", maxWidth: 520, mb: 3 }}>
          {[1, 2, 3, 4].map((i) => (
            <Stack key={i} direction="row" spacing={2} alignItems="center">
              <Skeleton variant="circular" width={48} height={48} />
              <Box sx={{ flex: 1 }}>
                <Skeleton variant="text" width="75%" height={18} />
                <Skeleton variant="text" width="50%" height={14} />
              </Box>
            </Stack>
          ))}
        </Stack>

        <Stack direction="row" spacing={1} alignItems="center" sx={{ color: "text.secondary", mb: 4 }}>
          <LockIcon fontSize="small" />
          <Typography variant="body2">Establishing secure session...</Typography>
        </Stack>

        <Paper variant="outlined" sx={{ width: "100%", maxWidth: 520, p: 3, borderRadius: 3, bgcolor: "#fefce8", borderColor: "#fde68a" }}>
          <Stack direction="row" spacing={2} alignItems="flex-start">
            <WarningAmberIcon sx={{ color: "#ca8a04" }} />
            <Box>
              <Typography fontWeight={700} sx={{ color: "#78350f", mb: 1 }}>
                Taking longer than expected
              </Typography>
              <Typography variant="body2" sx={{ color: "#854d0e", mb: 2 }}>
                We're still loading your permissions. This may take a moment.
              </Typography>
              <Button variant="text" color="warning" endIcon={<ChevronRightIcon />}>
                Contact Support
              </Button>
            </Box>
          </Stack>
        </Paper>
      </Box>
    </Box>
  );
}
