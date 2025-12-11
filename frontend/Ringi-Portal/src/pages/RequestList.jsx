// import { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import axiosInstance from "../utils/axiosInstanse";
// import { API_PATHS } from "../utils/apiPaths";

// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
// import { Badge } from "../components/ui/badge";
// import { Input } from "../components/ui/input";
// import { Button } from "../components/ui/button";

// import { FileText, Eye } from "lucide-react";

// const RequestList = () => {
//     const navigate = useNavigate();
//     const [requests, setRequests] = useState([]);
//     const [filteredRequests, setFilteredRequests] = useState([]);
//     const [loading, setLoading] = useState(true);
//     const [searchTerm, setSearchTerm] = useState("");

//     useEffect(() => {
//         fetchRequests();
//     }, []);

//     // useEffect(() => {
//     //     const filtered = requests.filter(
//     //         (r) =>
//     //             r.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
//     //             r.vendor_name.toLowerCase().includes(searchTerm.toLowerCase())
//     //     );
//     //     setFilteredRequests(filtered);
//     // }, [searchTerm, requests]);

//     // ✅ Fetch Requests
//     useEffect(() => {
//         const filtered = requests.filter((r) => {
//             const title = r?.title ? r.title.toLowerCase() : "";
//             const vendor = r?.vendor_name ? r.vendor_name.toLowerCase() : "";
//             return (
//                 title.includes(searchTerm.toLowerCase()) ||
//                 vendor.includes(searchTerm.toLowerCase())
//             );
//         });
//         setFilteredRequests(filtered);
//     }, [searchTerm, requests]);

//     const fetchRequests = async () => {
//         try {
//             const response = await axiosInstance.get(API_PATHS.REQUESTS.LIST);
//             setRequests(response.data);
//             setFilteredRequests(response.data);
//         } catch (error) {
//             console.error("Error fetching requests:", error);
//         } finally {
//             setLoading(false);
//         }
//     };

//     // ✅ Status Badge Color
//     const getStatusColor = (status) => {
//         switch (status) {
//             case "Pending":
//                 return "bg-yellow-100 text-yellow-700";
//             case "Approved":
//                 return "bg-green-100 text-green-700";
//             case "Rejected":
//                 return "bg-red-100 text-red-700";
//             case "Query":
//                 return "bg-blue-100 text-blue-700";
//             default:
//                 return "bg-gray-100 text-gray-700";
//         }
//     };

//     if (loading) {
//         return (
//             <div className="flex items-center justify-center h-full">
//                 <div className="text-lg text-gray-600">Loading requests...</div>
//             </div>
//         );
//     }

//     return (
//         <div className="space-y-6 animate-fade-in">
//             <div>
//                 <h1 className="text-4xl font-bold text-slate-900 mb-2">Vendor Selection Requests</h1>
//                 <p className="text-slate-600">View and manage vendor selection requests</p>
//             </div>

//             {/* ✅ Search */}
//             <div className="flex gap-4 items-center">
//                 <Input
//                     placeholder="Search requests by title or vendor..."
//                     value={searchTerm}
//                     onChange={(e) => setSearchTerm(e.target.value)}
//                     className="max-w-md shadow-sm rounded-lg bg-white"
//                 />
//                 <Badge className="bg-slate-100 text-slate-700">
//                     {filteredRequests.length} requests
//                 </Badge>
//             </div>

//             {/* ✅ Cards */}
//             <div className="space-y-4">
//                 {filteredRequests.map((req) => (
//                     <Card
//                         key={req._id}
//                         className="bg-white shadow-sm hover:shadow-md rounded-2xl transition-all border-0"
//                     >
//                         <CardHeader>
//                             <div className="flex items-start justify-between">
//                                 <div className="flex gap-3 flex-1">
//                                     <div className="p-2 h-10 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-lg shadow-sm">
//                                         <FileText className="text-white" size={20} />
//                                     </div>
//                                     <div className="flex-1">
//                                         <div className="flex items-center gap-2 mb-1">
//                                             <CardTitle className="text-lg">{req.title}</CardTitle>
//                                             <Badge className={getStatusColor(req.status)}>
//                                                 {req.status}
//                                             </Badge>
//                                         </div>
//                                         <CardDescription>
//                                             Vendor: <strong>{req.vendor_name}</strong>
//                                         </CardDescription>
//                                     </div>
//                                 </div>

