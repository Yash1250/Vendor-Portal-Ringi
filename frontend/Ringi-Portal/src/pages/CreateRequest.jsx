// import { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import axiosInstance from "../utils/axiosInstanse";
// import { API_PATHS } from "../utils/apiPaths";

// import { Button } from "../components/ui/button";
// import { Input } from "../components/ui/input";
// import { Label } from "../components/ui/label";
// import { Textarea } from "../components/ui/textarea";
// import {
//     Select,
//     SelectContent,
//     SelectItem,
//     SelectTrigger,
//     SelectValue,
// } from "../components/ui/select";

// import {
//     Card,
//     CardContent,
//     CardDescription,
//     CardHeader,
//     CardTitle,
// } from "../components/ui/card";

// import { toast } from "sonner";
// import { FileText } from "lucide-react";

// const CreateRequest = () => {
//     const navigate = useNavigate();
//     const [vendors, setVendors] = useState([]);

//     const [formData, setFormData] = useState({
//         vendor_id: "",
//         title: "",
//         description: "",
//         amount: "",
//     });

//     const [files, setFiles] = useState([]);
//     const [loading, setLoading] = useState(false);

//     useEffect(() => {
//         const fetchVendors = async () => {
//             try {
//                 const response = await axiosInstance.get(API_PATHS.VENDORS.LIST);
//                 setVendors(response.data);
//             } catch (error) {
//                 toast.error("Failed to load vendors");
//             }
//         };
//         fetchVendors();
//     }, []);

//     const handleSubmit = async (e) => {
//         e.preventDefault();
//         setLoading(true);

//         try {
//             const formDataToSend = new FormData();
//             Object.keys(formData).forEach((key) =>
//                 formDataToSend.append(key, formData[key])
//             );
//             files.forEach((file) => formDataToSend.append("files", file));

//             await axiosInstance.post(API_PATHS.REQUESTS.CREATE, formDataToSend, {
//                 headers: { "Content-Type": "multipart/form-data" },
//             });

//             toast.success("Vendor selection request created!");
//             navigate("/requests/list");
//         } catch (error) {
//             toast.error(error.response?.data?.message || "Failed to create request");
//         } finally {
//             setLoading(false);
//         }
//     };

//     return (
//         <div className="max-w-3xl mx-auto animate-fade-in">
//             <Card className="bg-white shadow-sm hover:shadow-md rounded-2xl transition-all border-0">
//                 <CardHeader>
//                     <div className="flex items-center gap-3">
//                         <div className="p-3 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-xl shadow-sm">
//                             <FileText className="text-white" size={24} />
//                         </div>
//                         <div>
//                             <CardTitle className="text-2xl font-semibold text-slate-800">
//                                 Create Vendor Selection Request
//                             </CardTitle>
//                             <CardDescription className="text-slate-500">
//                                 Submit a new vendor selection request for approval
//                             </CardDescription>
//                         </div>
//                     </div>
//                 </CardHeader>

//                 <CardContent>
//                     <form onSubmit={handleSubmit} className="space-y-5">

//                         <div className="space-y-2">
//                             <Label>Select Vendor *</Label>
//                             <Select
//                                 value={formData.vendor_id}
//                                 onValueChange={(val) => setFormData({ ...formData, vendor_id: val })}
//                                 required
//                             >
//                                 <SelectTrigger className="shadow-sm rounded-lg bg-white border border-slate-200">
//                                     <SelectValue placeholder="Choose a vendor" />
//                                 </SelectTrigger>

//                                 <SelectContent className="bg-white shadow-md border border-slate-200 rounded-lg">
//                                     {vendors.map((vendor) => (
//                                         <SelectItem
//                                             key={vendor._id}
//                                             value={vendor._id}
//                                             className="hover:bg-slate-100 cursor-pointer"
//                                         >
//                                             {vendor.name} - {vendor.category}
//                                         </SelectItem>
//                                     ))}
//                                 </SelectContent>
//                             </Select>
//                         </div>

//                         <div className="space-y-2">
//                             <Label>Request Title *</Label>
//                             <Input
//                                 className="bg-white shadow-sm rounded-lg"
//                                 placeholder="Short title"
//                                 value={formData.title}
//                                 onChange={(e) => setFormData({ ...formData, title: e.target.value })}
//                                 required
//                             />
//                         </div>

//                         <div className="space-y-2">
//                             <Label>Description *</Label>
//                             <Textarea
//                                 className="bg-white shadow-sm rounded-lg"
//                                 rows={4}
//                                 placeholder="Detailed request explanation"
//                                 value={formData.description}
//                                 onChange={(e) =>
//                                     setFormData({ ...formData, description: e.target.value })
//                                 }
//                                 required
//                             />
//                         </div>

//                         <div className="space-y-2">
//                             <Label>Amount (₹) *</Label>
//                             <Input
//                                 className="bg-white shadow-sm rounded-lg"
//                                 type="number"
//                                 placeholder="0.00"
//                                 value={formData.amount}
//                                 onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
//                                 required
//                             />
//                         </div>

