import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Grid,
  Slider,
  Stack,
  Typography,
} from "@mui/material";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { AlertOctagon, AlertTriangle, BarChart3, Lightbulb, RefreshCcw, Save, Settings, Target, TrendingUp } from "lucide-react";

export function WarningThresholdConfiguration() {
  const performanceData = [
    { threshold: 50, escalations: 180, false: 120, actual: 95 },
    { threshold: 60, escalations: 145, false: 78, actual: 80 },
    { threshold: 70, escalations: 110, false: 55, actual: 65 },
    { threshold: 80, escalations: 75, false: 42, actual: 50 },
    { threshold: 90, escalations: 50, false: 38, actual: 42 },
  ];

  const priorityThresholds = [
    { priority: "Critical Priority", threshold: 70, color: "#ef4444", bg: "#fef2f2", border: "#fecaca", label: "SLA at time" },
    { priority: "High Priority", threshold: 75, color: "#f97316", bg: "#fff7ed", border: "#fed7aa", label: "SLA at time" },
    { priority: "Medium Priority", threshold: 80, color: "#3b82f6", bg: "#eff6ff", border: "#bfdbfe", label: "SLA at time" },
    { priority: "Low Priority", threshold: 85, color: "#22c55e", bg: "#f0fdf4", border: "#bbf7d0", label: "20% buffer" },
  ];

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" fontWeight={700} mb={3}>Warning Threshold Configuration</Typography>

      <Grid container spacing={3} mb={3}>
        <Grid item xs={12} md={4}>
          <Card variant="outlined" sx={{ borderRadius: 2, backgroundColor: "#fffbeb", borderColor: "#fef3c7" }}>
            <CardContent>
              <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
                <Box sx={{ width: 48, height: 48, borderRadius: 2, backgroundColor: "#f59e0b", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <AlertTriangle size={22} color="#fff" />
                </Box>
                <Chip label="ACTIVE" color="warning" size="small" />
              </Stack>
              <Typography variant="h4" fontWeight={700}>80%</Typography>
              <Typography variant="body2" fontWeight={600} color="text.primary">Current Warning Threshold</Typography>
              <Typography variant="caption" color="text.secondary">Triggers when 80% of SLA time consumed</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={4}>
          <Card variant="outlined" sx={{ borderRadius: 2, backgroundColor: "#fff7ed" }}>
            <CardContent>
              <Box sx={{ width: 48, height: 48, borderRadius: 2, backgroundColor: "#fed7aa", display: "flex", alignItems: "center", justifyContent: "center", color: "#ea580c", mb: 2 }}>
                <RefreshCcw size={20} />
              </Box>
              <Typography variant="h4" fontWeight={700}>8</Typography>
              <Typography variant="body2" fontWeight={600} color="text.primary">Tickets in Warning Zone</Typography>
              <Typography variant="caption" color="text.secondary">Currently exceeding threshold</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={4}>
          <Card variant="outlined" sx={{ borderRadius: 2, backgroundColor: "#eff6ff" }}>
            <CardContent>
              <Box sx={{ width: 48, height: 48, borderRadius: 2, backgroundColor: "#bfdbfe", display: "flex", alignItems: "center", justifyContent: "center", color: "#2563eb", mb: 2 }}>
                <BarChart3 size={20} />
              </Box>
              <Typography variant="h4" fontWeight={700}>92%</Typography>
              <Typography variant="body2" fontWeight={600} color="text.primary">Threshold Accuracy</Typography>
              <Typography variant="caption" color="text.secondary">Predictive escalations this month</Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Grid container spacing={3} mb={3}>
        <Grid item xs={12} md={6}>
          <Card variant="outlined" sx={{ borderRadius: 2 }}>
            <CardContent>
              <Stack direction="row" spacing={2} alignItems="center" mb={3}>
                <Box sx={{ width: 48, height: 48, borderRadius: 2, backgroundColor: "#fef3c7", display: "flex", alignItems: "center", justifyContent: "center", color: "#d97706" }}>
                  <Settings size={20} />
                </Box>
                <Box>
                  <Typography variant="h6" fontWeight={700}>Threshold Configuration</Typography>
                  <Typography variant="body2" color="text.secondary">Adjust warning threshold percentage</Typography>
                </Box>
              </Stack>

              <Box mb={3}>
                <Typography variant="body2" fontWeight={600} color="text.secondary" mb={2}>Warning Threshold Level</Typography>
                <Slider defaultValue={80} min={30} max={95} valueLabelDisplay="auto" sx={{ color: "#f59e0b" }} />
                <Stack direction="row" justifyContent="space-between" mt={1}>
                  {["30%", "50%", "70%", "80%", "90%", "95%"].map((label) => (
                    <Typography key={label} variant="caption" color="text.secondary">{label}</Typography>
                  ))}
                </Stack>
                <Box textAlign="center" mt={2}>
                  <Typography variant="h3" fontWeight={700} color="#d97706">80%</Typography>
                  <Typography variant="body2" color="text.secondary">Standard</Typography>
                </Box>
              </Box>

              <Box sx={{ border: "1px solid", borderColor: "#bfdbfe", backgroundColor: "#eff6ff", borderRadius: 2, p: 2, mb: 2 }}>
                <Stack direction="row" spacing={1} alignItems="center" mb={1}>
                  <Lightbulb size={16} color="#1d4ed8" />
                  <Typography variant="body2" fontWeight={600} color="#1e3a8a">Recommended: 75-85%</Typography>
                </Stack>
                <Typography variant="body2" color="text.secondary">Optimal balance between early warning and alert fatigue</Typography>
              </Box>

              <Grid container spacing={2} mb={2}>
                {[
                  { label: "70%", desc: "Conservative", active: false },
                  { label: "80%", desc: "Standard", active: true },
                  { label: "85%", desc: "Moderate", active: false },
                  { label: "90%", desc: "Aggressive", active: false },
                ].map((item) => (
                  <Grid item xs={6} key={item.label}>
                    <Box sx={{ borderRadius: 2, p: 2, textAlign: "center", backgroundColor: item.active ? "#f59e0b" : "#f8fafc", color: item.active ? "#fff" : "inherit" }}>
                      <Typography variant="h6" fontWeight={700}>{item.label}</Typography>
                      <Typography variant="caption" color={item.active ? "inherit" : "text.secondary"}>{item.desc}</Typography>
                    </Box>
                  </Grid>
                ))}
              </Grid>

              <Stack direction="row" spacing={2}>
                <Button variant="contained" startIcon={<Save size={16} />} sx={{ backgroundColor: "#f59e0b" }}>Apply Changes</Button>
                <Button variant="outlined" startIcon={<RefreshCcw size={16} />}>Reset</Button>
              </Stack>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card variant="outlined" sx={{ borderRadius: 2 }}>
            <CardContent>
              <Stack direction="row" spacing={2} alignItems="center" mb={3}>
                <Box sx={{ width: 48, height: 48, borderRadius: 2, backgroundColor: "#f3e8ff", display: "flex", alignItems: "center", justifyContent: "center", color: "#7c3aed" }}>
                  <Target size={20} />
                </Box>
                <Box>
                  <Typography variant="h6" fontWeight={700}>Priority-Based Thresholds</Typography>
                  <Typography variant="body2" color="text.secondary">Custom thresholds per priority level</Typography>
                </Box>
              </Stack>

              <Stack spacing={2}>
                {priorityThresholds.map((item) => (
                  <Box key={item.priority} sx={{ borderRadius: 2, p: 2, border: "1px solid", borderColor: item.border, backgroundColor: item.bg }}>
                    <Stack direction="row" justifyContent="space-between" alignItems="center" mb={1}>
                      <Stack direction="row" spacing={1} alignItems="center">
                        <Box sx={{ width: 10, height: 10, borderRadius: "50%", backgroundColor: item.color }} />
                        <Typography variant="body2" fontWeight={600}>{item.priority}</Typography>
                      </Stack>
                      <Typography variant="h6" fontWeight={700}>{item.threshold}%</Typography>
                    </Stack>
                    <Typography variant="caption" color="text.secondary" mb={1} display="block">{item.label}</Typography>
                    <Slider defaultValue={item.threshold} min={50} max={90} valueLabelDisplay="auto" sx={{ color: item.color }} />
                    <Stack direction="row" justifyContent="space-between" mt={0.5}>
                      {["50%", "70%", "90%"].map((label) => (
                        <Typography key={label} variant="caption" color="text.secondary">{label}</Typography>
                      ))}
                    </Stack>
                  </Box>
                ))}
              </Stack>

              <Button variant="contained" fullWidth sx={{ mt: 2, backgroundColor: "#7c3aed" }} startIcon={<Save size={16} />}>Save Priority Thresholds</Button>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Card variant="outlined" sx={{ borderRadius: 2 }}>
            <CardContent>
              <Typography fontWeight={700} mb={1}>Threshold Impact Analysis</Typography>
              <Typography variant="body2" color="text.secondary" mb={2}>Historical performance by threshold level</Typography>
              <ResponsiveContainer width="100%" height={220}>
                <LineChart data={performanceData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="threshold" stroke="#666" style={{ fontSize: "12px" }} />
                  <YAxis stroke="#666" style={{ fontSize: "12px" }} />
                  <Tooltip />
                  <Line type="monotone" dataKey="escalations" stroke="#10b981" strokeWidth={2} name="Escalations Prevented" />
                  <Line type="monotone" dataKey="false" stroke="#ef4444" strokeWidth={2} name="False Positives" />
                  <Line type="monotone" dataKey="actual" stroke="#f59e0b" strokeWidth={2} name="Actual Escalations" />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card variant="outlined" sx={{ borderRadius: 2 }}>
            <CardContent>
              <Grid container spacing={2}>
                <Grid item xs={6}>
                  <Box sx={{ backgroundColor: "#fffbeb", borderRadius: 2, p: 2 }}>
                    <Stack direction="row" spacing={1} alignItems="center" mb={1}>
                      <AlertTriangle size={16} color="#d97706" />
                      <Typography variant="caption" color="text.secondary">Warnings Triggered</Typography>
                    </Stack>
                    <Typography variant="h4" fontWeight={700}>247</Typography>
                  </Box>
                </Grid>
                <Grid item xs={6}>
                  <Box sx={{ backgroundColor: "#f0fdf4", borderRadius: 2, p: 2 }}>
                    <Stack direction="row" spacing={1} alignItems="center" mb={1}>
                      <TrendingUp size={16} color="#16a34a" />
                      <Typography variant="caption" color="text.secondary">Resolved Before Escalation</Typography>
                    </Stack>
                    <Typography variant="h4" fontWeight={700}>228</Typography>
                  </Box>
                </Grid>
                <Grid item xs={6}>
                  <Box sx={{ backgroundColor: "#fef2f2", borderRadius: 2, p: 2 }}>
                    <Stack direction="row" spacing={1} alignItems="center" mb={1}>
                      <AlertOctagon size={16} color="#dc2626" />
                      <Typography variant="caption" color="text.secondary">Escalated Anyway</Typography>
                    </Stack>
                    <Typography variant="h4" fontWeight={700}>19</Typography>
                  </Box>
                </Grid>
                <Grid item xs={6}>
                  <Box sx={{ backgroundColor: "#22c55e", borderRadius: 2, p: 2, color: "#fff" }}>
                    <Typography variant="caption">Success Rate</Typography>
                    <Typography variant="h4" fontWeight={700}>92.3%</Typography>
                  </Box>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}
