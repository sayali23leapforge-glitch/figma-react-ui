import { Play, History, CheckCircle, Clock, FileText } from "lucide-react";
import {
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Grid,
  Stack,
  Typography,
} from "@mui/material";

export function GenerateDraftPayroll() {
  const draftPreview = [
    {
      name: "Sarah Johnson",
      role: "Software Engineer",
      amount: "$6,500",
      avatar: "https://i.pravatar.cc/150?img=5",
    },
    {
      name: "James Anderson",
      role: "Product Manager",
      amount: "$9,200",
      avatar: "https://i.pravatar.cc/150?img=7",
    },
    {
      name: "David Martinez",
      role: "Marketing Lead",
      amount: "$7,800",
      avatar: "https://i.pravatar.cc/150?img=9",
    },
    {
      name: "Emily Wilson",
      role: "UX Designer",
      amount: "$6,900",
      avatar: "https://i.pravatar.cc/150?img=10",
    },
    {
      name: "Robert Chen",
      role: "Sales Manager",
      amount: "$8,100",
      avatar: "https://i.pravatar.cc/150?img=12",
    },
  ];

  const recentDrafts = [
    {
      id: "DRF-2024-12-001",
      period: "Dec 2024",
      generated: "Dec 28, 2024",
      status: "Approved",
      amount: "$915,450",
      statusColor: "success",
    },
    {
      id: "DRF-2024-11-001",
      period: "Nov 2024",
      generated: "Nov 27, 2024",
      status: "Processed",
      amount: "$904,200",
      statusColor: "info",
    },
    {
      id: "DRF-2024-10-001",
      period: "Oct 2024",
      generated: "Oct 28, 2024",
      status: "Processed",
      amount: "$902,850",
      statusColor: "info",
    },
  ];

  return (
    <Box sx={{ p: 3 }}>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h4" fontWeight={700}>
          Generate Draft Payroll
        </Typography>
        <Stack direction="row" spacing={1} color="text.secondary" sx={{ mt: 1 }}>
          <Typography variant="body2">Home</Typography>
          <Typography variant="body2">/</Typography>
          <Typography variant="body2">Payroll</Typography>
          <Typography variant="body2">/</Typography>
          <Typography variant="body2" color="text.primary">
            Generate Draft
          </Typography>
        </Stack>
      </Box>

      <Card variant="outlined" sx={{ borderRadius: 3, mb: 3, bgcolor: "#eff6ff" }}>
        <CardContent>
          <Stack direction="row" spacing={2} alignItems="center">
            <Box
              sx={{
                width: 48,
                height: 48,
                borderRadius: 2,
                bgcolor: "primary.main",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Play size={20} color="#fff" />
            </Box>
            <Box sx={{ flex: 1 }}>
              <Typography fontWeight={700}>Generate Draft Payroll</Typography>
              <Typography variant="body2" color="text.secondary">
                Review payroll preview before processing.
              </Typography>
            </Box>
            <Button variant="contained" color="primary">
              Generate Draft
            </Button>
          </Stack>
        </CardContent>
      </Card>

      <Grid container spacing={3}>
        <Grid item xs={12} lg={8}>
          <Card variant="outlined" sx={{ borderRadius: 3 }}>
            <CardContent>
              <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
                Draft Preview
              </Typography>
              <Stack spacing={2}>
                {draftPreview.map((item) => (
                  <Card key={item.name} variant="outlined" sx={{ borderRadius: 3 }}>
                    <CardContent>
                      <Stack direction="row" spacing={2} alignItems="center">
                        <Avatar src={item.avatar} />
                        <Box sx={{ flex: 1 }}>
                          <Typography fontWeight={700}>{item.name}</Typography>
                          <Typography variant="body2" color="text.secondary">
                            {item.role}
                          </Typography>
                        </Box>
                        <Typography fontWeight={700}>{item.amount}</Typography>
                      </Stack>
                    </CardContent>
                  </Card>
                ))}
              </Stack>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} lg={4}>
          <Card variant="outlined" sx={{ borderRadius: 3 }}>
            <CardContent>
              <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
                Recent Drafts
              </Typography>
              <Stack spacing={2}>
                {recentDrafts.map((draft) => (
                  <Card key={draft.id} variant="outlined" sx={{ borderRadius: 3 }}>
                    <CardContent>
                      <Stack spacing={1}>
                        <Typography fontWeight={700}>{draft.id}</Typography>
                        <Typography variant="body2" color="text.secondary">
                          {draft.period} · {draft.generated}
                        </Typography>
                        <Stack direction="row" spacing={1} alignItems="center">
                          <Chip label={draft.status} color={draft.statusColor as any} size="small" />
                          <Typography fontWeight={700}>{draft.amount}</Typography>
                        </Stack>
                      </Stack>
                    </CardContent>
                  </Card>
                ))}
              </Stack>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}
