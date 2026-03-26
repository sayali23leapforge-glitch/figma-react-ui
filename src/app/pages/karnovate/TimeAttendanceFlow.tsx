import { Shield, Users, Clock, Calendar, CheckCircle, TrendingUp } from "lucide-react";
import { Badge } from "../../components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar";
import { Link } from "react-router";

export function TimeAttendanceFlow() {
  const attendanceStats = [
    {
      icon: Clock,
      label: "Clock In/Out",
      value: "9:00 AM - 6:00 PM",
      color: "bg-blue-600",
    },
    {
      icon: Calendar,
      label: "Monthly Attendance",
      value: "95.5%",
      color: "bg-green-600",
    },
    {
      icon: CheckCircle,
      label: "Present Days",
      value: "21 / 22",
      color: "bg-purple-600",
    },
    {
      icon: TrendingUp,
      label: "Overtime",
      value: "8.5 hours",
      color: "bg-orange-600",
    },
  ];

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="w-64 bg-slate-900 text-white flex flex-col">
        <div className="p-4 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="bg-orange-500 p-2 rounded-lg">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-bold">Karnovate</h1>
              <p className="text-xs text-slate-400">Enterprise Suite</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 p-4">
          <Link to="/karnovate/hrm/attendance" className="flex items-center gap-3 px-3 py-2 rounded-lg bg-blue-600 text-white">
            <Clock className="w-4 h-4" />
            <span className="text-sm">Attendance</span>
          </Link>
        </nav>

        <div className="p-4 border-t border-slate-800">
          <div className="flex items-center gap-3">
            <Avatar className="w-10 h-10">
              <AvatarImage src="https://i.pravatar.cc/150?img=33" />
              <AvatarFallback>MC</AvatarFallback>
            </Avatar>
            <div>
              <p className="text-sm font-semibold">Michael Chen</p>
              <p className="text-xs text-slate-400">Admin</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <div className="bg-white border-b border-gray-200 px-8 py-6">
          <h1 className="text-2xl font-bold text-gray-900">TIME & ATTENDANCE FLOW</h1>
          <p className="text-gray-600 mt-2">Employee time tracking and attendance management</p>
        </div>

        <div className="flex-1 overflow-auto p-8">
          <div className="grid grid-cols-2 gap-6">
            {attendanceStats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                  <div className={`${stat.color} w-12 h-12 rounded-lg flex items-center justify-center mb-4`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <p className="text-sm text-gray-600 mb-2">{stat.label}</p>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
