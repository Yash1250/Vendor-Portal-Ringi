// Dashboard.jsx
import { useState, useEffect, useContext } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../components/ui/card";
import { FileText, CheckCircle, XCircle, AlertCircle, TrendingUp } from "lucide-react";
import { UserContext } from "../context/UserContext";
import axiosInstance from "../utils/axiosInstanse";
import { API_PATHS } from "../utils/apiPaths";
import { toast } from "sonner";
import { Link } from "react-router-dom";

const Dashboard = () => {
  const { user } = useContext(UserContext);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await axiosInstance.get(API_PATHS.DASHBOARD.STATS);
        setStats(response.data);
      } catch (error) {
        toast.error("Failed to load dashboard stats");
      } finally {
        setLoading(false);
      }
    };

    if (user) fetchStats();
  }, [user]);

  if (loading || !user || !stats) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-lg text-gray-600">Loading dashboard...</div>
      </div>
    );
  }

  const name = user.fullName || user.name || "User";

  const StatCard = ({ title, value, icon: Icon, color }) => (
    <Card className="bg-white shadow-sm hover:shadow-md rounded-2xl transition-all border border-slate-100">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm font-medium text-slate-600">{title}</CardTitle>
        <div className={`p-2 rounded-lg shadow-sm ${color}`}>
          <Icon size={20} className="text-white" />
        </div>
      </CardHeader>
      <CardContent>
        <div className="text-3xl font-bold text-slate-900">{value}</div>
      </CardContent>
    </Card>
  );

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-4xl font-bold text-slate-900 mb-2">
          Welcome back, {name}!
        </h1>
        <p className="text-slate-600">Here's your overview</p>
      </div>

      {/* ✅ Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      
      
      {user.role === "Initiator" ? (
        <>
          <StatCard title="Total Requests" value={stats.total_requests} icon={FileText} color="bg-blue-500" />
          <StatCard title="Pending" value={stats.pending} icon={AlertCircle} color="bg-yellow-500" />
          <StatCard title="Approved" value={stats.approved} icon={CheckCircle} color="bg-green-500" />
          <StatCard title="Rejected" value={stats.rejected} icon={XCircle} color="bg-red-500" />
        </>
      ) : (
        <>
          <StatCard title="Pending Approvals" value={stats.pending_approvals} icon={AlertCircle} color="bg-yellow-500" />
          <StatCard title="Approved" value={stats.approved} icon={CheckCircle} color="bg-green-500" />
          <StatCard title="Rejected" value={stats.rejected} icon={XCircle} color="bg-red-500" />
          <StatCard title="Active Queries" value={stats.active_queries} icon={TrendingUp} color="bg-purple-500" />
        </>
      )}
      </div>
      {/* ✅ Quick Actions */}
      <Card className="bg-white shadow-sm hover:shadow-md rounded-2xl transition-all border border-slate-100">
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-slate-800">Quick Actions</CardTitle>
          <CardDescription className="text-slate-500">Common tasks for your role</CardDescription>
        </CardHeader>

        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

            {user.role === "Initiator" && (
              <>
                <Link
                  to="/vendors/register"
                  className="p-4 rounded-xl bg-white border border-slate-200 hover:shadow-lg hover:border-indigo-400 transition-all"
                >
                  <h3 className="font-semibold text-slate-900 mb-1">Register Vendor</h3>
                  <p className="text-sm text-slate-600">Add a new vendor</p>
                </Link>

                <Link
                  to="/requests/create"
                  className="p-4 rounded-xl bg-white border border-slate-200 hover:shadow-lg hover:border-indigo-400 transition-all"
                >
                  <h3 className="font-semibold text-slate-900 mb-1">Create Request</h3>
                  <p className="text-sm text-slate-600">Submit vendor request</p>
                </Link>
              </>
            )}

            <Link
              to="/requests/list"
              className="p-4 rounded-xl bg-white border border-slate-200 hover:shadow-lg hover:border-indigo-400 transition-all"
            >
              <h3 className="font-semibold text-slate-900 mb-1">View Requests</h3>
              <p className="text-sm text-slate-600">Check all requests</p>
            </Link>

          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Dashboard;
