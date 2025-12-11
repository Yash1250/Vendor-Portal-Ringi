
// import React, { useEffect, useState } from "react";
// import { useNavigate, useParams } from "react-router-dom";
// import axiosInstance from "../utils/axiosInstanse";
// import { API_PATHS, BASE_URL } from "../utils/apiPaths";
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
// import { toast } from "sonner";
// import AddVendorModal from "./AddVendorModal";

// // Static dropdown values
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

// const EditRequest = () => {
//     const navigate = useNavigate();
//     const { id } = useParams();

//     const [initialLoading, setInitialLoading] = useState(true);
//     const [loading, setLoading] = useState(false);

//     const [formData, setFormData] = useState({
//         initiator_name: "",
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
//     const [vendorFiles, setVendorFiles] = useState({}); // newly uploaded files
//     const [vendorFilesExisting, setVendorFilesExisting] = useState({}); // existing files from DB
//     const [showAddVendor, setShowAddVendor] = useState(false);

//     // -----------------------------------------------
//     // LOAD REQUEST
//     // -----------------------------------------------
//     useEffect(() => {
//         if (!id) return setInitialLoading(false);

//         (async () => {
//             try {
//                 const res = await axiosInstance.get(API_PATHS.REQUESTS.DETAILS(id));
//                 const req = res.data;

//                 setFormData({
//                     initiator_name: req.initiator_name || "",
//                     initiation_date: req.initiation_date
//                         ? new Date(req.initiation_date).toISOString().slice(0, 10)
//                         : "",
//                     approval_justification: req.approval_justification || "",
//                     business_unit: req.business_unit || "",
//                     plants: req.plants || [],
//                     initiator_dept: req.initiator_dept || "",
//                     concerned_dept: req.concerned_dept || "",
//                     approval_category: req.approval_category || "",
//                     amount: req.amount || "",
//                     document_enclosed_summary: req.document_enclosed_summary || ""
//                 });

//                 const vendors = req.vendor_summary || [];

//                 setVendorEntries(
//                     vendors.map((v) => ({
//                         _id: v._id || "",   
//                         vendor_id: v.vendor_id || "",
//                         vendor_name: v.vendor_name || "",
//                         vendor_sap_code: v.vendor_sap_code || "",
//                         vendor_type: v.vendor_type || "",
//                         email: v.email || "",
//                         address: v.address || "",
//                         city: v.city || "",
//                         region: v.region || "",
//                         country: v.country || "",
//                         sob_percentage: v.sob_percentage || "",
//                         preferred_vendor: !!v.preferred_vendor,
//                         initial_cost: v.initial_cost || "",
//                         final_supplier_cost: v.final_supplier_cost || "",
//                         reason_for_selection: v.reason_for_selection || "",
//                         quotation_doc: v.quotation_doc || null
//                     }))
//                 );

//                 // const existing = {};
//                 // vendors.forEach((v, idx) => {
//                 //     if (v.quotation_doc) existing[idx] = v.quotation_doc;
//                 // });
//                 // setVendorFilesExisting(existing);

//                 const existing = {};
//                 vendors.forEach((v) => {
//                     if (v.quotation_doc) existing[v._id] = v.quotation_doc;
//                 });
//                 setVendorFilesExisting(existing);


//             } catch (err) {
//                 console.error("Load error:", err);
//                 toast.error("Unable to load request.");
//             } finally {
//                 setInitialLoading(false);
//             }
//         })();
//     }, [id]);

//     const updateField = (key, val) =>
//         setFormData((p) => ({ ...p, [key]: val }));

//     // -----------------------------------------------
//     // ADD VENDOR
//     // -----------------------------------------------
//     const addVendor = (vendorObj, quoteFile) => {
//         setVendorEntries((prev) => {
//             const arr = [...prev, vendorObj];
//             const index = arr.length - 1;

//             if (quoteFile) {
//                 setVendorFiles((p) => ({
//                     ...p,
//                     [index]: quoteFile
//                 }));
//             }

//             return arr;
//         });
//     };

//     // -----------------------------------------------
//     // REMOVE VENDOR (preserves ordering correctly)
//     // -----------------------------------------------
//     const removeVendor = (idx) => {
//         setVendorEntries((prev) => prev.filter((_, i) => i !== idx));

