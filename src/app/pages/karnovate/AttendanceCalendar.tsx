import { useState } from "react";
import { ChevronLeft, ChevronRight, Download, Filter, Calendar as CalendarIcon, Clock, UserCheck, UserX } from "lucide-react";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar";
import { Link } from "react-router";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../components/ui/select";

export function AttendanceCalendar() {
  const [currentMonth] = useState("March 2026");

  const stats = [
    { label: "Present Today", value: "234", icon: UserCheck, color: "bg-green-50 text-green-600", iconBg: "bg-green-100" },
    { label: "Absent Today", value: "8", icon: UserX, color: "bg-red-50 text-red-600", iconBg: "bg-red-100" },
    { label: "On Leave", value: "5", icon: CalendarIcon, color: "bg-yellow-50 text-yellow-600", iconBg: "bg-yellow-100" },
    { label: "Avg. Attendance", value: "96%", icon: Clock, color: "bg-blue-50 text-blue-600", iconBg: "bg-blue-100" },
  ];

  const weekDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  
  // Generate calendar days for March 2026
  const calendarDays = [
    // Week 1
    ...Array(6).fill(null), // Empty days before month starts
    { date: 1, attendance: 235, absent: 8, leave: 4 },
    // Week 2
    { date: 2, attendance: 238, absent: 6, leave: 3 },
    { date: 3, attendance: 240, absent: 5, leave: 2 },
    { date: 4, attendance: 239, absent: 6, leave: 2 },
    { date: 5, attendance: 237, absent: 7, leave: 3 },
    { date: 6, attendance: 236, absent: 8, leave: 3 },
    { date: 7, attendance: 0, absent: 0, leave: 0, isWeekend: true },
    { date: 8, attendance: 0, absent: 0, leave: 0, isWeekend: true },
    // Week 3
    { date: 9, attendance: 241, absent: 4, leave: 2 },
    { date: 10, attendance: 239, absent: 6, leave: 2 },
    { date: 11, attendance: 238, absent: 7, leave: 2 },
    { date: 12, attendance: 240, absent: 5, leave: 2 },
    { date: 13, attendance: 237, absent: 7, leave: 3 },
    { date: 14, attendance: 0, absent: 0, leave: 0, isWeekend: true },
    { date: 15, attendance: 0, absent: 0, leave: 0, isWeekend: true },
    // Week 4
    { date: 16, attendance: 239, absent: 6, leave: 2 },
    { date: 17, attendance: 241, absent: 4, leave: 2 },
    { date: 18, attendance: 238, absent: 7, leave: 2 },
    { date: 19, attendance: 240, absent: 5, leave: 2 },
    { date: 20, attendance: 236, absent: 8, leave: 3 },
    { date: 21, attendance: 0, absent: 0, leave: 0, isWeekend: true },
    { date: 22, attendance: 0, absent: 0, leave: 0, isWeekend: true },
    // Week 5
    { date: 23, attendance: 234, absent: 8, leave: 5, isToday: true },
    { date: 24, attendance: 0, absent: 0, leave: 0 },
    { date: 25, attendance: 0, absent: 0, leave: 0 },
    { date: 26, attendance: 0, absent: 0, leave: 0 },
    { date: 27, attendance: 0, absent: 0, leave: 0 },
    { date: 28, attendance: 0, absent: 0, leave: 0 },
    { date: 29, attendance: 0, absent: 0, leave: 0 },
    // Week 6
    { date: 30, attendance: 0, absent: 0, leave: 0 },
    { date: 31, attendance: 0, absent: 0, leave: 0 },
  ];

  const recentActivities = [
    {
      name: "Sarah Johnson",
      action: "Marked present",
      time: "9:00 AM",
      avatar: "https://i.pravatar.cc/150?img=1",
      status: "present",
    },
    {
      name: "Mark Wilson",
      action: "Applied for leave",
      time: "8:45 AM",
      avatar: "https://i.pravatar.cc/150?img=2",
      status: "leave",
    },
    {
      name: "Emily Davis",
      action: "Checked in late",
      time: "10:15 AM",
      avatar: "https://i.pravatar.cc/150?img=3",
      status: "late",
    },
    {
      name: "David Rodriguez",
      action: "Marked present",
      time: "8:55 AM",
      avatar: "https://i.pravatar.cc/150?img=4",
      status: "present",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-8 py-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Attendance Calendar</h1>
            <nav className="flex items-center gap-2 text-sm text-gray-500 mt-2">
              <Link to="/karnovate" className="hover:text-gray-700">Home</Link>
              <span>/</span>
              <Link to="/karnovate/hrm/attendance" className="hover:text-gray-700">Attendance</Link>
              <span>/</span>
              <span className="text-gray-900">Calendar</span>
            </nav>
          </div>
          <div className="flex gap-3">
            <Button variant="outline">
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
            <Link to="/karnovate/hrm/attendance/regularization">
              <Button className="bg-orange-500 hover:bg-orange-600 text-white">
                Request Regularization
              </Button>
            </Link>
          </div>
        </div>
      </div>

      <div className="p-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-4 gap-6 mb-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                    <h3 className="text-3xl font-bold text-gray-900">{stat.value}</h3>
                  </div>
                  <div className={`${stat.iconBg} p-3 rounded-lg`}>
                    <Icon className={`w-6 h-6 ${stat.color.split(' ')[1]}`} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-3 gap-6">
          {/* Calendar */}
          <div className="col-span-2 bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            {/* Calendar Header */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-4">
                <Button variant="outline" size="icon">
                  <ChevronLeft className="w-4 h-4" />
                </Button>
                <h2 className="text-xl font-semibold text-gray-900">{currentMonth}</h2>
                <Button variant="outline" size="icon">
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </div>
              <div className="flex items-center gap-3">
                <Select defaultValue="all">
                  <SelectTrigger className="w-[160px]">
                    <SelectValue placeholder="Department" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Departments</SelectItem>
                    <SelectItem value="engineering">Engineering</SelectItem>
                    <SelectItem value="sales">Sales</SelectItem>
                    <SelectItem value="marketing">Marketing</SelectItem>
                  </SelectContent>
                </Select>
                <Button variant="outline" size="icon">
                  <Filter className="w-4 h-4" />
                </Button>
              </div>
            </div>

            {/* Calendar Grid */}
            <div className="mb-4">
              <div className="grid grid-cols-7 gap-2 mb-2">
                {weekDays.map((day) => (
                  <div key={day} className="text-center text-sm font-medium text-gray-600 py-2">
                    {day}
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-7 gap-2">
                {calendarDays.map((day, index) => (
                  <div
                    key={index}
                    className={`
                      min-h-[100px] border rounded-lg p-2 transition-all
                      ${!day ? "bg-gray-50 border-gray-100" : ""}
                      ${day?.isWeekend ? "bg-gray-50 border-gray-200" : "bg-white border-gray-200"}
                      ${day?.isToday ? "border-2 border-orange-500 shadow-md" : ""}
                      ${day && !day.isWeekend && !day.isToday ? "hover:border-gray-300 hover:shadow-sm cursor-pointer" : ""}
                    `}
                  >
                    {day && (
                      <div>
                        <div className={`text-sm font-medium mb-2 ${day.isToday ? "text-orange-600" : "text-gray-900"}`}>
                          {day.date}
                          {day.isToday && <span className="ml-1 text-xs">(Today)</span>}
                        </div>
                        {!day.isWeekend && day.attendance > 0 && (
                          <div className="space-y-1">
                            <div className="flex items-center gap-1 text-xs">
                              <div className="w-2 h-2 bg-green-500 rounded-full" />
                              <span className="text-gray-600">{day.attendance}</span>
                            </div>
                            {day.absent > 0 && (
                              <div className="flex items-center gap-1 text-xs">
                                <div className="w-2 h-2 bg-red-500 rounded-full" />
                                <span className="text-gray-600">{day.absent}</span>
                              </div>
                            )}
                            {day.leave > 0 && (
                              <div className="flex items-center gap-1 text-xs">
                                <div className="w-2 h-2 bg-yellow-500 rounded-full" />
                                <span className="text-gray-600">{day.leave}</span>
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Legend */}
            <div className="flex items-center justify-center gap-6 pt-4 border-t border-gray-200">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <div className="w-3 h-3 bg-green-500 rounded-full" />
                <span>Present</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <div className="w-3 h-3 bg-red-500 rounded-full" />
                <span>Absent</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <div className="w-3 h-3 bg-yellow-500 rounded-full" />
                <span>On Leave</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <div className="w-3 h-3 bg-gray-300 rounded-full" />
                <span>Weekend</span>
              </div>
            </div>
          </div>

          {/* Recent Activities */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activities</h3>
            <div className="space-y-4">
              {recentActivities.map((activity, index) => (
                <div key={index} className="flex items-start gap-3 pb-4 border-b border-gray-100 last:border-0">
                  <Avatar className="w-10 h-10">
                    <AvatarImage src={activity.avatar} />
                    <AvatarFallback>{activity.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-900 text-sm">{activity.name}</h4>
                    <p className="text-sm text-gray-600">{activity.action}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <Clock className="w-3 h-3 text-gray-400" />
                      <span className="text-xs text-gray-500">{activity.time}</span>
                    </div>
                  </div>
                  {activity.status === "present" && (
                    <Badge className="bg-green-100 text-green-700">Present</Badge>
                  )}
                  {activity.status === "leave" && (
                    <Badge className="bg-yellow-100 text-yellow-700">Leave</Badge>
                  )}
                  {activity.status === "late" && (
                    <Badge className="bg-orange-100 text-orange-700">Late</Badge>
                  )}
                </div>
              ))}
            </div>
            
            <Link to="/karnovate/hrm/attendance/activity-log">
              <Button variant="outline" className="w-full mt-4">
                View All Activities
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
