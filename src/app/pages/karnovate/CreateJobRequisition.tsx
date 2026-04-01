import { Save, X, Calendar } from "lucide-react";
import {
  Box,
  Button,
  Card,
  CardContent,
  FormControl,
  Grid,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  TextField,
  Typography,
} from "@mui/material";

export function CreateJobRequisition() {
  return (
    <Box sx={{ p: 3 }}>
      <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 3 }}>
        <Box>
          <Typography variant="h4" fontWeight={700}>
            Create Job Requisition
          </Typography>
          <Stack direction="row" spacing={1} color="text.secondary" sx={{ mt: 1 }}>
            <Typography variant="body2">Home</Typography>
            <Typography variant="body2">/</Typography>
            <Typography variant="body2">Recruitment</Typography>
            <Typography variant="body2">/</Typography>
            <Typography variant="body2" color="text.primary">
              New Requisition
            </Typography>
          </Stack>
        </Box>
        <Button variant="outlined" startIcon={<X size={16} />}>
          Save Draft
        </Button>
      </Stack>

      <Card variant="outlined" sx={{ borderRadius: 3, maxWidth: 960, mx: "auto" }}>
        <CardContent>
          <Stack spacing={4}>
            <Box>
              <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
                Basic Information
              </Typography>
              <Grid container spacing={2}>
                <Grid item xs={12} md={6}>
                  <TextField label="Job Title *" placeholder="e.g., Senior Frontend Engineer" fullWidth />
                </Grid>
                <Grid item xs={12} md={6}>
                  <FormControl fullWidth>
                    <InputLabel>Department *</InputLabel>
                    <Select label="Department *" value="">
                      <MenuItem value="Engineering">Engineering</MenuItem>
                      <MenuItem value="Product">Product</MenuItem>
                      <MenuItem value="Design">Design</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item xs={12} md={6}>
                  <FormControl fullWidth>
                    <InputLabel>Employment Type *</InputLabel>
                    <Select label="Employment Type *" value="Full-time">
                      <MenuItem value="Full-time">Full-time</MenuItem>
                      <MenuItem value="Part-time">Part-time</MenuItem>
                      <MenuItem value="Contract">Contract</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item xs={12} md={6}>
                  <TextField label="Location *" placeholder="Remote" fullWidth />
                </Grid>
                <Grid item xs={12} md={6}>
                  <FormControl fullWidth>
                    <InputLabel>Experience Level *</InputLabel>
                    <Select label="Experience Level *" value="Senior Level 6-8 years">
                      <MenuItem value="Entry Level 0-2 years">Entry Level 0-2 years</MenuItem>
                      <MenuItem value="Mid Level 3-5 years">Mid Level 3-5 years</MenuItem>
                      <MenuItem value="Senior Level 6-8 years">Senior Level 6-8 years</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item xs={12} md={6}>
                  <FormControl fullWidth>
                    <InputLabel>Reporting Manager *</InputLabel>
                    <Select label="Reporting Manager *" value="">
                      <MenuItem value="John Smith">John Smith - Engineering Director</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
              </Grid>
            </Box>

            <Box>
              <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
                Job Description
              </Typography>
              <TextField
                fullWidth
                multiline
                rows={5}
                placeholder="Provide a concise description of the role, responsibilities, and requirements."
              />
            </Box>

            <Box>
              <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
                Compensation
              </Typography>
              <Grid container spacing={2}>
                <Grid item xs={12} md={6}>
                  <TextField label="Min Salary" type="number" fullWidth />
                </Grid>
                <Grid item xs={12} md={6}>
                  <TextField label="Max Salary" type="number" fullWidth />
                </Grid>
              </Grid>
            </Box>

            <Box>
              <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
                Timeline
              </Typography>
              <Grid container spacing={2}>
                <Grid item xs={12} md={6}>
                  <TextField
                    label="Expected Start Date"
                    placeholder="Jan 31, 2024"
                    fullWidth
                    InputProps={{ endAdornment: <Calendar size={16} /> }}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <TextField label="Number of Openings" type="number" fullWidth />
                </Grid>
              </Grid>
            </Box>

            <Stack direction="row" spacing={2} justifyContent="flex-end">
              <Button variant="outlined">Cancel</Button>
              <Button variant="contained" color="warning" startIcon={<Save size={16} />}>
                Submit Requisition
              </Button>
            </Stack>
          </Stack>
        </CardContent>
      </Card>
    </Box>
  );
}