//         // const shift = (obj) => {
//         //     const updated = {};
//         //     Object.keys(obj).forEach((k) => {
//         //         const n = Number(k);
//         //         if (n < idx) updated[n] = obj[k];
//         //         if (n > idx) updated[n - 1] = obj[k];
//         //     });
//         //     return updated;
//         // };

//         //setVendorFiles((p) => shift(p));
//         // setVendorFilesExisting((p) => shift(p));
//         setVendorFilesExisting((prev) => {
//             const updated = { ...prev };
//             delete updated[vendorEntries[idx]._id];
//             return updated;
//         });
//     };

//     // -----------------------------------------------
//     // SUBMIT — FIXED QUOTATION PRESERVATION
//     // -----------------------------------------------
//     const handleSubmit = async (e) => {
//         e.preventDefault();
//         setLoading(true);

//         try {
//             const fd = new FormData();

//             Object.keys(formData).forEach((k) => {
//                 if (k === "plants") {
//                     fd.append("plants", JSON.stringify(formData.plants || []));
//                 } else {
//                     fd.append(k, formData[k] || "");
//                 }
//             });

//             // Correct vendor summary builder
//             const vendorPayload = vendorEntries.map((v, idx) => {
//                 let quotationPath = null;

//                 // **FIXED LOGIC**
//                 if (vendorFilesExisting[v._id]) {
//                     quotationPath = vendorFilesExisting[v._id];
//                 } else if (v.quotation_doc) {
//                     quotationPath = v.quotation_doc;
//                 }


//                 return {
//                     _id: v._id || undefined,
//                     vendor_id: v.vendor_id || "",
//                     vendor_name: v.vendor_name || "",
//                     vendor_sap_code: v.vendor_sap_code || "",
//                     vendor_type: v.vendor_type || "",
//                     email: v.email || "",
//                     address: v.address || "",
//                     city: v.city || "",
//                     region: v.region || "",
//                     country: v.country || "",
//                     sob_percentage: v.sob_percentage || null,
//                     preferred_vendor: !!v.preferred_vendor,
//                     initial_cost: v.initial_cost || null,
//                     final_supplier_cost: v.final_supplier_cost || null,
//                     reason_for_selection: v.reason_for_selection || "",
//                     quotation_doc: quotationPath
//                 };
//             });

//             fd.append("vendor_summary", JSON.stringify(vendorPayload));

//             files.forEach((f) => fd.append("files", f));

//             Object.keys(vendorFiles).forEach((idx) => {
//                 fd.append(`quotation_vendor_${idx}`, vendorFiles[idx]);
//             });

//             await axiosInstance.put(API_PATHS.REQUESTS.UPDATE(id), fd, {
//                 headers: { "Content-Type": "multipart/form-data" }
//             });

//             toast.success("Request updated successfully!");
//             navigate("/requests/list");

//         } catch (err) {
//             console.error("Update error:", err);
//             toast.error(err.response?.data?.message || "Update failed");
//         } finally {
//             setLoading(false);
//         }
//     };

//     if (initialLoading) {
//         return <p className="text-center p-6">Loading...</p>;
//     }

//     return (
//         <div className="max-w-5xl mx-auto p-6">
//             <Card className="bg-white shadow-sm border rounded-xl">
//                 <CardHeader>
//                     <CardTitle>Edit Vendor Selection Request</CardTitle>
//                     <CardDescription>All fields are pre-filled.</CardDescription>
//                 </CardHeader>

//                 <CardContent>
//                     <form onSubmit={handleSubmit} className="space-y-6">

//                         {/* TOP ROW */}
//                         <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//                             <div>
//                                 <Label>Initiator</Label>
//                                 <Input value={formData.initiator_name} readOnly className="bg-slate-100" />
//                             </div>

//                             <div>
//                                 <Label>Initiation Date</Label>
//                                 <Input value={formData.initiation_date} readOnly className="bg-slate-100" />
//                             </div>

//                             <div>
//                                 <Label>Amount (₹)</Label>
//                                 <Input
//                                     type="number"
//                                     value={formData.amount}
//                                     onChange={(e) => updateField("amount", e.target.value)}
//                                 />
//                             </div>
//                         </div>

//                         {/* JUSTIFICATION */}
//                         <div>
//                             <Label>Approval Justification</Label>
//                             <Textarea
//                                 rows={4}
//                                 value={formData.approval_justification}
//                                 onChange={(e) => updateField("approval_justification", e.target.value)}
//                             />
//                         </div>

