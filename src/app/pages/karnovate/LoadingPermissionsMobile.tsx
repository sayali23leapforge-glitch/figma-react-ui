import {
  Box,
  Button,
  Paper,
  Skeleton,
  Stack,
  Typography,
  CircularProgress,
} from "@mui/material";
import ShieldIcon from "@mui/icons-material/Shield";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";
import LockIcon from "@mui/icons-material/Lock";
import CheckIcon from "@mui/icons-material/Check";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";

export function LoadingPermissionsMobile() {
  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#fff", display: "flex", flexDirection: "column" }}>
      <Stack direction="row" spacing={2} alignItems="center" sx={{ px: 2, py: 2, bgcolor: "#fb923c" }}>
        <Box sx={{ width: 32, height: 32, bgcolor: "#1f2937", borderRadius: 2, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <ShieldIcon sx={{ color: "#f97316", fontSize: 18 }} />
        </Box>
        <Typography fontWeight={700} color="#1f2937">
          Karnovate
        </Typography>
      </Stack>

      <Box sx={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", p: 3 }}>
        <Box sx={{ position: "relative", mb: 4 }}>
          <Box sx={{ width: 96, height: 96, bgcolor: "#1f2937", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <ShieldIcon sx={{ color: "#f97316", fontSize: 48 }} />
          </Box>
          <Box sx={{ position: "absolute", bottom: -4, right: -4, width: 32, height: 32, bgcolor: "#22c55e", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", border: "4px solid #fff" }}>
            <CheckIcon sx={{ color: "#fff", fontSize: 16 }} />
          </Box>
        </Box>

        <Typography variant="h5" fontWeight={700} color="text.primary" sx={{ mb: 1 }}>
          Loading Your Access
        </Typography>
        <Typography variant="h5" fontWeight={700} color="text.primary" sx={{ mb: 3 }}>
          Permissions
        </Typography>

        <CircularProgress size={28} sx={{ color: "#f97316", mb: 2 }} />
        <Typography color="text.secondary" sx={{ mb: 3 }}>
          Establishing secure connection...
        </Typography>

        <Stack spacing={2} sx={{ width: "100%", maxWidth: 360, mb: 3 }}>
          {[1, 2, 3, 4].map((i) => (
            <Stack key={i} direction="row" spacing={2} alignItems="center">
              <Skeleton variant="circular" width={40} height={40} />
              <Box sx={{ flex: 1 }}>
                <Skeleton variant="text" width="75%" height={14} />
                <Skeleton variant="text" width="50%" height={10} />
              </Box>
            </Stack>
          ))}
        </Stack>

        <Stack direction="row" spacing={1} alignItems="center" sx={{ color: "text.secondary", mb: 3 }}>
          <LockIcon fontSize="small" />
          <Typography variant="body2">Establishing secure session...</Typography>
        </Stack>

        <Paper variant="outlined" sx={{ width: "100%", maxWidth: 360, p: 2, borderRadius: 2, bgcolor: "#fefce8", borderColor: "#fde68a" }}>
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
