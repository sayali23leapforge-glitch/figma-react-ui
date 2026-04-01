import { CheckCircle, Download, ExternalLink } from "lucide-react";
import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Grid,
  Stack,
  Typography,
} from "@mui/material";

export function CandidateApplication() {
  const skills = {
    frontend: ["React", "TypeScript", "JavaScript (ES6+)", "Next.js", "Redux", "HTML/CSS3"],
    tools: ["Git", "Webpack", "Jest", "Cypress", "Tailwind CSS", "Figma"],
    other: ["Agile/Scrum", "Team Leadership", "Code Review", "Performance Optimization", "Accessibility (WCAG)"],
  };

  return (
    <Box sx={{ p: 3 }}>
      <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 3 }}>
        <Box>
          <Typography variant="h5" fontWeight={700}>
            Candidate Application
          </Typography>
          <Stack direction="row" spacing={1} color="text.secondary" sx={{ mt: 0.5 }}>
            <Typography variant="body2" color="primary.main">
              Home
            </Typography>
            <Typography variant="body2">/</Typography>
            <Typography variant="body2" color="primary.main">
              Recruitment
            </Typography>
            <Typography variant="body2">/</Typography>
            <Typography variant="body2" color="primary.main">
              Senior Frontend Developer
            </Typography>
            <Typography variant="body2">/</Typography>
            <Typography variant="body2" color="text.primary">
              Application
            </Typography>
          </Stack>
        </Box>
        <Button variant="contained">+ New Application</Button>
      </Stack>

      <Card variant="outlined" sx={{ borderRadius: 3, mb: 3, bgcolor: "#f0fdf4" }}>
        <CardContent>
          <Stack direction="row" spacing={2} alignItems="center">
            <CheckCircle size={20} color="#16a34a" />
            <Box>
              <Typography fontWeight={700}>Application Received</Typography>
              <Typography variant="body2" color="text.secondary">
                New candidate application has been submitted for the Senior Frontend Developer position.
              </Typography>
            </Box>
          </Stack>
        </CardContent>
      </Card>

      <Grid container spacing={3}>
        <Grid item xs={12} lg={8}>
          <Card variant="outlined" sx={{ borderRadius: 3, mb: 3 }}>
            <CardContent>
              <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
                Skills
              </Typography>
              <Stack spacing={2}>
                {Object.entries(skills).map(([category, list]) => (
                  <Box key={category}>
                    <Typography variant="subtitle2" color="text.secondary" sx={{ mb: 1 }}>
                      {category.toUpperCase()}
                    </Typography>
                    <Stack direction="row" spacing={1} flexWrap="wrap">
                      {list.map((skill) => (
                        <Chip key={skill} label={skill} />
                      ))}
                    </Stack>
                  </Box>
                ))}
              </Stack>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} lg={4}>
          <Card variant="outlined" sx={{ borderRadius: 3 }}>
            <CardContent>
              <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
                Actions
              </Typography>
              <Stack spacing={1}>
                <Button variant="outlined" startIcon={<ExternalLink size={16} />}>
                  View Resume
                </Button>
                <Button variant="outlined" startIcon={<Download size={16} />}>
                  Download
                </Button>
              </Stack>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}