//                         {/* BUSINESS ROW */}
//                         <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//                             <div>
//                                 <Label>Business Unit</Label>
//                                 <Select
//                                     value={formData.business_unit}
//                                     onValueChange={(v) => updateField("business_unit", v)}
//                                 >
//                                     <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
//                                     <SelectContent>
//                                         {STATIC_BUSINESS_UNITS.map((u) => (
//                                             <SelectItem key={u} value={u}>{u}</SelectItem>
//                                         ))}
//                                     </SelectContent>
//                                 </Select>
//                             </div>

//                             <div>
//                                 <Label>Plant</Label>
//                                 <Select
//                                     value={formData.plants[0] || ""}
//                                     onValueChange={(v) => updateField("plants", [v])}
//                                 >
//                                     <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
//                                     <SelectContent>
//                                         {STATIC_PLANTS.map((p) => (
//                                             <SelectItem key={p} value={p}>{p}</SelectItem>
//                                         ))}
//                                     </SelectContent>
//                                 </Select>
//                             </div>

//                             <div>
//                                 <Label>Initiator Dept</Label>
//                                 <Select
//                                     value={formData.initiator_dept}
//                                     onValueChange={(v) => updateField("initiator_dept", v)}
//                                 >
//                                     <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
//                                     <SelectContent>
//                                         {STATIC_DEPTS.map((d) => (
//                                             <SelectItem key={d} value={d}>{d}</SelectItem>
//                                         ))}
//                                     </SelectContent>
//                                 </Select>
//                             </div>
//                         </div>

//                         {/* SECOND ROW */}
//                         <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//                             <div>
//                                 <Label>Concerned Dept</Label>
//                                 <Select
//                                     value={formData.concerned_dept}
//                                     onValueChange={(v) => updateField("concerned_dept", v)}
//                                 >
//                                     <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
//                                     <SelectContent>
//                                         {STATIC_DEPTS.map((d) => (
//                                             <SelectItem key={d} value={d}>{d}</SelectItem>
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
//                                     <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
//                                     <SelectContent>
//                                         {STATIC_APPROVAL_CATEGORIES.map((c) => (
//                                             <SelectItem key={c} value={c}>{c}</SelectItem>
//                                         ))}
//                                     </SelectContent>
//                                 </Select>
//                             </div>

//                             <div>
//                                 <Label>Add Working Sheet</Label>
//                                 <input type="file" multiple onChange={(e) => setFiles([...e.target.files])} />
//                             </div>
//                         </div>

//                         {/* DOCUMENT SUMMARY */}
//                         <div>
//                             <Label>Document Summary</Label>
//                             <Textarea
//                                 rows={3}
//                                 value={formData.document_enclosed_summary}
//                                 onChange={(e) => updateField("document_enclosed_summary", e.target.value)}
//                             />
//                         </div>

//                         {/* VENDOR TABLE */}
//                         <div className="space-y-3">
//                             <div className="flex justify-between items-center">
//                                 <h3 className="text-lg font-semibold">Vendor Summary</h3>
//                                 <Button type="button" className="bg-green-600 text-white"
//                                     onClick={() => setShowAddVendor(true)}>
//                                     Add Vendor
//                                 </Button>
//                             </div>

//                             <div className="border rounded-md p-3 bg-white max-h-[300px] overflow-y-auto overflow-x-auto">
//                                 {vendorEntries.length === 0 ? (
//                                     <p className="text-gray-500">No vendors added yet.</p>
//                                 ) : (
//                                     <table className="min-w-full text-sm">
//                                         <thead>
//                                             <tr className="bg-slate-100">
//                                                 <th className="px-3 py-2">Vendor</th>
//                                                 <th className="px-3 py-2">Type</th>
//                                                 <th className="px-3 py-2">Code</th>
//                                                 <th className="px-3 py-2">Email</th>
//                                                 <th className="px-3 py-2">City</th>
//                                                 <th className="px-3 py-2">Country</th>
//                                                 <th className="px-3 py-2">Preferred</th>
//                                                 <th className="px-3 py-2">SOB %</th>
//                                                 <th className="px-3 py-2">Quotation</th>
//                                                 <th className="px-3 py-2">Action</th>
//                                             </tr>
//                                         </thead>

