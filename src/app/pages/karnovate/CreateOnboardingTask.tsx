import { Plus, X, Upload, Mail, Monitor, Users } from "lucide-react";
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

export function CreateOnboardingTask() {
  return (
    <Box sx={{ p: 3 }}>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h4" fontWeight={700}>
          Create Onboarding Task
        </Typography>
        <Stack direction="row" spacing={1} color="text.secondary" sx={{ mt: 1 }}>
          <Typography variant="body2">Home</Typography>
          <Typography variant="body2">/</Typography>
          <Typography variant="body2">Onboarding</Typography>
          <Typography variant="body2">/</Typography>
          <Typography variant="body2" color="text.primary">
            New Task
          </Typography>
        </Stack>
      </Box>

      <Card variant="outlined" sx={{ borderRadius: 3, maxWidth: 960, mx: "auto" }}>
        <CardContent>
          <Card variant="outlined" sx={{ borderRadius: 3, bgcolor: "#fff7ed", mb: 4 }}>
            <CardContent>
              <Stack direction="row" spacing={2} alignItems="center">
                <Box
                  sx={{
                    width: 48,
                    height: 48,
                    borderRadius: 2,
                    bgcolor: "warning.main",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Plus size={20} color="#fff" />
                </Box>
                <Box>
                  <Typography fontWeight={700}>New Onboarding Task</Typography>
                  <Typography variant="body2" color="text.secondary">
                    Create a new task for the onboarding process
                  </Typography>
                </Box>
              </Stack>
            </CardContent>
          </Card>

          <Stack spacing={4}>
            <Box>
              <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
                Task Details
              </Typography>
              <Grid container spacing={2}>
                <Grid item xs={12} md={6}>
                  <TextField label="Task Name *" placeholder="Enter task name" fullWidth />
                </Grid>
                <Grid item xs={12} md={6}>
                  <FormControl fullWidth>
                    <InputLabel>Category *</InputLabel>
                    <Select label="Category *" value="">
                      <MenuItem value="Documentation">Documentation</MenuItem>
                      <MenuItem value="IT Setup">IT Setup</MenuItem>
                      <MenuItem value="Training">Training</MenuItem>
                      <MenuItem value="Orientation">Orientation</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    label="Description"
                    fullWidth
                    multiline
                    rows={4}
                    placeholder="Describe the task requirements and objectives..."
                  />
                </Grid>
              </Grid>
            </Box>

            <Box>
              <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
                Task Configuration
              </Typography>
              <Grid container spacing={2}>
                <Grid item xs={12} md={4}>
                  <FormControl fullWidth>
                    <InputLabel>Priority Level</InputLabel>
                    <Select label="Priority Level" value="Medium">
                      <MenuItem value="Medium">Medium</MenuItem>
                      <MenuItem value="High">High</MenuItem>
                      <MenuItem value="Low">Low</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item xs={12} md={4}>
                  <TextField label="Estimated Duration" placeholder="e.g., 2 hours" fullWidth />
                </Grid>
                <Grid item xs={12} md={4}>
                  <TextField label="Due in (days)" type="number" fullWidth />
                </Grid>
              </Grid>
            </Box>

            <Box>
              <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
                Assignments
              </Typography>
              <Grid container spacing={2}>
                <Grid item xs={12} md={6}>
                  <FormControl fullWidth>
                    <InputLabel>Assigned Team</InputLabel>
                    <Select label="Assigned Team" value="">
                      <MenuItem value="HR">HR</MenuItem>
                      <MenuItem value="IT">IT</MenuItem>
                      <MenuItem value="Manager">Manager</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item xs={12} md={6}>
                  <FormControl fullWidth>
                    <InputLabel>Assigned To</InputLabel>
                    <Select label="Assigned To" value="">
                      <MenuItem value="HR Specialist">HR Specialist</MenuItem>
                      <MenuItem value="IT Admin">IT Admin</MenuItem>
                      <MenuItem value="Manager">Manager</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
              </Grid>
            </Box>

            <Box>
              <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
                Task Requirements
              </Typography>
              <Stack spacing={2}>
                {[
                  { icon: Upload, label: "Upload Supporting Documents" },
                  { icon: Mail, label: "Send Confirmation Email" },
                  { icon: Monitor, label: "IT Setup Required" },
                  { icon: Users, label: "Manager Approval Needed" },
                ].map((item) => (
                  <Card key={item.label} variant="outlined" sx={{ borderRadius: 3 }}>
                    <CardContent>
                      <Stack direction="row" spacing={2} alignItems="center">
                        <item.icon size={18} />
                        <Typography fontWeight={600}>{item.label}</Typography>
                      </Stack>
                    </CardContent>
                  </Card>
                ))}
              </Stack>
            </Box>

            <Stack direction="row" spacing={2} justifyContent="flex-end">
              <Button variant="outlined" startIcon={<X size={16} />}>
                Cancel
              </Button>
              <Button variant="contained" color="warning" startIcon={<Plus size={16} />}>
                Create Task
              </Button>
            </Stack>
          </Stack>
        </CardContent>
      </Card>
    </Box>
  );
}
