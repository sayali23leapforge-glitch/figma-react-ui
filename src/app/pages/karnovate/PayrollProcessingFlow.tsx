import {
  CheckCircle,
  Circle,
  Clock,
  DollarSign,
  Users,
  FileText,
  Send,
  AlertCircle,
} from "lucide-react";
import {
  Box,
  Breadcrumbs,
  Button,
  Card,
  CardContent,
  Chip,
  Divider,
  LinearProgress,
  Link,
  Stack,
  Typography,
} from "@mui/material";
import { Link as RouterLink } from "react-router";

export function PayrollProcessingFlow() {
  const flowSteps = [
    {
      id: 1,
      title: "Generate Draft Payroll",
      description: "Calculate gross pay, deductions, and net pay for all employees",
      status: "completed",
      icon: DollarSign,
      date: "Completed: Jan 22, 2024",
      details: "247 employees processed",
    },
    {
      id: 2,
      title: "Finance Review",
      description: "Finance team validates calculations and budgets",
      status: "completed",
      icon: FileText,
      date: "Completed: Jan 23, 2024",
      details: "Reviewed by Sarah Chen",
    },
    {
      id: 3,
      title: "HR Approval",
      description: "HR approves final payroll before submission",
      status: "in-progress",
      icon: Users,
      date: "In Progress",
      details: "Pending approval from Michael Rodriguez",
    },
    {
      id: 4,
      title: "Final Approval",
      description: "Executive approval for payroll disbursement",
      status: "pending",
      icon: CheckCircle,
      date: "Not Started",
      details: "Requires CFO approval",
    },
    {
      id: 5,
      title: "Disbursement",
      description: "Process payments to employee accounts",
      status: "pending",
      icon: Send,
      date: "Scheduled: Jan 31, 2024",
      details: "Automatic transfer",
    },
  ];

  const payrollSummary = {
    period: "January 2024",
    totalEmployees: 247,
    totalGrossPay: "$1,847,250.00",
    totalDeductions: "$387,320.50",
    totalNetPay: "$1,459,929.50",
    status: "Pending HR Approval",
  };

  const getStepIcon = (status: string) => {
    if (status === "completed") {
      return (
        <Box sx={{ bgcolor: "#DCFCE7", p: 1.5, borderRadius: "999px" }}>
          <CheckCircle size={24} color="#16A34A" />
        </Box>
      );
    }
    if (status === "in-progress") {
      return (
        <Box sx={{ bgcolor: "#DBEAFE", p: 1.5, borderRadius: "999px" }}>
          <Clock size={24} color="#2563EB" />
        </Box>
      );
    }
    return (
      <Box sx={{ bgcolor: "#F3F4F6", p: 1.5, borderRadius: "999px" }}>
        <Circle size={24} color="#9CA3AF" />
      </Box>
    );
  };

  const currentStep = flowSteps.find((step) => step.status === "in-progress");
  const completedSteps = flowSteps.filter((step) => step.status === "completed").length;
  const progressPercentage = (completedSteps / flowSteps.length) * 100;

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#F9FAFB" }}>
      <Box sx={{ bgcolor: "#FFFFFF", borderBottom: "1px solid #E5E7EB", px: 4, py: 3 }}>
        <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }} justifyContent="space-between">
          <Box>
            <Typography variant="h4" fontWeight={700} color="#111827">
              Payroll Processing Flow
            </Typography>
            <Breadcrumbs sx={{ mt: 1, color: "#6B7280" }}>
              <Link component={RouterLink} to="/karnovate" underline="hover" color="inherit">
                Home
              </Link>
              <Link component={RouterLink} to="/karnovate/hrm" underline="hover" color="inherit">
                HRM
              </Link>
              <Link component={RouterLink} to="/karnovate/hrm/payroll" underline="hover" color="inherit">
                Payroll
              </Link>
              <Typography color="#111827">Processing Flow</Typography>
            </Breadcrumbs>
          </Box>
          <Chip
            label={payrollSummary.status}
            sx={{ bgcolor: "#FEF9C3", color: "#854D0E", fontWeight: 600, fontSize: 14, px: 1.5, py: 0.5 }}
          />
        </Stack>
      </Box>

      <Box sx={{ maxWidth: 1100, mx: "auto", px: 4, py: 4 }}>
        <Box sx={{ bgcolor: "#F97316", color: "#FFFFFF", borderRadius: 3, p: 4, mb: 4, boxShadow: "0 10px 30px rgba(15, 23, 42, 0.15)" }}>
          <Stack direction={{ xs: "column", md: "row" }} spacing={3} justifyContent="space-between">
            <Box>
              <Typography variant="h5" fontWeight={700} sx={{ mb: 1 }}>
                Payroll Period: {payrollSummary.period}
              </Typography>
              <Typography variant="body2" sx={{ color: "#FFEDD5" }}>
                Processing payroll for {payrollSummary.totalEmployees} employees
              </Typography>
            </Box>
            <Box sx={{ bgcolor: "rgba(255,255,255,0.2)", borderRadius: 2, p: 2, minWidth: 220 }}>
              <Typography variant="caption" sx={{ color: "#FFEDD5" }}>
                Net Pay Total
              </Typography>
              <Typography variant="h4" fontWeight={700}>
                {payrollSummary.totalNetPay}
              </Typography>
            </Box>
          </Stack>
          <Stack direction={{ xs: "column", md: "row" }} spacing={3} sx={{ mt: 3 }}>
            <Box sx={{ bgcolor: "rgba(255,255,255,0.15)", borderRadius: 2, p: 2, flex: 1 }}>
              <Typography variant="caption" sx={{ color: "#FFEDD5" }}>
                Gross Pay
              </Typography>
              <Typography variant="h6" fontWeight={700}>
                {payrollSummary.totalGrossPay}
              </Typography>
            </Box>
            <Box sx={{ bgcolor: "rgba(255,255,255,0.15)", borderRadius: 2, p: 2, flex: 1 }}>
              <Typography variant="caption" sx={{ color: "#FFEDD5" }}>
                Total Deductions
              </Typography>
              <Typography variant="h6" fontWeight={700}>
                {payrollSummary.totalDeductions}
              </Typography>
            </Box>
            <Box sx={{ bgcolor: "rgba(255,255,255,0.15)", borderRadius: 2, p: 2, flex: 1 }}>
              <Typography variant="caption" sx={{ color: "#FFEDD5" }}>
                Employees
              </Typography>
              <Typography variant="h6" fontWeight={700}>
                {payrollSummary.totalEmployees}
              </Typography>
            </Box>
          </Stack>
        </Box>

        <Card sx={{ borderRadius: 3, border: "1px solid #E5E7EB", mb: 4 }}>
          <CardContent>
            <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }} justifyContent="space-between" sx={{ mb: 2 }}>
              <Typography fontWeight={600} color="#111827">
                Overall Progress
              </Typography>
              <Typography variant="body2" fontWeight={600} color="#6B7280">
                Step {completedSteps + 1} of {flowSteps.length}
              </Typography>
            </Stack>
            <LinearProgress variant="determinate" value={progressPercentage} sx={{ height: 10, borderRadius: 5, mb: 1 }} />
            <Typography variant="body2" color="#6B7280">
              {completedSteps} of {flowSteps.length} steps completed ({Math.round(progressPercentage)}%)
            </Typography>
          </CardContent>
        </Card>

        {currentStep && (
          <Card sx={{ borderRadius: 3, border: "2px solid #BFDBFE", bgcolor: "#EFF6FF", mb: 4 }}>
            <CardContent>
              <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ md: "center" }} justifyContent="space-between">
                <Stack direction="row" spacing={2} alignItems="center" flex={1}>
                  <Box sx={{ bgcolor: "#DBEAFE", p: 1.5, borderRadius: 2 }}>
                    <Clock size={24} color="#2563EB" />
                  </Box>
                  <Box>
                    <Typography variant="h6" fontWeight={700} color="#111827">
                      Current Step: {currentStep.title}
                    </Typography>
                    <Typography variant="body2" color="#4B5563" sx={{ mt: 0.5 }}>
                      {currentStep.description}
                    </Typography>
                    <Stack direction="row" spacing={2} sx={{ mt: 1 }}>
                      <Typography variant="body2" color="#6B7280">
                        {currentStep.details}
                      </Typography>
                      <Typography variant="body2" color="#9CA3AF">
                        {currentStep.date}
                      </Typography>
                    </Stack>
                  </Box>
                </Stack>
                <Button variant="contained" sx={{ bgcolor: "#2563EB", "&:hover": { bgcolor: "#1D4ED8" } }}>
                  Take Action
                </Button>
              </Stack>
            </CardContent>
          </Card>
        )}

        <Card sx={{ borderRadius: 3, border: "1px solid #E5E7EB" }}>
          <CardContent>
            <Typography variant="h6" fontWeight={600} color="#111827" sx={{ mb: 3 }}>
              Payroll Processing Steps
            </Typography>
            <Stack spacing={3}>
              {flowSteps.map((step, index) => {
                const isLast = index === flowSteps.length - 1;
                return (
                  <Stack key={step.id} direction="row" spacing={3} alignItems="flex-start">
                    <Stack alignItems="center" spacing={1}>
                      {getStepIcon(step.status)}
                      {!isLast && <Box sx={{ width: 2, height: 80, bgcolor: step.status === "completed" ? "#86EFAC" : "#E5E7EB" }} />}
                    </Stack>
                    <Box sx={{ flex: 1 }}>
                      <Box sx={{ bgcolor: "#F9FAFB", borderRadius: 2, p: 3, border: "2px solid #E5E7EB" }}>
                        <Stack direction={{ xs: "column", md: "row" }} spacing={2} justifyContent="space-between">
                          <Box>
                            <Typography variant="h6" fontWeight={600} color="#111827">
                              {step.title}
                            </Typography>
                            <Typography variant="body2" color="#6B7280" sx={{ mt: 0.5 }}>
                              {step.description}
                            </Typography>
                          </Box>
                          <Chip
                            label={step.status === "completed" ? "Completed" : step.status === "in-progress" ? "In Progress" : "Pending"}
                            sx={{
                              bgcolor:
                                step.status === "completed"
                                  ? "#DCFCE7"
                                  : step.status === "in-progress"
                                  ? "#DBEAFE"
                                  : "#F3F4F6",
                              color:
                                step.status === "completed"
                                  ? "#166534"
                                  : step.status === "in-progress"
                                  ? "#1D4ED8"
                                  : "#374151",
                              fontWeight: 600,
                            }}
                          />
                        </Stack>
                        <Stack direction="row" spacing={2} sx={{ mt: 2 }}>
                          <Typography variant="body2" color="#6B7280">
                            {step.date}
                          </Typography>
                          <Typography variant="body2" color="#9CA3AF">
                            {step.details}
                          </Typography>
                        </Stack>
                        {step.status === "in-progress" && (
                          <>
                            <Divider sx={{ my: 2 }} />
                            <Button variant="contained" sx={{ bgcolor: "#F97316", "&:hover": { bgcolor: "#EA580C" } }}>
                              Continue Processing
                            </Button>
                          </>
                        )}
                      </Box>
                    </Box>
                  </Stack>
                );
              })}
            </Stack>
          </CardContent>
        </Card>

        <Card sx={{ borderRadius: 3, border: "1px solid #FDE68A", bgcolor: "#FFFBEB", mt: 4 }}>
          <CardContent>
            <Stack direction="row" spacing={2} alignItems="flex-start">
              <AlertCircle size={20} color="#D97706" />
              <Box>
                <Typography fontWeight={600} color="#111827" sx={{ mb: 1 }}>
                  Important Notes
                </Typography>
                <Stack spacing={0.5}>
                  <Typography variant="body2" color="#374151">
                    - All approvals must be completed before the scheduled disbursement date
                  </Typography>
                  <Typography variant="body2" color="#374151">
                    - Once disbursement begins, the process cannot be reversed
                  </Typography>
                  <Typography variant="body2" color="#374151">
                    - Payroll processing typically takes 2-3 business days for completion
                  </Typography>
                </Stack>
              </Box>
            </Stack>
          </CardContent>
        </Card>
      </Box>
    </Box>
  );
}