//                                 <Button
//                                     onClick={() => navigate(`../requests/${req._id}`)} // ✅ RELATIVE instead of absolute
//                                     variant="outline"
//                                     size="sm"
//                                     className="ml-2"
//                                 >
//                                     <Eye size={16} className="mr-2" />
//                                     View
//                                 </Button>

//                             </div>
//                         </CardHeader>

//                         <CardContent>
//                             <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
//                                 <div>
//                                     <span className="text-slate-500">Initiator:</span>
//                                     <p className="font-medium text-slate-900">{req.initiator_name}</p>
//                                 </div>
//                                 {/* <div>
//                                     <span className="text-slate-500">Amount:</span>
//                                     <p className="font-medium text-slate-900">₹{req.amount.toLocaleString()}</p>
//                                 </div> */}
//                                 <div className="mt-4 text-xs text-slate-500">
//                                     Created: {req.created_at
//                                         ? new Date(req.created_at).toLocaleString()
//                                         : "Not Available"}
//                                 </div>

//                                 <div>
//                                     <span className="text-slate-500">Current Level:</span>
//                                     <p className="font-medium text-slate-900">{req.current_level}</p>
//                                 </div>
//                             </div>

//                             <div className="mt-4 text-xs text-slate-500">
//                                 Created: {new Date(req.created_at).toLocaleString()}
//                             </div>
//                         </CardContent>
//                     </Card>
//                 ))}
//             </div>

//             {filteredRequests.length === 0 && (
//                 <div className="text-center py-12">
//                     <p className="text-slate-500">No requests found</p>
//                 </div>
//             )}
//         </div>
//     );
// };

// export default RequestList;



import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../utils/axiosInstanse";
import { API_PATHS } from "../utils/apiPaths";

import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Input } from "../components/ui/input";
import { Button } from "../components/ui/button";

import { FileText, Eye } from "lucide-react";

// Helper → Calculates cost range
const getCostRange = (vendors = []) => {
    const costs = vendors
        .map((v) => v.final_supplier_cost)
        .filter((c) => typeof c === "number");

    if (!costs.length) return "N/A";

    const min = Math.min(...costs);
    const max = Math.max(...costs);

    return min === max
        ? `₹${min.toLocaleString()}`
        : `₹${min.toLocaleString()} - ₹${max.toLocaleString()}`;
};

// Status Badge color
const getStatusColor = (status) => {
    switch (status) {
        case "Pending":
            return "bg-yellow-100 text-yellow-700";
        case "Approved":
            return "bg-green-100 text-green-700";
        case "Rejected":
            return "bg-red-100 text-red-700";
        case "Query":
            return "bg-blue-100 text-blue-700";
        default:
            return "bg-gray-100 text-gray-700";
    }
};

