import { Box, Grid, Paper, Stack, Typography } from "@mui/material";
import { CheckCircle2, XCircle, Clock } from "lucide-react";

export function CandidateScreeningPage() {
  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h5" fontWeight={700} sx={{ mb: 1 }}>
        Candidate Screening
      </Typography>
      <Typography variant="body2" color="text.secondary">
        Screening progress: 12 of 18 candidates screened
      </Typography>

      <Grid container spacing={3} sx={{ mt: 1 }}>
        {[
          {
            title: "Passed Screening",
            value: "8",
            subtitle: "Ready for next stage",
            icon: CheckCircle2,
            color: "success.light",
            text: "success.dark",
          },
          {
            title: "Not Qualified",
            value: "4",
            subtitle: "Did not meet requirements",
            icon: XCircle,
            color: "error.light",
            text: "error.dark",
          },
          {
            title: "Pending Review",
            value: "6",
            subtitle: "Awaiting evaluation",
            icon: Clock,
            color: "warning.light",
            text: "warning.dark",
          },
        ].map((card) => {
          const Icon = card.icon;
          return (
            <Grid item xs={12} md={4} key={card.title}>
              <Paper variant="outlined" sx={{ p: 3, borderRadius: 3, bgcolor: card.color }}>
                <Stack spacing={1}>
                  <Stack direction="row" spacing={1} alignItems="center">
                    <Icon size={18} />
                    <Typography fontWeight={700} color={card.text}>
                      {card.title}
                    </Typography>
                  </Stack>
                  <Typography variant="h3" fontWeight={700}>
                    {card.value}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {card.subtitle}
                  </Typography>
                </Stack>
              </Paper>
            </Grid>
          );
        })}
      </Grid>
    </Box>
  );
}
