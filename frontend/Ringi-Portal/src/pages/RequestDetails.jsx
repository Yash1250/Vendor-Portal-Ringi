
import { useEffect, useState, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axiosInstance from "../utils/axiosInstanse";
import { API_PATHS, BASE_URL } from "../utils/apiPaths";
import { UserContext } from "../context/UserContext";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Textarea } from "../components/ui/textarea";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle
} from "../components/ui/dialog";

import {
    ArrowLeft,
    FileText,
    Download,
    CheckCircle,
    XCircle,
    MessageCircle,
    Edit
} from "lucide-react";

const RequestDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useContext(UserContext);

    const [request, setRequest] = useState(null);
    const [loading, setLoading] = useState(true);

    // dialogs
    const [showApprove, setShowApprove] = useState(false);
    const [showReject, setShowReject] = useState(false);
    const [showQuery, setShowQuery] = useState(false);
    const [showResponse, setShowResponse] = useState(false);

    const [comment, setComment] = useState("");
    const [queryText, setQueryText] = useState("");
    const [responseText, setResponseText] = useState("");
    const [actionLoading, setActionLoading] = useState(false);
    const [po, setPo] = useState(null);


    useEffect(() => {
        fetchRequest();
    }, [id]);

    const fetchRequest = async () => {
        try {
            const res = await axiosInstance.get(API_PATHS.REQUESTS.DETAILS(id));
            setRequest(res.data);
        } catch (err) {
            console.error("Error fetching request:", err);
        } finally {
            setLoading(false);
        }
    };
    useEffect(() => {
        if (request && ["Approved", "Awaiting Signature", "PO Signed"].includes(request.status)) {
    loadPO();
}

    }, [request]);

    const loadPO = async () => {
        try {
            const res = await axiosInstance.get(API_PATHS.PO.GET_BY_REQUEST(id));
            if (res.data.po) setPo(res.data.po);
        } catch (err) {
            console.log("PO not found yet");
        }
    };

    // const handleGeneratePO = async () => {
    //     setActionLoading(true);
    //     try {
    //         await axiosInstance.post(API_PATHS.PO.GENERATE(id));
    //         await loadPO();
    //     } finally {
    //         setActionLoading(false);
    //     }
    // };

    // const handleSignPO = async () => {
    //     if (!po) return;
    //     setActionLoading(true);
    //     try {
    //         await axiosInstance.post(API_PATHS.PO.SIGN(po._id));
    //         await loadPO();
    //     } finally {
    //         setActionLoading(false);
    //     }
    // };

    const handleGeneratePO = async () => {
        setActionLoading(true);
        try {
            await axiosInstance.post(API_PATHS.PO.GENERATE(id));
            // refresh PO record
            await loadPO();
            // refresh request so status/current_level changes (if backend updated the request)
            await fetchRequest();
        } finally {
            setActionLoading(false);
        }
    };

    const handleSignPO = async () => {
        if (!po) return;
        setActionLoading(true);
        try {
            await axiosInstance.post(API_PATHS.PO.SIGN(po._id));
            await loadPO();
            // refresh request so UI shows signature/notifications
            await fetchRequest();
        } finally {
            setActionLoading(false);
        }
    };

    const handleDownloadPO = () => {
        if (!po) return;
        window.open(API_PATHS.PO.DOWNLOAD(po._id), "_blank");
    };


    const getStatusColor = (status) => {
        switch (status) {
            case "Pending": return "bg-yellow-100 text-yellow-700";
            case "Approved": return "bg-green-100 text-green-700";
            case "Rejected": return "bg-red-100 text-red-700";
            case "Query": return "bg-blue-100 text-blue-700";
            default: return "bg-gray-100 text-gray-700";
        }
    };

    if (loading || !request) {
        return <div className="flex items-center justify-center h-full text-slate-600 text-lg">Loading details...</div>;
    }

    const vendorSummary = request.vendor_summary || [];
    const safeDate = (d) => (d ? new Date(d).toLocaleString() : "—");

    const costs = vendorSummary.map((v) => Number(v.final_supplier_cost) || 0);
    const minCost = costs.length ? Math.min(...costs) : 0;
    const maxCost = costs.length ? Math.max(...costs) : 0;

    const getVendorBorderColor = (cost) => {
        if (cost === minCost && minCost !== maxCost) return "border-green-500";
        if (cost === maxCost && minCost !== maxCost) return "border-red-500";
        return "border-slate-300";
    };

    // Approval visibility logic
    const canTakeAction =
        user?.role !== "Initiator" &&
        request.status === "Pending" &&
        request.current_level === user.role;

    const canRespond =
        user?.role === "Initiator" &&
        request.status === "Query" &&
        !request.query_response;

    // Edit only initiator
    // const canEdit = user?.role === "Initiator";
    const canEdit =
        user?.role === "Initiator" &&
        request.status === "Pending" &&
        !request.l1_status &&
        !request.l2_status &&
        !request.director_status;


    // ---- API HANDLERS ----
    const handleApprove = async () => {
        setActionLoading(true);
        try {
            await axiosInstance.post(API_PATHS.REQUESTS.APPROVE(id), { comment });
            setShowApprove(false);
            fetchRequest();
        } finally {
            setActionLoading(false);
        }
    };

    const handleReject = async () => {
        setActionLoading(true);
        try {
            await axiosInstance.post(API_PATHS.REQUESTS.REJECT(id), { comment });
            setShowReject(false);
            fetchRequest();
        } finally {
            setActionLoading(false);
        }
    };

    const handleQuery = async () => {
        setActionLoading(true);
        try {
            await axiosInstance.post(API_PATHS.REQUESTS.QUERY(id), { query_text: queryText });
            setShowQuery(false);
            fetchRequest();
        } finally {
            setActionLoading(false);
        }
    };

    const handleResponse = async () => {
        setActionLoading(true);
        try {
            await axiosInstance.post(API_PATHS.REQUESTS.RESPOND(id), { response_text: responseText });
            setShowResponse(false);
            fetchRequest();
        } finally {
            setActionLoading(false);
        }
    };

    // FLOW UI
    const FlowStep = ({ level, status, approver, comment, timestamp, isActive }) => {
        const getIcon = () => {
            if (status === "Approved") return <CheckCircle className="text-green-600" size={20} />;
            if (status === "Rejected") return <XCircle className="text-red-600" size={20} />;
            if (status === "Query") return <MessageCircle className="text-blue-600" size={20} />;

            return <div className={`w-5 h-5 rounded-full border-2 ${isActive ? "border-indigo-600 bg-indigo-100 animate-pulse" : "border-gray-300"}`} />;
        };

        return (
            <div className="flex items-start gap-3">
                <div className="flex flex-col items-center">
                    {getIcon()}
                    <div className={`w-0.5 h-12 ${status ? "bg-indigo-600" : "bg-gray-300"} mt-2`} />
                </div>

                <div className="flex-1 pb-3">
                    <h4 className={`font-semibold ${isActive ? "text-indigo-600" : "text-slate-900"}`}>{level} Approval</h4>
                    {status ? (
                        <div className="mt-1 text-sm">
                            <Badge className={getStatusColor(status)}>{status}</Badge>
                            {approver && <p className="text-slate-600">By: {approver}</p>}
                            {comment && <p className="text-slate-600">Comment: {comment}</p>}
                            {timestamp && <p className="text-xs text-slate-500">{safeDate(timestamp)}</p>}
                        </div>
                    ) : (
                        isActive && <p className="text-sm text-slate-500">Awaiting approval</p>
                    )}
                </div>
            </div>
        );
    };

    // -------------------------
    //         UI START
    // -------------------------

    // PDF generator
    const downloadPDF = async () => {
        const jsPDF = (await import("jspdf")).default;
        const pdf = new jsPDF("p", "mm", "a4");

        let y = 10;
        const pageHeight = pdf.internal.pageSize.height;

        const addSpace = (h = 5) => {
            if (y + h >= pageHeight - 10) {
                pdf.addPage();
                y = 10;
            }
            y += h;
        };

        const drawHeader = () => {
            pdf.setFillColor(25, 55, 95);
            pdf.rect(0, 0, 210, 20, "F");

            pdf.setTextColor(255, 255, 255);
            pdf.setFont("helvetica", "bold");
            pdf.setFontSize(13);
            pdf.text("Yamazen Machinery & Tools India Private Limited", 10, 12);

            pdf.setFontSize(10);
            pdf.text("Vendor Selection Request Summary", 10, 18);

            pdf.setTextColor(0, 0, 0);
            addSpace(10);
        };

        const sectionTitle = (text) => {
            pdf.setFillColor(230, 240, 255);
            pdf.rect(10, y, 190, 8, "F");

            pdf.setFont("helvetica", "bold");
            pdf.setFontSize(12);
            pdf.text(text, 14, y + 6);

            addSpace(10);
        };

        const addRow = (label, value) => {
            pdf.setFontSize(10);
            pdf.setFont("helvetica", "bold");
            pdf.text(`${label}:`, 14, y);

            pdf.setFont("helvetica", "normal");

            const txt = String(value ?? "—");
            const lines = pdf.splitTextToSize(txt, 120);
            pdf.text(lines, 55, y);

            addSpace(lines.length * 5 + 2);
        };

        drawHeader();

        // ----------------------------------------------------
        // SECTION: REQUEST SUMMARY
        // ----------------------------------------------------
        sectionTitle("Request Summary");

        addRow("Request ID", request.selection_request_id);
        addRow("Initiator", request.initiator_name);
        addRow("Initiation Date", safeDate(request.initiation_date));
        addRow("Business Unit", request.business_unit);
        addRow("Plant(s)", (request.plants || []).join(", "));
        addRow("Amount", request.amount ? `₹${Number(request.amount).toLocaleString()}` : "N/A");
        addRow("Justification", request.approval_justification || "—");

        addSpace(5);

        // ----------------------------------------------------
        // SECTION: APPROVAL WORKFLOW - CARD STYLE
        // ----------------------------------------------------
        sectionTitle("Approval Workflow");

        const steps = [
            { label: "L1", status: request.l1_status, approver: request.l1_by, ts: request.l1_at },
            { label: "L2", status: request.l2_status, approver: request.l2_by, ts: request.l2_at },
            { label: "Director", status: request.director_status, approver: request.director_by, ts: request.director_at },
        ];

        steps.forEach((s) => {
            const isApproved = s.status === "Approved";
            const isRejected = s.status === "Rejected";

            const bg = isApproved ? [220, 255, 220] : isRejected ? [255, 220, 220] : [255, 245, 200];
            const color = isApproved ? [0, 120, 0] : isRejected ? [200, 0, 0] : [150, 120, 0];

            pdf.setFillColor(...bg);
            pdf.roundedRect(10, y, 190, 20, 3, 3, "F");

            pdf.setFont("helvetica", "bold");
            pdf.setFontSize(11);
            pdf.setTextColor(...color);
            pdf.text(`${s.label} – ${s.status || "Pending"}`, 14, y + 6);

            pdf.setFont("helvetica", "normal");
            pdf.setTextColor(0, 0, 0);
            pdf.text(`Approver: ${s.approver || "—"}`, 14, y + 12);
            pdf.text(`Timestamp: ${s.ts ? safeDate(s.ts) : "—"}`, 110, y + 12);

            addSpace(22);
        });

        pdf.setTextColor(0, 0, 0);

        // ----------------------------------------------------
        // SECTION: VENDORS
        // ----------------------------------------------------
        sectionTitle("Vendor Details");

        (request.vendor_summary || []).forEach((v) => {
            const isPreferred = v.preferred_vendor;

            pdf.setFillColor(isPreferred ? 230 : 245, isPreferred ? 255 : 245, isPreferred ? 230 : 245);
            pdf.roundedRect(10, y, 190, 22, 3, 3, "F");

            pdf.setFont("helvetica", "bold");
            pdf.setFontSize(11);
            pdf.text(v.vendor_name || "—", 14, y + 6);

            pdf.setFont("helvetica", "normal");
            pdf.setFontSize(10);
            pdf.text(`Cost: ₹${v.final_supplier_cost?.toLocaleString() || "—"}`, 14, y + 12);
            pdf.text(`Preferred: ${isPreferred ? "Yes" : "No"}`, 110, y + 12);

            addSpace(16);

            pdf.text("Reason:", 14, y);
            const lines = pdf.splitTextToSize(v.reason_for_selection || "—", 180);
            pdf.text(lines, 30, y);

            addSpace(lines.length * 5 + 5);
        });

        pdf.save(`Request_${request.selection_request_id}.pdf`);
    };


    return (
        <div className="space-y-4 animate-fade-in">

            {/* Header */}
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <Button variant="ghost" onClick={() => navigate(-1)} className="text-slate-600 hover:text-slate-900">
                        <ArrowLeft size={16} /> Back
                    </Button>
                </div>

                <div className="flex items-center gap-2">
                   {/* ✓ Modern Download Summary Button */}
<button
    onClick={downloadPDF}
    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg 
               bg-gradient-to-r from-indigo-600 to-purple-600 
               text-white shadow-md transition transform 
               hover:scale-[1.02] hover:shadow-lg"
>
    <Download size={16} />
    <span className="font-medium text-sm">Download Summary</span>
</button>

{/* ✓ Clean Modern Edit Button */}
{canEdit && (
    <button
        onClick={() => navigate(`/requests/edit/${id}`)}
        className="inline-flex items-center gap-2 px-3 py-2 rounded-lg 
                   bg-white border border-slate-200 
                   text-slate-700 hover:bg-indigo-50 hover:border-indigo-300 
                   shadow-sm transition"
    >
        <Edit size={15} />
        <span className="text-sm font-medium">Edit</span>
    </button>
)}


                </div>
            </div>

            {/* Title & Status */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-semibold text-slate-900">Request Details</h1>
                    <p className="text-sm text-slate-600">Complete overview of this vendor selection request</p>
                </div>

                <Badge className={`${getStatusColor(request.status)} px-3 py-0.5 text-xs`}>
                    {request.status}
                </Badge>
            </div>

            {/* Summary + Flow */}
            <div className="grid grid-cols-1 md:grid-cols-1 gap-4">

                {/* Summary */}
                {/* Summary - FORM STYLE */}
                {/* --- 4 COLUMN SUMMARY FORM --- */}
                <Card className="bg-white border border-slate-200 shadow-sm rounded-xl p-2">
                    <CardHeader>
                        <CardTitle>Request Summary</CardTitle>
                        <CardDescription>All request details (read-only)</CardDescription>
                    </CardHeader>

                    <CardContent>
                        <form className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm">

                            {/* COLUMN DATA */}
                            <div>
                                <label className="text-slate-500">Request ID</label>
                                <input className="w-full mt-1 p-2 bg-slate-100 border rounded"
                                    value={request.selection_request_id} readOnly />
                            </div>

                            <div>
                                <label className="text-slate-500">Initiator</label>
                                <input className="w-full mt-1 p-2 bg-slate-100 border rounded"
                                    value={request.initiator_name} readOnly />
                            </div>

                            <div>
                                <label className="text-slate-500">Initiation Date</label>
                                <input className="w-full mt-1 p-2 bg-slate-100 border rounded"
                                    value={safeDate(request.initiation_date)} readOnly />
                            </div>

                            <div>
                                <label className="text-slate-500">Business Unit</label>
                                <input className="w-full mt-1 p-2 bg-slate-100 border rounded"
                                    value={request.business_unit} readOnly />
                            </div>


                            <div>
                                <label className="text-slate-500">Branch</label>
                                <input className="w-full mt-1 p-2 bg-slate-100 border rounded"
                                    value={(request.plants || []).join(", ")} readOnly />
                            </div>

                            <div>
                                <label className="text-slate-500">Initiator Dept</label>
                                <input className="w-full mt-1 p-2 bg-slate-100 border rounded"
                                    value={request.initiator_dept} readOnly />
                            </div>

                            <div>
                                <label className="text-slate-500">Concerned Dept</label>
                                <input className="w-full mt-1 p-2 bg-slate-100 border rounded"
                                    value={request.concerned_dept} readOnly />
                            </div>

                            <div>
                                <label className="text-slate-500">Approval Category</label>
                                <input className="w-full mt-1 p-2 bg-slate-100 border rounded"
                                    value={request.approval_category} readOnly />
                            </div>



                            <div>
                                <label className="text-slate-500">Equipment Category</label>
                                <input className="w-full mt-1 p-2 bg-slate-100 border rounded"
                                    value={request.overall_equipment_category} readOnly />
                            </div>

                            <div>
                                <label className="text-slate-500">Equipment User</label>
                                <input className="w-full mt-1 p-2 bg-slate-100 border rounded"
                                    value={request.overall_user_of_equipment} readOnly />
                            </div>

                            <div>
                                <label className="text-slate-500">Equipment Usage</label>
                                <input className="w-full mt-1 p-2 bg-slate-100 border rounded"
                                    value={request.overall_usage_of_equipment} readOnly />
                            </div>

                            <div className="md:col-span-4">
                                <label className="text-slate-500">Purpose of Application</label>
                                <textarea className="w-full mt-1 p-2 bg-slate-100 border rounded"
                                    readOnly
                                    value={request.overall_purpose_of_application || "—"} />
                            </div>

                            <div className="md:col-span-4">
                                <label className="text-slate-500">Document Summary</label>
                                <textarea className="w-full mt-1 p-2 bg-slate-100 border rounded"
                                    readOnly
                                    value={request.document_enclosed_summary || "—"} />
                            </div>

                            <div className="md:col-span-4">
                                <label className="text-slate-500">Approval Justification</label>
                                <textarea className="w-full mt-1 p-2 bg-slate-100 border rounded"
                                    readOnly
                                    value={request.approval_justification || "—"} />
                            </div>

                        </form>
                    </CardContent>
                </Card>





                {/* Flow */}



            </div>



            {/* Vendors */}
            <Card className="bg-white border border-slate-200 shadow-sm rounded-xl">
                <CardHeader><CardTitle>Vendor Summary</CardTitle></CardHeader>
                <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {vendorSummary.length === 0 && <p className="text-slate-500">No vendor details available</p>}
                    {vendorSummary.map((v, idx) => (
                        <div key={idx} className={`p-3 rounded-xl shadow-sm bg-slate-50 hover:bg-white hover:shadow-md transition-all border-l-4 ${getVendorBorderColor(v.final_supplier_cost)}`}>
                            <h4 className="font-semibold">{v.vendor_name}</h4>
                            <div className="grid grid-cols-2 gap-2 text-sm mt-2">
                                <p><span className="text-slate-500">Type:</span> <span className="font-medium">{v.vendor_type}</span></p>
                                <p><span className="text-slate-500">SAP Code:</span> <span className="font-medium">{v.vendor_sap_code}</span></p>

                                <p><span className="text-slate-500">Email:</span> <span className="font-medium">{v.email}</span></p>
                                <p><span className="text-slate-500">City:</span> <span className="font-medium">{v.city}</span></p>

                                <p><span className="text-slate-500">Final Cost:</span> <span className="font-medium">₹{v.final_supplier_cost?.toLocaleString()}</span></p>
                                <p><span className="text-slate-500">Preferred:</span> <span className="font-medium">{v.preferred_vendor ? "Yes" : "No"}</span></p>

                                <div className="col-span-2">
                                    <p className="text-slate-500">Reason</p>
                                    <p className="font-medium">{v.reason_for_selection}</p>
                                </div>

                                {v.quotation_doc && (
                                    <div className="col-span-2">
                                        <a href={`${BASE_URL}${v.quotation_doc}`} target="_blank" rel="noreferrer">
                                            <Button size="sm" variant="outline" className="hover:bg-indigo-500 hover:text-white">
                                                <Download size={14} className="mr-1" /> View Quotation
                                            </Button>
                                        </a>
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                </CardContent>
            </Card>

            {/* Documents */}
            <Card className="bg-white border border-slate-200 shadow-sm rounded-xl">
                <CardHeader><CardTitle>Documents</CardTitle></CardHeader>
                <CardContent>
                    {request.attachments?.length > 0 ? (
                        request.attachments.map((file, i) => (
                            <div key={i} className="flex items-center justify-between bg-slate-50 p-3 rounded-lg border hover:shadow-md transition-all">
                                <div className="flex items-center gap-2">
                                    <FileText size={18} className="text-indigo-600" />
                                    <span className="text-sm font-medium break-all">{file.split("/").pop()}</span>
                                </div>
                                <a href={`${BASE_URL}${file}`} target="_blank" rel="noreferrer">
                                    <Button size="sm" variant="outline" className="hover:bg-indigo-500 hover:text-white">
                                        <Download size={14} className="mr-1" /> Download
                                    </Button>
                                </a>
                            </div>
                        ))
                    ) : (
                        <p className="text-slate-500">No documents uploaded</p>
                    )}
                </CardContent>
            </Card>

 {(request.query_text || request.query_response) && (
                <Card className="bg-white border border-blue-200 shadow-sm rounded-xl">
                    <CardHeader><CardTitle>Query Details</CardTitle></CardHeader>

                    <CardContent className="space-y-3">
                        {request.query_text && (
                            <>
                                <p className="text-slate-600 font-medium">Query Raised By: {request.query_raised_by}</p>
                                <p>{request.query_text}</p>
                            </>
                        )}

                        {request.query_response && (
                            <>
                                <p className="text-slate-600 font-medium">Response from Initiator</p>
                                <p>{request.query_response}</p>
                            </>
                        )}

                        {canRespond && !request.query_response && (
                            <Button onClick={() => setShowResponse(true)} className="bg-indigo-600 text-white">
                                Respond to Query
                            </Button>
                        )}
                    </CardContent>
                </Card>
            )}



           {/* -------------------------------------------------- */}
{/* ACTIONS + APPROVAL TIMELINE SIDE BY SIDE */}
{/* -------------------------------------------------- */}

{user.role !== "Initiator" ? (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        
        {/* LEFT SIDE → ACTIONS (only if approver can take action) */}
        {canTakeAction && (
            <Card className="bg-white border border-slate-200 shadow-sm rounded-xl">
                <CardHeader><CardTitle>Actions</CardTitle></CardHeader>
                <CardContent className="space-y-3">
                    <Button onClick={() => setShowApprove(true)} className="w-full bg-green-600 hover:bg-green-700 text-white">
                        <CheckCircle size={18} className="mr-2" /> Approve
                    </Button>

                    <Button onClick={() => setShowReject(true)} className="w-full bg-red-600 hover:bg-red-700 text-white">
                        <XCircle size={18} className="mr-2" /> Reject
                    </Button>

                    <Button onClick={() => setShowQuery(true)} variant="outline" className="w-full">
                        <MessageCircle size={18} className="mr-2" /> Raise Query
                    </Button>
                </CardContent>
            </Card>
        )}

        {/* RIGHT SIDE → APPROVAL TIMELINE */}
        <Card className="bg-white border border-slate-200 shadow-sm rounded-xl p-2 h-full">
            <CardHeader>
                <CardTitle>Approval Timeline</CardTitle>
                <CardDescription>Track approval status</CardDescription>
            </CardHeader>

            <CardContent>
                <FlowStep level="L1" status={request.l1_status} approver={request.l1_by}
                    comment={request.l1_comment} timestamp={request.l1_at}
                    isActive={request.current_level === "L1"} />

                <FlowStep level="L2" status={request.l2_status} approver={request.l2_by}
                    comment={request.l2_comment} timestamp={request.l2_at}
                    isActive={request.current_level === "L2"} />

                <FlowStep level="Director" status={request.director_status} approver={request.director_by}
                    comment={request.director_comment} timestamp={request.director_at}
                    isActive={request.current_level === "Director"} />
            </CardContent>
        </Card>
    </div>
) : (
    <>
        {/* INITIATOR ONLY SEES APPROVAL TIMELINE BELOW */}
        <Card className="bg-white border border-slate-200 shadow-sm rounded-xl p-2 h-full mt-4">
            <CardHeader>
                <CardTitle>Approval Timeline</CardTitle>
                <CardDescription>Track approval status</CardDescription>
            </CardHeader>

            <CardContent>
                <FlowStep level="L1" status={request.l1_status} approver={request.l1_by}
                    comment={request.l1_comment} timestamp={request.l1_at}
                    isActive={request.current_level === "L1"} />

                <FlowStep level="L2" status={request.l2_status} approver={request.l2_by}
                    comment={request.l2_comment} timestamp={request.l2_at}
                    isActive={request.current_level === "L2"} />

                <FlowStep level="Director" status={request.director_status} approver={request.director_by}
                    comment={request.director_comment} timestamp={request.director_at}
                    isActive={request.current_level === "Director"} />
            </CardContent>
        </Card>
    </>
)}


          

            {/* Approve */}
            <Dialog open={showApprove} onOpenChange={setShowApprove}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Approve Request</DialogTitle>
                    </DialogHeader>
                    <Textarea rows={3} value={comment} onChange={(e) => setComment(e.target.value)} />

                    <div className="flex gap-3 mt-4">
                        <Button onClick={handleApprove} disabled={actionLoading} className="bg-green-600 text-white flex-1">
                            {actionLoading ? "Approving..." : "Confirm"}
                        </Button>
                        <Button variant="outline" onClick={() => setShowApprove(false)}>Cancel</Button>
                    </div>
                </DialogContent>
            </Dialog>

            {/* Reject */}
            <Dialog open={showReject} onOpenChange={setShowReject}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Reject Request</DialogTitle>
                    </DialogHeader>

                    <Textarea rows={3} value={comment} onChange={(e) => setComment(e.target.value)} />

                    <div className="flex gap-3 mt-4">
                        <Button onClick={handleReject} disabled={actionLoading} className="bg-red-600 text-white flex-1">
                            {actionLoading ? "Rejecting..." : "Reject"}
                        </Button>
                        <Button variant="outline" onClick={() => setShowReject(false)}>Cancel</Button>
                    </div>
                </DialogContent>
            </Dialog>

            {/* Raise Query */}
            <Dialog open={showQuery} onOpenChange={setShowQuery}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Raise Query</DialogTitle>
                    </DialogHeader>

                    <Textarea rows={4} value={queryText} onChange={(e) => setQueryText(e.target.value)} />

                    <div className="flex gap-3 mt-4">
                        <Button onClick={handleQuery} disabled={!queryText || actionLoading} className="bg-indigo-600 text-white flex-1">
                            Submit
                        </Button>
                        <Button variant="outline" onClick={() => setShowQuery(false)}>Cancel</Button>
                    </div>
                </DialogContent>
            </Dialog>

            {/* Respond Query */}
            <Dialog open={showResponse} onOpenChange={setShowResponse}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Respond to Query</DialogTitle>
                    </DialogHeader>

                    <Textarea rows={4} value={responseText} onChange={(e) => setResponseText(e.target.value)} />

                    <div className="flex gap-3 mt-4">
                        <Button onClick={handleResponse} disabled={!responseText || actionLoading} className="bg-indigo-600 text-white flex-1">
                            Submit
                        </Button>
                        <Button variant="outline" onClick={() => setShowResponse(false)}>Cancel</Button>
                    </div>
                </DialogContent>
            </Dialog>

            {/* -------------------------------------- */}
            {/*              PURCHASE ORDER            */}
            {/* -------------------------------------- */}
            {["Approved", "Awaiting Signature", "PO Signed"].includes(request.status) && (

                <Card className="bg-white border border-slate-200 shadow-sm rounded-xl">
                    <CardHeader>
                        <CardTitle>Purchase Order</CardTitle>
                        <CardDescription>PO details & actions</CardDescription>
                    </CardHeader>

                    <CardContent className="space-y-3">

                        {/* 1️⃣ INITIATOR generates PO */}
                        {!po && user.role === "Initiator" && (
                            <Button
                                className="bg-green-600 text-white hover:bg-green-700"
                                disabled={actionLoading}
                                onClick={handleGeneratePO}
                            >
                                {actionLoading ? "Generating..." : "Generate PO"}
                            </Button>
                        )}

                        {/* 2️⃣ PO exists */}
                        {po && (
                            <>
                                <p><span className="text-slate-500">PO Number:</span> <b>{po.po_number}</b></p>

                                <Badge className={po.signed ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800"}>
                                    {po.signed ? "Signed" : "Awaiting Signature"}
                                </Badge>


                                {/* 3️⃣ DIRECTOR signs PO */}
                                {!po.signed && user.role === "Director" && (
                                    <Button
                                        onClick={handleSignPO}
                                        disabled={actionLoading}
                                        className="bg-indigo-600 text-white hover:bg-indigo-700"
                                    >
                                        <CheckCircle size={16} className="mr-2" />
                                        {actionLoading ? "Signing..." : "Sign PO"}
                                    </Button>
                                )}

                                <Button
                                    onClick={() => window.open(`${BASE_URL}${po.pdf_path}`, "_blank")}
                                    className="bg-indigo-600 text-white hover:bg-indigo-700"
                                >
                                    <Download size={16} className="mr-2" /> Download PO
                                </Button>


                                {/* 4️⃣ INITIATOR downloads after signature */}

                                {po.signed && user.role === "Initiator" && (
                                    <Button
                                        className="bg-green-600 text-white hover:bg-green-700"
                                        onClick={handleDownloadPO}
                                    >
                                        <Download size={16} className="mr-2" /> Download Signed PO
                                    </Button>
                                )}

                                {/* 5️⃣ DIRECTOR can also download */}
                                {po && user.role === "Director" && (
                                    <Button
                                        className="bg-indigo-600 text-white hover:bg-indigo-700"
                                        onClick={handleDownloadPO}
                                    >
                                        <Download size={16} className="mr-2" /> Download PO
                                    </Button>
                                )}
                            </>
                        )}
                    </CardContent>
                </Card>






            )}
           

        </div>
    );
};

export default RequestDetails;
