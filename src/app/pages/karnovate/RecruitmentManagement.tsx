import { Users } from "lucide-react";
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

export function RecruitmentManagement() {
  const pipelineData = [
    { stage: "Applications", icon: "📋", count: 142 },
    { stage: "Screening", icon: "✓", count: 89 },
    { stage: "Interview", icon: "💬", count: 34 },
    { stage: "Offer", icon: "📄", count: 18 },
  ];

  const recruiters = [
    { name: "Sarah Johnson", hires: 23, avatar: "https://i.pravatar.cc/150?img=5" },
    { name: "Mike Davis", hires: 19, avatar: "https://i.pravatar.cc/150?img=7" },
    { name: "Lisa Wang", hires: 17, avatar: "https://i.pravatar.cc/150?img=9" },
  ];

  const candidates = [
    { name: "Emily Carter", role: "UI/UX Designer", position: "Senior Designer", dept: "Design", applied: "2 days ago", status: "Interview", recruiter: "Sarah Johnson", avatar: "https://i.pravatar.cc/150?img=5" },
    { name: "James Wilson", role: "Full Stack Developer", position: "React Developer", dept: "Engineering", applied: "1 day ago", status: "Screening", recruiter: "Mike Davis", avatar: "https://i.pravatar.cc/150?img=7" },
    { name: "Maria Garcia", role: "Marketing Specialist", position: "Content Manager", dept: "Marketing", applied: "3 days ago", status: "Applied", recruiter: "Lisa Wang", avatar: "https://i.pravatar.cc/150?img=9" },
  ];

  return (
    <Box sx={{ p: 3 }}>
      <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 3 }}>
        <Box>
          <Typography variant="h5" fontWeight={700}>
            Recruitment Management
          </Typography>
          <Stack direction="row" spacing={1} color="text.secondary" sx={{ mt: 0.5 }}>
            <Typography variant="body2" color="primary.main">
              Home
            </Typography>
            <Typography variant="body2">/</Typography>
            <Typography variant="body2" color="primary.main">
              HRM
            </Typography>
            <Typography variant="body2">/</Typography>
            <Typography variant="body2" color="text.primary">
              Recruitment
            </Typography>
          </Stack>
        </Box>
        <Button variant="contained" color="warning">
          + New Job Post
        </Button>
      </Stack>

      <Grid container spacing={2} sx={{ mb: 3 }}>
        {pipelineData.map((stage) => (
          <Grid item xs={12} md={6} lg={3} key={stage.stage}>
            <Card variant="outlined" sx={{ borderRadius: 3 }}>
              <CardContent>
                <Stack direction="row" spacing={2} alignItems="center">
                  <Box sx={{ fontSize: 20 }}>{stage.icon}</Box>
                  <Box>
                    <Typography variant="h5" fontWeight={700}>
                      {stage.count}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {stage.stage}
                    </Typography>
                  </Box>
                </Stack>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Grid container spacing={3}>
        <Grid item xs={12} lg={8}>
          <Card variant="outlined" sx={{ borderRadius: 3 }}>
            <CardContent>
              <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
                Candidates
              </Typography>
              <Stack spacing={2}>
                {candidates.map((candidate) => (
                  <Card key={candidate.name} variant="outlined" sx={{ borderRadius: 3 }}>
                    <CardContent>
                      <Stack direction="row" spacing={2} alignItems="center">
                        <Avatar src={candidate.avatar} />
                        <Box sx={{ flex: 1 }}>
                          <Typography fontWeight={700}>{candidate.name}</Typography>
                          <Typography variant="body2" color="text.secondary">
                            {candidate.role} · {candidate.position}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            {candidate.dept} · Applied {candidate.applied} · Recruiter: {candidate.recruiter}
                          </Typography>
                        </Box>
                        <Chip
                          label={candidate.status}
                          color={candidate.status === "Interview" ? "success" : candidate.status === "Screening" ? "warning" : "info"}
                        />
                        <Button variant="outlined">Review</Button>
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
                Top Recruiters
              </Typography>
              <Stack spacing={2}>
                {recruiters.map((recruiter) => (
                  <Stack key={recruiter.name} direction="row" spacing={2} alignItems="center">
                    <Avatar src={recruiter.avatar} />
                    <Box>
                      <Typography fontWeight={600}>{recruiter.name}</Typography>
                      <Typography variant="body2" color="text.secondary">
                        {recruiter.hires} hires
                      </Typography>
                    </Box>
                  </Stack>
                ))}
              </Stack>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}
