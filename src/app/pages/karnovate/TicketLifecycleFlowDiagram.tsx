import { Shield, Users, Ticket, ArrowRight, CheckCircle, MessageSquare, AlertCircle } from "lucide-react";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar";
import { Link } from "react-router";

export function TicketLifecycleFlowDiagram() {
  const lifecycleSteps = [
    { name: "Created", color: "bg-blue-600", icon: Ticket },
    { name: "Assigned", color: "bg-purple-600", icon: Users },
    { name: "In Progress", color: "bg-yellow-600", icon: MessageSquare },
    { name: "Resolved", color: "bg-green-600", icon: CheckCircle },
    { name: "Closed", color: "bg-gray-600", icon: CheckCircle },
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
              <h1 className="font-bold">HelpDesk Pro</h1>
              <p className="text-xs text-slate-400">Support Center</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 p-4">
          <Link to="/helpdesk" className="flex items-center gap-3 px-3 py-2 rounded-lg text-slate-300 hover:bg-slate-800">
            <Ticket className="w-4 h-4" />
            <span className="text-sm">Tickets</span>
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
          <h1 className="text-2xl font-bold text-gray-900">TICKET LIFECYCLE FLOW</h1>
          <p className="text-gray-600 mt-2">Complete workflow from ticket creation to resolution</p>
        </div>

        <div className="flex-1 overflow-auto p-8">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
            <div className="flex items-center justify-between mb-8">
              {lifecycleSteps.map((step, index) => {
                const Icon = step.icon;
                return (
                  <div key={index} className="flex items-center">
                    <div className="flex flex-col items-center">
                      <div className={`w-16 h-16 rounded-full ${step.color} flex items-center justify-center mb-2`}>
                        <Icon className="w-8 h-8 text-white" />
                      </div>
                      <p className="font-bold text-gray-900">{step.name}</p>
                    </div>
                    {index < lifecycleSteps.length - 1 && (
                      <ArrowRight className="w-8 h-8 text-gray-400 mx-4" />
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