const RequestList = () => {
    const navigate = useNavigate();
    const [requests, setRequests] = useState([]);
    const [filteredRequests, setFilteredRequests] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");

    useEffect(() => {
        fetchRequests();
    }, []);

    useEffect(() => {
        const filtered = requests.filter((r) => {
            const title = (r.title || "").toLowerCase();
            const justification = (r.approval_justification || "").toLowerCase();
            const requestId = String(r.selection_request_id || "").toLowerCase();

            return (
                title.includes(searchTerm.toLowerCase()) ||
                justification.includes(searchTerm.toLowerCase()) ||
                requestId.includes(searchTerm.toLowerCase())
            );
        });
        setFilteredRequests(filtered);
    }, [searchTerm, requests]);

    const fetchRequests = async () => {
        try {
            const response = await axiosInstance.get(API_PATHS.REQUESTS.LIST);
            setRequests(response.data);
            setFilteredRequests(response.data);
        } catch (error) {
            console.error("Error fetching requests:", error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center h-full">
                <div className="text-lg text-gray-600">Loading requests...</div>
            </div>
        );
    }

    return (
        <div className="space-y-6 animate-fade-in">
            {/* Header */}
            <div>
                <h1 className="text-3xl font-bold text-slate-900">Vendor Selection Requests</h1>
                <p className="text-slate-600">View and manage vendor selection requests</p>
            </div>

            {/* Search */}
            <div className="flex gap-4 items-center">
                <Input
                    placeholder="Search requests..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="max-w-md shadow-sm bg-white"
                />
                <Badge className="bg-slate-100 text-slate-700">
                    {filteredRequests.length} requests
                </Badge>
            </div>

            {/* Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {filteredRequests.map((req) => (
                    <Card
                        key={req._id}
                        className="
            bg-white rounded-xl
            border border-slate-200/70 
            shadow-sm
            hover:shadow-lg
            hover:border-indigo-300
            hover:bg-gradient-to-br hover:from-white hover:to-indigo-50/20
            transition-all duration-200 
            cursor-pointer
            backdrop-blur-sm
        "
                        onClick={() => navigate(`/requests/${req._id}`)}
                    >
                        {/* HEADER */}
                        <CardHeader className="flex flex-row items-start justify-between px-5 py-4">
                            <div className="flex gap-3">
                                <div className="
                    p-2.5 h-10 w-10 
                    bg-indigo-600 
                    rounded-lg
                    flex items-center justify-center
                    shadow-sm
                ">
                                    <FileText className="text-white" size={18} />
                                </div>

                                <div>
                                    <CardTitle className="text-base font-semibold">
                                        Request #{req.selection_request_id}
                                    </CardTitle>
                                    <p className="text-xs text-slate-500 mt-0.5">
                                        {req.title || "No title provided"}
                                    </p>
                                </div>
                            </div>

                            <Badge
                                className={`${getStatusColor(req.status)} text-[11px] px-2 py-0.5 rounded-md`}
                            >
                                {req.status}
                            </Badge>
                        </CardHeader>

                        <div className="border-t border-slate-200/60 mx-4"></div>

                        {/* CONTENT */}
                        <CardContent className="px-5 py-4 space-y-3">
                            <div className="grid grid-cols-2 gap-3 text-sm">

                                <div>
                                    <p className="text-slate-500 text-xs">Approval Category</p>
                                    <p className="font-medium text-slate-900">
                                        {req.approval_category || "N/A"}
                                    </p>
                                </div>

                                <div>
                                    <p className="text-slate-500 text-xs">Vendors</p>
                                    <p className="font-medium text-slate-900">
                                        {req.vendor_summary?.length || 0} vendors
                                    </p>
                                </div>

                                <div>
                                    <p className="text-slate-500 text-xs">Business Unit</p>
                                    <p className="font-medium text-slate-900">
                                        {req.business_unit || "N/A"}
                                    </p>
                                </div>

                                <div>
                                    <p className="text-slate-500 text-xs">Branch</p>
                                    <p className="font-medium text-slate-900 truncate">
                                        {req.plants?.join(", ") || "N/A"}
                                    </p>
                                </div>

                                <div className="col-span-2">
                                    <p className="text-slate-500 text-xs">Cost Range</p>
                                    <p className="font-medium text-slate-900">
                                        {getCostRange(req.vendor_summary)}
                                    </p>
                                </div>
                            </div>

                            <div>
                                <p className="text-slate-500 text-xs">Justification</p>
                                <p className="text-slate-800 text-xs line-clamp-2">
                                    {req.approval_justification || "No justification provided"}
                                </p>
                            </div>

                            <Button
                                variant="outline"
                                size="sm"
                                className="w-full text-sm mt-2 hover:bg-indigo-50 hover:border-indigo-300"
                            >
                                <Eye size={16} className="mr-2" />
                                View Details
                            </Button>
                        </CardContent>
                    </Card>


                ))}
            </div>

            {/* No results */}
            {filteredRequests.length === 0 && (
                <div className="text-center py-12">
                    <p className="text-slate-500">No requests found</p>
                </div>
            )}
        </div>
    );
};

export default RequestList;
