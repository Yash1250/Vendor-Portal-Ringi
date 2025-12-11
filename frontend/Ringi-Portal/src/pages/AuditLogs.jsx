import { useState, useEffect } from "react";
import axiosInstance from "../utils/axiosInstanse";
import { API_PATHS } from "../utils/apiPaths";

import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { ClipboardList } from "lucide-react";

const AuditLogs = () => {
    const [logs, setLogs] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadLogs();
    }, []);

    const loadLogs = async () => {
        try {
            const res = await axiosInstance.get(API_PATHS.AUDIT.LIST);
            setLogs(res.data.logs || []);
        } catch (err) {
            console.error("Error fetching audit logs:", err);
        } finally {
            setLoading(false);
        }
    };

    const getActionColor = (action) => {
        switch (action) {
            case "PO Generated":
                return "bg-indigo-100 text-indigo-800";
            case "PO Signed":
                return "bg-green-100 text-green-800";
            case "PO Downloaded":
                return "bg-blue-100 text-blue-800";
            case "Request Approved":
                return "bg-green-100 text-green-800";
            case "Request Rejected":
                return "bg-red-100 text-red-800";
            case "Query Raised":
                return "bg-yellow-100 text-yellow-800";
            case "Query Responded":
                return "bg-purple-100 text-purple-800";

            default:
                return "bg-gray-100 text-gray-800";
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center h-full">
                <p className="text-lg text-slate-600">Loading audit logs...</p>
            </div>
        );
    }

    return (
        <div className="space-y-6 animate-fade-in">
            {/* PAGE HEADER */}
            <div className="flex items-center gap-3">
                <div className="p-3 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-lg shadow-md">
                    <ClipboardList className="text-white" size={24} />
                </div>
                <div>
                    <h1 className="text-3xl font-bold text-slate-900">Audit Logs</h1>
                    <p className="text-slate-600">Track all system activities</p>
                </div>
            </div>

            {/* MAIN CARD */}
            <Card className="bg-white border border-slate-200 shadow-sm rounded-2xl">
                <CardHeader>
                    <CardTitle>Activity Timeline</CardTitle>
                    <CardDescription>Most recent actions performed across the system</CardDescription>
                </CardHeader>

                <CardContent>
                    <div className="space-y-4">
                        {logs.map((log, index) => (
                            <div
                                key={log._id || index}
                                className="flex items-start gap-4 p-4 bg-white border border-slate-200 rounded-xl shadow-sm hover:shadow-md transition-all"
                            >
                                {/* Status Badge */}
                                <Badge className={`${getActionColor(log.action)} px-3 py-1`}>
                                    {log.action}
                                </Badge>

                                {/* INFO */}
                                <div className="flex-1">
                                    <p className="text-sm font-medium text-slate-900">
                                        {log.description || "No description"}
                                    </p>

                                    <div className="flex items-center gap-4 mt-2 text-xs text-slate-500">
                                        <span>By: {log.user_name}</span>
                                        <span>•</span>
                                        <span>{log.entity_type}</span>
                                        <span>•</span>
                                        <span>{new Date(log.createdAt).toLocaleString()}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* EMPTY STATE */}
                    {logs.length === 0 && (
                        <div className="text-center py-12">
                            <p className="text-slate-500">No audit logs found</p>
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    );
};

export default AuditLogs;