//                                         <tbody>
//                                             {vendorEntries.map((v, idx) => (
//                                                 <tr key={idx} className="border-b">
//                                                     <td className="px-3 py-2">{v.vendor_name}</td>
//                                                     <td className="px-3 py-2">{v.vendor_type}</td>
//                                                     <td className="px-3 py-2">{v.vendor_sap_code}</td>
//                                                     <td className="px-3 py-2">{v.email}</td>
//                                                     <td className="px-3 py-2">{v.city}</td>
//                                                     <td className="px-3 py-2">{v.country}</td>
//                                                     <td className="px-3 py-2">{v.preferred_vendor ? "Yes" : "No"}</td>
//                                                     <td className="px-3 py-2">{v.sob_percentage}</td>

//                                                     <td className="px-3 py-2">
//                                                         {vendorFiles[idx] ? (
//                                                             <a href={URL.createObjectURL(vendorFiles[idx])}
//                                                                 target="_blank" rel="noopener noreferrer">
//                                                                 <Button type="button" size="sm" variant="outline">View</Button>
//                                                             </a>
//                                                         ) : vendorFilesExisting[v._id] ? (
//                                                             <a href={`${BASE_URL}${vendorFilesExisting[v._id]}`}
//                                                                 target="_blank" rel="noopener noreferrer">
//                                                                 <Button type="button" size="sm" variant="outline">View</Button>
//                                                             </a>
//                                                         ) : (
//                                                             <span className="text-slate-400">—</span>
//                                                         )}
//                                                     </td>

//                                                     <td className="px-3 py-2">
//                                                         <Button type="button" variant="destructive" size="sm"
//                                                             onClick={() => removeVendor(idx)}>
//                                                             Remove
//                                                         </Button>
//                                                     </td>
//                                                 </tr>
//                                             ))}
//                                         </tbody>
//                                     </table>
//                                 )}
//                             </div>
//                         </div>

//                         {/* SUBMIT */}
//                         <div className="flex justify-end gap-3">
//                             <Button type="submit" className="bg-indigo-600 text-white" disabled={loading}>
//                                 {loading ? "Updating…" : "Update Request"}
//                             </Button>
//                             <Button type="button" variant="outline" onClick={() => navigate("/requests/list")}>
//                                 Cancel
//                             </Button>
//                         </div>
//                     </form>
//                 </CardContent>
//             </Card>

//             <AddVendorModal
//                 open={showAddVendor}
//                 onClose={() => setShowAddVendor(false)}
//                 onAdd={(v, f) => addVendor(v, f)}
//             />
//         </div>
//     );
// };

// export default EditRequest;


import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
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
import { toast } from "sonner";
import AddVendorModal from "./AddVendorModal";

// Static dropdown values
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