//                         <div className="space-y-2">
//                             <Label>Attachments (Optional)</Label>
//                             <Input
//                                 className="bg-white shadow-sm rounded-lg"
//                                 type="file"
//                                 multiple
//                                 onChange={(e) => setFiles(Array.from(e.target.files))}
//                             />
//                         </div>

//                         <div className="flex gap-3 pt-3">
//                             <Button
//                                 type="submit"
//                                 className="flex-1 bg-gradient-to-r from-indigo-500 to-purple-500 shadow-md hover:shadow-lg"
//                                 disabled={loading || !formData.vendor_id}
//                             >
//                                 {loading ? "Creating..." : "Submit Request"}
//                             </Button>

//                             <Button type="button" variant="outline" onClick={() => navigate("/requests/list")}>
//                                 Cancel
//                             </Button>
//                         </div>
//                     </form>
//                 </CardContent>
//             </Card>
//         </div>
//     );
// };

// export default CreateRequest;



// import React, { useContext, useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import axiosInstance from "../utils/axiosInstanse";
// import { API_PATHS } from "../utils/apiPaths";

// import { Button } from "../components/ui/button";
// import { Input } from "../components/ui/input";
// import { Label } from "../components/ui/label";
// import { Textarea } from "../components/ui/textarea";

// import {
//     Select,
//     SelectTrigger,
//     SelectContent,
//     SelectItem,
//     SelectValue
// } from "../components/ui/select";

// import {
//     Card,
//     CardHeader,
//     CardTitle,
//     CardContent,
//     CardDescription
// } from "../components/ui/card";

// import { UserContext } from "../context/UserContext";
// import { toast } from "sonner";
// import AddVendorModal from "./AddVendorModal";

// // STATIC DATA
// const STATIC_BUSINESS_UNITS = [
//     "1000 - Napino Auto & Electronics",
//     "2000 - Napino Tech",
//     "3000 - Napino India"
// ];

// const STATIC_PLANTS = [
//     "1001 - IMT Manesar, Sector-3",
//     "1002 - Plant B",
//     "1003 - Plant C"
// ];

// const STATIC_DEPTS = ["Information Technology", "Procurement", "Finance"];
// const STATIC_APPROVAL_CATEGORIES = ["Capex", "Opex", "Others"];

// const CreateRequest = () => {
//     const navigate = useNavigate();
//     const { user } = useContext(UserContext);

//     const [formData, setFormData] = useState({
//         initiator_name: user?.fullName || "",
//         initiation_date: new Date().toISOString().slice(0, 10),

//         approval_justification: "",
//         business_unit: "",
//         plants: [],
//         initiator_dept: "",
//         concerned_dept: "",
//         approval_category: "",
//         amount: "",
//         document_enclosed_summary: ""
//     });

//     const [files, setFiles] = useState([]);
//     const [vendorEntries, setVendorEntries] = useState([]);
//     const [vendorFiles, setVendorFiles] = useState({});
//     const [showAddVendor, setShowAddVendor] = useState(false);
//     const [loading, setLoading] = useState(false);

//     useEffect(() => {
//         if (user?.fullName && formData.initiator_name !== user.fullName) {
//             setFormData(prev => ({ ...prev, initiator_name: user.fullName }));
//         }
//     }, [user]);

//     const addVendor = (vendorObj, quoteFile) => {
//         setVendorEntries(prev => [...prev, vendorObj]);
//         setVendorFiles(prev => ({
//             ...prev,
//             [vendorEntries.length]: quoteFile
//         }));
//     };

//     const removeVendor = (idx) => {
//         setVendorEntries(prev => prev.filter((_, i) => i !== idx));

//         const updated = {};
//         Object.keys(vendorFiles).forEach(k => {
//             const num = Number(k);
//             if (num < idx) updated[num] = vendorFiles[num];
//             if (num > idx) updated[num - 1] = vendorFiles[num];
//         });

//         setVendorFiles(updated);
//     };

//     const updateField = (key, value) =>
//         setFormData(prev => ({ ...prev, [key]: value }));

//     const handleSubmit = async (e) => {
//         e.preventDefault();
//         setLoading(true);
//         try {
//             const fd = new FormData();

//             // Simple fields
//             Object.keys(formData).forEach((key) =>
//                 fd.append(key, formData[key])
//             );

//             fd.set("plants", JSON.stringify(formData.plants));
//             fd.set("vendor_summary", JSON.stringify(vendorEntries));

//             // General files
//             files.forEach((f) => fd.append("files", f));

//             // Vendor-specific quotation files
//             Object.keys(vendorFiles).forEach((idx) => {
//                 const file = vendorFiles[idx];
//                 if (file) fd.append(`quotation_vendor_${idx}`, file);
//             });

//             await axiosInstance.post(API_PATHS.REQUESTS.CREATE, fd, {
//                 headers: { "Content-Type": "multipart/form-data" }
//             });

//             toast.success("Request created successfully");
//             navigate("/requests/list");
//         } catch (err) {
//             toast.error(err.response?.data?.message || "Failed to create request");
//         } finally {
//             setLoading(false);
//         }
//     };

//     return (
//         <div className="max-w-5xl mx-auto p-6">
//             <Card className="rounded-xl shadow-sm border border-slate-200 bg-white">
//                 <CardHeader>
//                     <CardTitle className="text-2xl">Create Vendor Selection Request</CardTitle>
//                     <CardDescription>
//                         Fill the details and attach vendor quotations.
//                     </CardDescription>
//                 </CardHeader>

//                 <CardContent>
//                     <form onSubmit={handleSubmit} className="space-y-6">

//                         {/* --- TOP ROW --- */}
//                         <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//                             <div>
//                                 <Label>Initiator</Label>
//                                 <Input
//                                     value={formData.initiator_name}
//                                     readOnly
//                                     className="bg-slate-100 border-slate-200"
//                                 />
//                             </div>

//                             <div>
//                                 <Label>Initiation Date</Label>
//                                 <Input
//                                     value={formData.initiation_date}
//                                     readOnly
//                                     className="bg-slate-100 border-slate-200"
//                                 />
//                             </div>

//                             <div>
//                                 <Label>Amount (₹)</Label>
//                                 <Input
//                                     type="number"
//                                     value={formData.amount}
//                                     onChange={(e) => updateField("amount", e.target.value)}
//                                     className="focus:ring-2 focus:ring-indigo-300 border-slate-300"
//                                     placeholder="Enter amount"
//                                 />
//                             </div>
//                         </div>

//                         {/* --- JUSTIFICATION --- */}
//                         <div>
//                             <Label>Approval Justification</Label>
//                             <Textarea
//                                 rows={4}
//                                 value={formData.approval_justification}
//                                 onChange={(e) =>
//                                     updateField("approval_justification", e.target.value)
//                                 }
//                                 className="focus:ring-2 focus:ring-indigo-300 border-slate-300"
//                                 placeholder="Explain why this request is needed"
//                                 required
//                             />
//                         </div>

//                         {/* --- BUSINESS ROW --- */}
//                         <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

//                             <div>
//                                 <Label>Business Unit</Label>
//                                 <Select
//                                     value={formData.business_unit}
//                                     onValueChange={(v) => updateField("business_unit", v)}
//                                 >
//                                     <SelectTrigger className="bg-white border-slate-300 hover:border-slate-400">
//                                         <SelectValue placeholder="Choose Business Unit" />
//                                     </SelectTrigger>

//                                     <SelectContent className="bg-white border border-slate-200 shadow-md">
//                                         {STATIC_BUSINESS_UNITS.map((b, i) => (
//                                             <SelectItem
//                                                 key={i}
//                                                 value={b}
//                                                 className="hover:bg-slate-100"
//                                             >
//                                                 {b}
//                                             </SelectItem>
//                                         ))}
//                                     </SelectContent>
//                                 </Select>
//                             </div>

//                             <div>
//                                 <Label>Plants</Label>
//                                 <Select
//                                     value={formData.plants[0] || ""}
//                                     onValueChange={(v) => updateField("plants", [v])}
//                                 >
//                                     <SelectTrigger className="bg-white border-slate-300 hover:border-slate-400">
//                                         <SelectValue placeholder="Choose Plant" />
//                                     </SelectTrigger>

//                                     <SelectContent className="bg-white border border-slate-200 shadow-md">
//                                         {STATIC_PLANTS.map((p, i) => (
//                                             <SelectItem
//                                                 key={i}
//                                                 value={p}
//                                                 className="hover:bg-slate-100"
//                                             >
//                                                 {p}
//                                             </SelectItem>
//                                         ))}
//                                     </SelectContent>
//                                 </Select>
//                             </div>

//                             <div>
//                                 <Label>Initiator Department</Label>
//                                 <Select
//                                     value={formData.initiator_dept}
//                                     onValueChange={(v) => updateField("initiator_dept", v)}
//                                 >
//                                     <SelectTrigger className="bg-white border-slate-300 hover:border-slate-400">
//                                         <SelectValue placeholder="Choose Department" />
//                                     </SelectTrigger>

//                                     <SelectContent className="bg-white border border-slate-200 shadow-md">
//                                         {STATIC_DEPTS.map((d, i) => (
//                                             <SelectItem
//                                                 key={i}
//                                                 value={d}
//                                                 className="hover:bg-slate-100"
//                                             >
//                                                 {d}
//                                             </SelectItem>
//                                         ))}
//                                     </SelectContent>
//                                 </Select>
//                             </div>
//                         </div>

//                         {/* --- CONCERNED + CATEGORY + FILE --- */}
//                         <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