const EditRequest = () => {
    const navigate = useNavigate();
    const { id } = useParams();

    const [initialLoading, setInitialLoading] = useState(true);
    const [loading, setLoading] = useState(false);

    const [formData, setFormData] = useState({
        initiator_name: "",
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

    const [files, setFiles] = useState([]);
    const [vendorEntries, setVendorEntries] = useState([]);
    const [vendorFiles, setVendorFiles] = useState({});
    const [vendorFilesExisting, setVendorFilesExisting] = useState({});
    const [showAddVendor, setShowAddVendor] = useState(false);

    // ------------------------------------------
    // LOAD REQUEST (INCLUDING EXISTING QUOTATIONS)
    // ------------------------------------------
    useEffect(() => {
        if (!id) return setInitialLoading(false);

        (async () => {
            try {
                const res = await axiosInstance.get(API_PATHS.REQUESTS.DETAILS(id));
                const req = res.data;

                setFormData({
                    initiator_name: req.initiator_name || "",
                    initiation_date: req.initiation_date
                        ? new Date(req.initiation_date).toISOString().slice(0, 10)
                        : "",
                    approval_justification: req.approval_justification || "",
                    business_unit: req.business_unit || "",
                    plants: req.plants || [],
                    initiator_dept: req.initiator_dept || "",
                    concerned_dept: req.concerned_dept || "",
                    approval_category: req.approval_category || "",
                    amount: req.amount || "",
                    document_enclosed_summary: req.document_enclosed_summary || "",
                    overall_purpose_of_application: req.overall_purpose_of_application || "",
                    overall_usage_of_equipment: req.overall_usage_of_equipment || "",
                    overall_user_of_equipment: req.overall_user_of_equipment || "",
                    overall_equipment_category: req.overall_equipment_category || ""

                });


                const vendors = req.vendor_summary || [];

                // Keep vendors as-is INCLUDING _id + quotation_doc
                setVendorEntries(
                    vendors.map((v) => ({
                        _id: v._id,
                        vendor_id: v.vendor_id,
                        vendor_name: v.vendor_name,
                        vendor_sap_code: v.vendor_sap_code,
                        vendor_type: v.vendor_type,
                        email: v.email,
                        address: v.address,
                        city: v.city,
                        region: v.region,
                        country: v.country,
                        sob_percentage: v.sob_percentage,
                        preferred_vendor: v.preferred_vendor,
                        initial_cost: v.initial_cost,
                        final_supplier_cost: v.final_supplier_cost,
                        reason_for_selection: v.reason_for_selection,
                        quotation_doc: v.quotation_doc
                    }))
                );

                // Store existing quotations based on vendor _id (MOST STABLE)
                const ex = {};
                vendors.forEach((v) => {
                    if (v.quotation_doc) ex[v._id] = v.quotation_doc;
                });

                setVendorFilesExisting(ex);
            } catch (err) {
                console.error("Load error:", err);
                toast.error("Unable to load request.");
            } finally {
                setInitialLoading(false);
            }
        })();
    }, [id]);

    const updateField = (key, value) =>
        setFormData((prev) => ({ ...prev, [key]: value }));
    console.log(formData);

    // ------------------------------------------
    // ADD VENDOR
    // ------------------------------------------
    const addVendor = (vendorObj, quoteFile) => {
        setVendorEntries((prev) => {
            const arr = [...prev, vendorObj];
            const index = arr.length - 1;

            if (quoteFile) {
                setVendorFiles((pf) => ({
                    ...pf,
                    [index]: quoteFile
                }));
            }

            return arr;
        });
    };

    // ------------------------------------------
    // REMOVE VENDOR (remove by index & _id)
    // ------------------------------------------
    const removeVendor = (idx) => {
        const vendor = vendorEntries[idx];

        setVendorEntries((prev) => prev.filter((_, i) => i !== idx));

        // Remove new files
        setVendorFiles((prev) => {
            const updated = { ...prev };
            delete updated[idx];
            return updated;
        });

        // Remove existing file using vendor._id
        if (vendorFilesExisting[vendor._id]) {
            setVendorFilesExisting((prev) => {
                const updated = { ...prev };
                delete updated[vendor._id];
                return updated;
            });
        }
    };

    // ------------------------------------------
    // SUBMIT (MOST IMPORTANT FIX: _id INCLUDED)
    // ------------------------------------------
    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const fd = new FormData();

            // Send main fields
            Object.keys(formData).forEach((k) => {
                if (k === "plants") {
                    fd.append("plants", JSON.stringify(formData.plants || []));
                } else {
                    fd.append(k, formData[k] || "");
                }
            });

            // Build vendor summary
            const vendorPayload = vendorEntries.map((v, idx) => {
                let quotationPath = null;

                // MOST IMPORTANT PART
                if (vendorFilesExisting[v._id]) {
                    quotationPath = vendorFilesExisting[v._id];
                } else if (v.quotation_doc) {
                    quotationPath = v.quotation_doc;
                }

                return {
                    _id: v._id || undefined, // <<< SAVE OLD RECORD INSTEAD OF OVERWRITING
                    vendor_id: v.vendor_id,
                    vendor_name: v.vendor_name,
                    vendor_sap_code: v.vendor_sap_code,
                    vendor_type: v.vendor_type,
                    email: v.email,
                    address: v.address,
                    city: v.city,
                    region: v.region,
                    country: v.country,
                    sob_percentage: v.sob_percentage,
                    preferred_vendor: v.preferred_vendor,
                    initial_cost: v.initial_cost,
                    final_supplier_cost: v.final_supplier_cost,
                    reason_for_selection: v.reason_for_selection,
                    quotation_doc: quotationPath
                };
            });

            fd.append("vendor_summary", JSON.stringify(vendorPayload));

            // General working sheet files
            files.forEach((f) => fd.append("files", f));

            // New quotation files
            Object.keys(vendorFiles).forEach((idx) => {
                fd.append(`quotation_vendor_${idx}`, vendorFiles[idx]);
            });

            await axiosInstance.put(API_PATHS.REQUESTS.UPDATE(id), fd, {
                headers: { "Content-Type": "multipart/form-data" }
            });

            toast.success("Request updated successfully!");
            navigate("/requests/list");
        } catch (err) {
            console.error("Update error:", err);
            toast.error(err.response?.data?.message || "Update failed");
        } finally {
            setLoading(false);
        }
    };

    if (initialLoading) {
        return <p className="text-center p-6">Loading...</p>;
    }

    return (
        <div className="max-w-5xl mx-auto p-6">
            <Card className="bg-white shadow-sm border rounded-xl">
                <CardHeader>
                    <CardTitle>Edit Vendor Selection Request</CardTitle>
                    <CardDescription>All fields are pre-filled.</CardDescription>
                </CardHeader>

                <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-6">
                        {/* TOP ROW */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <Label>Initiator</Label>
                                <Input value={formData.initiator_name} readOnly className="bg-slate-100" />
                            </div>

                            <div>
                                <Label>Initiation Date</Label>
                                <Input value={formData.initiation_date} readOnly className="bg-slate-100" />
                            </div>

                            {/* <div>
                                <Label>Amount (₹)</Label>
                                <Input
                                    type="number"
                                    value={formData.amount}
                                    onChange={(e) => updateField("amount", e.target.value)}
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

                        {/* JUSTIFICATION */}
                        <div>
                            <Label>Approval Justification</Label>
                            <Textarea
                                rows={4}
                                value={formData.approval_justification}
                                onChange={(e) => updateField("approval_justification", e.target.value)}
                            />
                        </div>

                        {/* BUSINESS ROW */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div>
                                <Label>Business Unit</Label>
                                {/* <Select
                                    value={formData.business_unit}
                                    onValueChange={(v) => updateField("business_unit", v)}
                                >
                                    <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
                                    <SelectContent>
                                        {STATIC_BUSINESS_UNITS.map((u) => (
                                            <SelectItem key={u} value={u}>{u}</SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select> */}
                                <Select
                                    value={formData.business_unit}
                                    onValueChange={(v) => updateField("business_unit", v)}
                                >
                                    <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>

                                    <SelectContent className="bg-white border border-slate-200 shadow-lg">
                                        {STATIC_BUSINESS_UNITS.map((u) => (
                                            <SelectItem
                                                key={u}
                                                value={u}
                                                className="!bg-white hover:!bg-slate-100 text-slate-700"
                                            >
                                                {u}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>

                            </div>

                            <div>
                                <Label>Branch</Label>
                                {/* <Select
                                    value={formData.plants[0] || ""}
                                    onValueChange={(v) => updateField("plants", [v])}
                                >
                                    <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
                                    <SelectContent>
                                        {STATIC_PLANTS.map((p) => (
                                            <SelectItem key={p} value={p}>{p}</SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select> */}
                                <Select
                                    value={formData.plants[0] || ""}
                                    onValueChange={(v) => updateField("plants", [v])}
                                >
                                    <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>

                                    <SelectContent className="bg-white border border-slate-200 shadow-lg">
                                        {STATIC_PLANTS.map((p) => (
                                            <SelectItem
                                                key={p}
                                                value={p}
                                                className="!bg-white hover:!bg-slate-100 text-slate-700"
                                            >
                                                {p}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>

                            </div>

                            <div>
                                <Label>Initiator Dept</Label>
                                {/* <Select
                                    value={formData.initiator_dept}
                                    onValueChange={(v) => updateField("initiator_dept", v)}
                                >
                                    <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
                                    <SelectContent>
                                        {STATIC_DEPTS.map((d) => (
                                            <SelectItem key={d} value={d}>{d}</SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select> */}
                                <Select
                                    value={formData.initiator_dept}
                                    onValueChange={(v) => updateField("initiator_dept", v)}
                                >
                                    <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>

                                    <SelectContent className="bg-white border border-slate-200 shadow-lg">
                                        {STATIC_DEPTS.map((d) => (
                                            <SelectItem
                                                key={d}
                                                value={d}
                                                className="!bg-white hover:!bg-slate-100 text-slate-700"
                                            >
                                                {d}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>

                            </div>
                        </div>

                        {/* SECOND ROW */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div>
                                <Label>Concerned Dept</Label>
                                {/* <Select
                                    value={formData.concerned_dept}
                                    onValueChange={(v) => updateField("concerned_dept", v)}
                                >
                                    <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
                                    <SelectContent>
                                        {STATIC_DEPTS.map((d) => (
                                            <SelectItem key={d} value={d}>{d}</SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select> */}
                                <Select
                                    value={formData.concerned_dept}
                                    onValueChange={(v) => updateField("concerned_dept", v)}
                                >
                                    <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>

                                    <SelectContent className="bg-white border border-slate-200 shadow-lg">
                                        {STATIC_DEPTS.map((d) => (
                                            <SelectItem
                                                key={d}
                                                value={d}
                                                className="!bg-white hover:!bg-slate-100 text-slate-700"
                                            >
                                                {d}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>

                            </div>

                            <div>
                                <Label>Approval Category</Label>
                                {/* <Select
                                    value={formData.approval_category}
                                    onValueChange={(v) => updateField("approval_category", v)}
                                >
                                    <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
                                    <SelectContent>
                                        {STATIC_APPROVAL_CATEGORIES.map((c) => (
                                            <SelectItem key={c} value={c}>{c}</SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select> */}
                                <Select
                                    value={formData.approval_category}
                                    onValueChange={(v) => updateField("approval_category", v)}
                                >
                                    <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>

                                    <SelectContent className="bg-white border border-slate-200 shadow-lg">
                                        {STATIC_APPROVAL_CATEGORIES.map((c) => (
                                            <SelectItem
                                                key={c}
                                                value={c}
                                                className="!bg-white hover:!bg-slate-100 text-slate-700"
                                            >
                                                {c}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>

                            </div>

                            <div>
                                <Label>Add Working Sheet</Label>
                                <input type="file" multiple onChange={(e) => setFiles([...e.target.files])} />
                            </div>
                        </div>

                        {/* DOCUMENT SUMMARY */}
                        <div>
                            <Label>Document Summary</Label>
                            <Textarea
                                rows={3}
                                value={formData.document_enclosed_summary}
                                onChange={(e) => updateField("document_enclosed_summary", e.target.value)}
                            />
                        </div>

                        {/* VENDOR TABLE */}
                        <div className="space-y-3">
                            <div className="flex justify-between items-center">
                                <h3 className="text-lg font-semibold">Vendor Summary</h3>
                                <Button type="button" className="bg-green-600 text-white"
                                    onClick={() => setShowAddVendor(true)}>
                                    Add Vendor
                                </Button>
                            </div>

                            <div className="border rounded-md p-3 bg-white max-h-[300px] overflow-y-auto overflow-x-auto">
                                {vendorEntries.length === 0 ? (
                                    <p className="text-gray-500">No vendors added yet.</p>
                                ) : (
                                    <table className="min-w-full text-sm">
                                        <thead>
                                            <tr className="bg-slate-100">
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
                                                <tr key={idx} className="border-b">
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
                                                            <a href={URL.createObjectURL(vendorFiles[idx])}
                                                                target="_blank" rel="noopener noreferrer">
                                                                <Button type="button" size="sm" variant="outline">View</Button>
                                                            </a>
                                                        ) : vendorFilesExisting[v._id] ? (
                                                            <a href={`${BASE_URL}${vendorFilesExisting[v._id]}`}
                                                                target="_blank" rel="noopener noreferrer">
                                                                <Button type="button" size="sm" variant="outline">View</Button>
                                                            </a>
                                                        ) : (
                                                            <span className="text-slate-400">—</span>
                                                        )}
                                                    </td>

                                                    <td className="px-3 py-2">
                                                        <Button type="button" variant="destructive" size="sm"
                                                            onClick={() => removeVendor(idx)}>
                                                            Remove
                                                        </Button>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                )}
                            </div>
                        </div>

                        {/* SUBMIT */}
                        <div className="flex justify-end gap-3">
                            <Button type="submit" className="bg-indigo-600 text-white" disabled={loading}>
                                {loading ? "Updating…" : "Update Request"}
                            </Button>
                            <Button type="button" variant="outline" onClick={() => navigate("/requests/list")}>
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
                vendorEntries={vendorEntries}
            />
        </div>
    );
};

export default EditRequest;