//                             <div>
//                                 <Label>Concerned Department</Label>
//                                 <Select
//                                     value={formData.concerned_dept}
//                                     onValueChange={(v) => updateField("concerned_dept", v)}
//                                 >
//                                     <SelectTrigger className="bg-white border-slate-300 hover:border-slate-400">
//                                         <SelectValue placeholder="Choose Department" />
//                                     </SelectTrigger>

//                                     <SelectContent className="bg-white border border-slate-200 shadow-md">
//                                         {STATIC_DEPTS.map((d, i) => (
//                                             <SelectItem key={i} value={d} className="hover:bg-slate-100">
//                                                 {d}
//                                             </SelectItem>
//                                         ))}
//                                     </SelectContent>
//                                 </Select>
//                             </div>

//                             <div>
//                                 <Label>Approval Category</Label>
//                                 <Select
//                                     value={formData.approval_category}
//                                     onValueChange={(v) => updateField("approval_category", v)}
//                                 >
//                                     <SelectTrigger className="bg-white border-slate-300 hover:border-slate-400">
//                                         <SelectValue placeholder="Select Category" />
//                                     </SelectTrigger>

//                                     <SelectContent className="bg-white border-slate-200 shadow-md">
//                                         {STATIC_APPROVAL_CATEGORIES.map((c, i) => (
//                                             <SelectItem key={i} value={c} className="hover:bg-slate-100">
//                                                 {c}
//                                             </SelectItem>
//                                         ))}
//                                     </SelectContent>
//                                 </Select>
//                             </div>

//                             <div>
//                                 <Label>Attach Working Sheet</Label>
//                                 <Input
//                                     type="file"
//                                     multiple
//                                     className="border-slate-300 bg-white hover:border-slate-400 cursor-pointer"
//                                     onChange={(e) => setFiles(Array.from(e.target.files))}
//                                 />
//                             </div>
//                         </div>

//                         {/* --- DOC SUMMARY --- */}
//                         <div>
//                             <Label>Document Enclosed Summary</Label>
//                             <Textarea
//                                 rows={3}
//                                 value={formData.document_enclosed_summary}
//                                 onChange={(e) =>
//                                     updateField("document_enclosed_summary", e.target.value)
//                                 }
//                                 className="focus:ring-2 focus:ring-indigo-300 border-slate-300"
//                                 placeholder="Describe the enclosed documents"
//                             />
//                         </div>

//                         {/* --- VENDOR SUMMARY TABLE --- */}
//                         <div className="space-y-3">
//                             <div className="flex justify-between items-center">
//                                 <h3 className="text-lg font-semibold">Vendor Summary</h3>

//                                 <Button
//                                     onClick={() => setShowAddVendor(true)}
//                                     className="bg-indigo-600 text-white hover:bg-indigo-700"
//                                 >
//                                     + Add Vendor
//                                 </Button>
//                             </div>

//                             <Card className="border border-slate-200 bg-white shadow-xs">
//                                 <CardContent className="p-0">
//                                     {vendorEntries.length === 0 ? (
//                                         <p className="p-4 text-slate-500">
//                                             No vendors added yet.
//                                         </p>
//                                     ) : (
//                                         <div className="overflow-x-auto">
//                                             <table className="min-w-full text-sm">
//                                                 <thead>
//                                                     <tr className="bg-slate-100 border-b border-slate-200">
//                                                         <th className="px-3 py-2 text-left">Vendor</th>
//                                                         <th className="px-3 py-2">Type</th>
//                                                         <th className="px-3 py-2">Code</th>
//                                                         <th className="px-3 py-2">Email</th>
//                                                         <th className="px-3 py-2">City</th>
//                                                         <th className="px-3 py-2">Country</th>
//                                                         <th className="px-3 py-2">Preferred</th>
//                                                         <th className="px-3 py-2">SOB %</th>
//                                                         <th className="px-3 py-2">Action</th>
//                                                     </tr>
//                                                 </thead>

//                                                 <tbody>
//                                                     {vendorEntries.map((v, idx) => (
//                                                         <tr
//                                                             key={idx}
//                                                             className="border-b hover:bg-slate-50 transition-all"
//                                                         >
//                                                             <td className="px-3 py-2">{v.vendor_name}</td>
//                                                             <td className="px-3 py-2">{v.vendor_type}</td>
//                                                             <td className="px-3 py-2">{v.vendor_sap_code}</td>
//                                                             <td className="px-3 py-2">{v.email}</td>
//                                                             <td className="px-3 py-2">{v.city}</td>
//                                                             <td className="px-3 py-2">{v.country}</td>
//                                                             <td className="px-3 py-2">
//                                                                 {v.preferred_vendor ? "Yes" : "No"}
//                                                             </td>
//                                                             <td className="px-3 py-2">{v.sob_percentage}</td>
//                                                             <td className="px-3 py-2">
//                                                                 <Button
//                                                                     variant="destructive"
//                                                                     size="sm"
//                                                                     onClick={() => removeVendor(idx)}
//                                                                 >
//                                                                     Remove
//                                                                 </Button>
//                                                             </td>
//                                                         </tr>
//                                                     ))}
//                                                 </tbody>
//                                             </table>
//                                         </div>
//                                     )}
//                                 </CardContent>
//                             </Card>
//                         </div>

//                         {/* --- ACTION BUTTONS --- */}
//                         <div className="flex justify-end gap-3 pt-3">
//                             <Button
//                                 type="submit"
//                                 className="bg-indigo-600 text-white hover:bg-indigo-700"
//                                 disabled={loading}
//                             >
//                                 {loading ? "Submitting..." : "Submit Request"}
//                             </Button>

//                             <Button
//                                 variant="outline"
//                                 className="hover:bg-slate-100"
//                                 onClick={() => navigate("/requests/list")}
//                             >
//                                 Cancel
//                             </Button>
//                         </div>
//                     </form>
//                 </CardContent>
//             </Card>

//             {/* Vendor Modal */}
//             <AddVendorModal
//                 open={showAddVendor}
//                 onClose={() => setShowAddVendor(false)}
//                 onAdd={(v, f) => addVendor(v, f)}
//             />
//         </div>
//     );
// };

// export default CreateRequest;



// src/pages/CreateRequest.jsx
// src/pages/CreateRequest.jsx
// src/pages/CreateRequest.jsx
import React, { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../utils/axiosInstanse";
import { API_PATHS, BASE_URL } from "../utils/apiPaths";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import {
    Select,
    SelectTrigger,
    SelectContent,
    SelectItem,
    SelectValue
} from "../components/ui/select";
import {
    Card,
    CardHeader,
    CardTitle,
    CardContent,
    CardDescription
} from "../components/ui/card";
import { UserContext } from "../context/UserContext";
import { toast } from "sonner";
import AddVendorModal from "./AddVendorModal";

const STATIC_BUSINESS_UNITS = [
    "Yamazen Machinery & Tools India Private Limited"
];

const STATIC_PLANTS = [
    "Yamazen - Gurugram",
    "Yamazen - Ahmedabad",
    "Yamazen - Pune",
    "Yamazen - Bengaluru",
    "Yamazen - Chennai"
];
const PURPOSE_OPTIONS = [
    "Purchase New Equipment",
    "Purchase for replacement",
    "Repair",
    "Utilization",
    "Return to company"
];

const USAGE_OPTIONS = ["Own company", "Use Others"];

const USER_OPTIONS = [
    "Individual Employee Use",
    "Others",
    "Office use"
];

const EQUIPMENT_CATEGORY_OPTIONS = [
    "Laptop PC",
    "Desktop",
    "Mobile",
    "Tablet"
];


const STATIC_DEPTS = ["Information Technology", "Procurement", "Finance"];
const STATIC_APPROVAL_CATEGORIES = ["Capex", "Opex", "Others"];

const CreateRequest = () => {
    const navigate = useNavigate();
    const { user } = useContext(UserContext);

    const [formData, setFormData] = useState({
        initiator_name: user?.fullName || "",
        initiation_date: new Date().toISOString().slice(0, 10),
        approval_justification: "",
        business_unit: "",
        plants: [],
        initiator_dept: "",
        concerned_dept: "",
        approval_category: "",
        amount: "",
        document_enclosed_summary: "",
        overall_purpose_of_application: "",
        overall_usage_of_equipment: "",
        overall_user_of_equipment: "",
        overall_equipment_category: ""
    });

    const [files, setFiles] = useState([]); // new general files
    const [vendorEntries, setVendorEntries] = useState([]); // list of vendor objects
    const [vendorFiles, setVendorFiles] = useState({}); // idx -> File (for newly added vendors)
    const [showAddVendor, setShowAddVendor] = useState(false);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (user?.fullName && formData.initiator_name !== user.fullName) {
            setFormData(prev => ({ ...prev, initiator_name: user.fullName }));
        }
        // eslint-disable-next-line
    }, [user]);

    const addVendor = (vendorObj, quoteFile) => {
        setVendorEntries(prev => {
            const newArr = [...prev, vendorObj];
            if (quoteFile) {
                setVendorFiles(prevFiles => ({ ...prevFiles, [newArr.length - 1]: quoteFile }));
            }
            return newArr;
        });
    };

    const removeVendor = (idx) => {
        setVendorEntries(prev => prev.filter((_, i) => i !== idx));
        setVendorFiles(prev => {
            const updated = {};
            Object.keys(prev).forEach(k => {
                const num = Number(k);
                if (num < idx) updated[num] = prev[k];
                if (num > idx) updated[num - 1] = prev[k];
            });
            return updated;
        });
    };

    const updateField = (key, value) =>
        setFormData(prev => ({ ...prev, [key]: value }));

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const fd = new FormData();

            fd.append("initiator_name", formData.initiator_name);
            fd.append("initiation_date", formData.initiation_date);
            fd.append("approval_justification", formData.approval_justification || "");
            fd.append("business_unit", formData.business_unit || "");
            fd.append("initiator_dept", formData.initiator_dept || "");
            fd.append("concerned_dept", formData.concerned_dept || "");
            fd.append("approval_category", formData.approval_category || "");
            fd.append("amount", formData.amount || "");
            fd.append("document_enclosed_summary", formData.document_enclosed_summary || "");
            fd.append("plants", JSON.stringify(formData.plants || []));
            fd.append("overall_purpose_of_application", formData.overall_purpose_of_application || "");
            fd.append("overall_usage_of_equipment", formData.overall_usage_of_equipment || "");
            fd.append("overall_user_of_equipment", formData.overall_user_of_equipment || "");
            fd.append("overall_equipment_category", formData.overall_equipment_category || "");


            // vendor_summary: include vendor entries (quotation_doc null for new ones until backend returns)
            const vendorSummaryPayload = vendorEntries.map((v) => ({
                vendor_id: v.vendor_id || "",
                vendor_name: v.vendor_name || "",
                vendor_sap_code: v.vendor_sap_code || "",
                vendor_type: v.vendor_type || "",
                email: v.email || "",
                address: v.address || "",
                city: v.city || "",
                region: v.region || "",
                country: v.country || "",
                sob_percentage: v.sob_percentage || null,
                preferred_vendor: !!v.preferred_vendor,
                initial_cost: v.initial_cost || null,
                final_supplier_cost: v.final_supplier_cost || null,
                reason_for_selection: v.reason_for_selection || "",
                quotation_doc: null
            }));
            fd.append("vendor_summary", JSON.stringify(vendorSummaryPayload));

            // general files
            files.forEach(f => fd.append("files", f));

            // vendor specific files (only those user uploaded in this session)
            Object.keys(vendorFiles).forEach(idx => {
                const file = vendorFiles[idx];
                if (file) fd.append(`quotation_vendor_${idx}`, file);
            });

            await axiosInstance.post(API_PATHS.REQUESTS.CREATE, fd, {
                headers: { "Content-Type": "multipart/form-data" }
            });

            toast.success("Request created");
            navigate("/requests/list");
        } catch (err) {
            console.error("Create request error:", err);
            toast.error(err.response?.data?.message || "Failed to create request");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-5xl mx-auto p-6">
            <Card className="rounded-xl shadow-sm border border-slate-200 bg-white">
                <CardHeader>
                    <CardTitle className="text-2xl">Create Vendor Selection Request</CardTitle>
                    <CardDescription>
                        Fill the details and attach vendor quotations.
                    </CardDescription>
                </CardHeader>

                <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-6">

                        {/* Top row */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <Label>Initiator</Label>
                                <Input
                                    value={formData.initiator_name}
                                    readOnly
                                    className="bg-slate-100"
                                />
                            </div>

                            <div>
                                <Label>Initiation Date</Label>
                                <Input
                                    value={formData.initiation_date}
                                    readOnly
                                    className="bg-slate-100"
                                />
                            </div>

                            {/* <div>
                                <Label>Amount (₹)</Label>
                                <Input
                                    type="number"
                                    value={formData.amount}
                                    onChange={e => updateField("amount", e.target.value)}
                                />
                            </div> */}
                        </div>
                        <h3 className="text-lg font-semibold mt-6 mb-2">Overall Information</h3>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                            <div>
                                <Label>Purpose of Application</Label>
                                <Select
                                    value={formData.overall_purpose_of_application}
                                    onValueChange={(v) => updateField("overall_purpose_of_application", v)}
                                >
                                    <SelectTrigger className="bg-white border border-slate-300">
                                        <SelectValue placeholder="Select purpose" />
                                    </SelectTrigger>
                                    <SelectContent className="bg-white">
                                        {PURPOSE_OPTIONS.map((opt, idx) => (
                                            <SelectItem className="bg-white" key={idx} value={opt}>
                                                {opt}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>

                            <div>
                                <Label>Usage of the Equipment</Label>
                                <Select
                                    value={formData.overall_usage_of_equipment}
                                    onValueChange={(v) => updateField("overall_usage_of_equipment", v)}
                                >
                                    <SelectTrigger className="bg-white border border-slate-300">
                                        <SelectValue placeholder="Select usage" />
                                    </SelectTrigger>
                                    <SelectContent className="bg-white">
                                        {USAGE_OPTIONS.map((opt, idx) => (
                                            <SelectItem className="bg-white" key={idx} value={opt}>
                                                {opt}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>

                            <div>
                                <Label>User of the Equipment</Label>
                                <Select
                                    value={formData.overall_user_of_equipment}
                                    onValueChange={(v) => updateField("overall_user_of_equipment", v)}
                                >
                                    <SelectTrigger className="bg-white border border-slate-300">
                                        <SelectValue placeholder="Select user" />
                                    </SelectTrigger>
                                    <SelectContent className="bg-white">
                                        {USER_OPTIONS.map((opt, idx) => (
                                            <SelectItem className="bg-white" key={idx} value={opt}>
                                                {opt}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>

                            <div>
                                <Label>Equipment Category</Label>
                                <Select
                                    value={formData.overall_equipment_category}
                                    onValueChange={(v) => updateField("overall_equipment_category", v)}
                                >
                                    <SelectTrigger className="bg-white border border-slate-300">
                                        <SelectValue placeholder="Select equipment type" />
                                    </SelectTrigger>
                                    <SelectContent className="bg-white">
                                        {EQUIPMENT_CATEGORY_OPTIONS.map((opt, idx) => (
                                            <SelectItem className="bg-white" key={idx} value={opt}>
                                                {opt}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>

                        </div>


                        {/* Justification */}
                        <div>
                            <Label>Approval Justification</Label>
                            <Textarea
                                rows={4}
                                value={formData.approval_justification}
                                onChange={(e) =>
                                    updateField("approval_justification", e.target.value)
                                }
                                required
                            />
                        </div>

                        {/* Business unit, plants, dept */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div>
                                <Label>Business Unit</Label>
                                <Select
                                    value={formData.business_unit}
                                    onValueChange={(v) =>
                                        updateField("business_unit", v)
                                    }
                                >
                                    <SelectTrigger className="bg-white border border-slate-300">
                                        <SelectValue placeholder="Choose Business Unit" />
                                    </SelectTrigger>
                                    <SelectContent className="bg-white">
                                        {STATIC_BUSINESS_UNITS.map((b, i) => (
                                            <SelectItem key={i} value={b}>
                                                {b}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>

                            <div>
                                <Label>Branch</Label>
                                <Select
                                    value={formData.plants[0] || ""}
                                    onValueChange={(v) => updateField("plants", [v])}
                                >
                                    <SelectTrigger className="bg-white border border-slate-300">
                                        <SelectValue placeholder="Choose Branch" />
                                    </SelectTrigger>
                                    <SelectContent className="bg-white">
                                        {STATIC_PLANTS.map((p, i) => (
                                            <SelectItem key={i} value={p}>
                                                {p}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>

                            <div>
                                <Label>Initiator Department</Label>
                                <Select
                                    value={formData.initiator_dept}
                                    onValueChange={(v) =>
                                        updateField("initiator_dept", v)
                                    }
                                >
                                    <SelectTrigger className="bg-white border border-slate-300">
                                        <SelectValue placeholder="Choose Department" />
                                    </SelectTrigger>
                                    <SelectContent className="bg-white">
                                        {STATIC_DEPTS.map((d, i) => (
                                            <SelectItem key={i} value={d}>
                                                {d}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>

                        {/* Concerned dept + approval */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div>
                                <Label>Concerned Department</Label>
                                <Select
                                    value={formData.concerned_dept}
                                    onValueChange={(v) =>
                                        updateField("concerned_dept", v)
                                    }
                                >
                                    <SelectTrigger className="bg-white border border-slate-300">
                                        <SelectValue placeholder="Choose Department" />
                                    </SelectTrigger>
                                    <SelectContent className="bg-white">
                                        {STATIC_DEPTS.map((d, i) => (
                                            <SelectItem key={i} value={d}>
                                                {d}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>

                            <div>
                                <Label>Approval Category</Label>
                                <Select
                                    value={formData.approval_category}
                                    onValueChange={(v) =>
                                        updateField("approval_category", v)
                                    }
                                >
                                    <SelectTrigger className="bg-white border border-slate-300">
                                        <SelectValue placeholder="Select Category" />
                                    </SelectTrigger>
                                    <SelectContent className="bg-white">
                                        {STATIC_APPROVAL_CATEGORIES.map((c, i) => (
                                            <SelectItem key={i} value={c}>
                                                {c}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>

                            <div>
                                <Label>Attach Working Sheet</Label>
                                <input
                                    type="file"
                                    multiple
                                    onChange={(e) =>
                                        setFiles(Array.from(e.target.files))
                                    }
                                    className="cursor-pointer"
                                />
                            </div>
                        </div>

                        <div>
                            <Label>Document Enclosed Summary</Label>
                            <Textarea
                                rows={3}
                                value={formData.document_enclosed_summary}
                                onChange={(e) =>
                                    updateField(
                                        "document_enclosed_summary",
                                        e.target.value
                                    )
                                }
                            />
                        </div>

                        {/* Vendor Summary */}
                        <div className="space-y-3">
                            <div className="flex justify-between items-center">
                                <h3 className="text-lg font-semibold">Vendor Summary</h3>

                                <Button
                                    type="button"
                                    onClick={() => setShowAddVendor(true)}
                                    className="bg-green-600 text-white hover:bg-green-700"
                                >
                                    Add Vendor
                                </Button>
                            </div>

                            <div className="border rounded-md p-3 bg-white">
                                {vendorEntries.length === 0 ? (
                                    <p className="text-gray-500">No vendors added yet.</p>
                                ) : (
                                    <div className="overflow-x-auto">
                                        <table className="min-w-full text-sm">
                                            <thead>
                                                <tr className="bg-slate-100 text-left">
                                                    <th className="px-3 py-2">Vendor</th>
                                                    <th className="px-3 py-2">Type</th>
                                                    <th className="px-3 py-2">Code</th>
                                                    <th className="px-3 py-2">Email</th>
                                                    <th className="px-3 py-2">City</th>
                                                    <th className="px-3 py-2">Country</th>
                                                    <th className="px-3 py-2">Preferred</th>
                                                    <th className="px-3 py-2">SOB %</th>
                                                    <th className="px-3 py-2">Quotation</th>
                                                    <th className="px-3 py-2">Action</th>
                                                </tr>
                                            </thead>

                                            <tbody>
                                                {vendorEntries.map((v, idx) => (
                                                    <tr key={idx} className="border-b hover:bg-slate-50 transition-all">
                                                        <td className="px-3 py-2">{v.vendor_name}</td>
                                                        <td className="px-3 py-2">{v.vendor_type}</td>
                                                        <td className="px-3 py-2">{v.vendor_sap_code}</td>
                                                        <td className="px-3 py-2">{v.email}</td>
                                                        <td className="px-3 py-2">{v.city}</td>
                                                        <td className="px-3 py-2">{v.country}</td>
                                                        <td className="px-3 py-2">{v.preferred_vendor ? "Yes" : "No"}</td>
                                                        <td className="px-3 py-2">{v.sob_percentage}</td>

                                                        <td className="px-3 py-2">
                                                            {vendorFiles[idx] ? (
                                                                <a
                                                                    href={URL.createObjectURL(vendorFiles[idx])}
                                                                    target="_blank"
                                                                    rel="noopener noreferrer"
                                                                >
                                                                    <Button type="button" size="sm" variant="outline">
                                                                        View Quotation
                                                                    </Button>
                                                                </a>
                                                            ) : v.quotation_doc ? (
                                                                <a
                                                                    href={`${BASE_URL}${v.quotation_doc}`}
                                                                    target="_blank"
                                                                    rel="noopener noreferrer"
                                                                >
                                                                    <Button type="button" size="sm" variant="outline">
                                                                        View
                                                                    </Button>
                                                                </a>
                                                            ) : (
                                                                <span className="text-slate-400">—</span>
                                                            )}
                                                        </td>

                                                        <td className="px-3 py-2">
                                                            <Button
                                                                type="button"
                                                                variant="destructive"
                                                                size="sm"
                                                                onClick={() => removeVendor(idx)}
                                                            >
                                                                Remove
                                                            </Button>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>

                                        </table>
                                    </div>
                                )}
                            </div>
                        </div>
                        <Card className="mt-8 rounded-xl border border-slate-300">
                            <CardHeader>
                                <CardTitle>Approval Level Matrix (ALM)</CardTitle>
                                <CardDescription>
                                    Approver’s based on the approval matrix for this request
                                </CardDescription>
                            </CardHeader>

                            <CardContent>
                                <table className="min-w-full text-sm border rounded-md overflow-hidden">
                                    <thead>
                                        <tr className="bg-slate-100 text-left">
                                            <th className="px-3 py-2 border">Sr. No</th>
                                            <th className="px-3 py-2 border">Level</th>
                                            <th className="px-3 py-2 border">Access</th>
                                        </tr>
                                    </thead>

                                    <tbody>
                                        <tr>
                                            <td className="px-3 py-2 border">1</td>
                                            <td className="px-3 py-2 border">L1</td>
                                            <td className="px-3 py-2 border">Approver</td>
                                        </tr>
                                        <tr>
                                            <td className="px-3 py-2 border">2</td>
                                            <td className="px-3 py-2 border">L2</td>
                                            <td className="px-3 py-2 border">Approver</td>
                                        </tr>
                                        <tr>
                                            <td className="px-3 py-2 border">3</td>
                                            <td className="px-3 py-2 border">Director</td>
                                            <td className="px-3 py-2 border">Approver</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </CardContent>
                        </Card>
                        <div className="flex justify-end gap-3">
                            <Button
                                type="submit"
                                className="bg-indigo-600 text-white hover:bg-indigo-700"
                                disabled={loading}
                            >
                                {loading ? "Submitting..." : "Submit Request"}
                            </Button>

                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => navigate("/requests/list")}
                            >
                                Cancel
                            </Button>
                        </div>
                    </form>
                </CardContent>
            </Card>

            <AddVendorModal
                open={showAddVendor}
                onClose={() => setShowAddVendor(false)}
                onAdd={(v, f) => addVendor(v, f)}
                 vendorEntries={vendorEntries}   // <-- add this

            />
        </div>
    );
};

export default CreateRequest;

