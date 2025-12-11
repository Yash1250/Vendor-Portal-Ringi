import React, { useEffect, useState } from "react";
import axiosInstance from "../utils/axiosInstanse";
import { API_PATHS } from "../utils/apiPaths";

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

import { UploadCloud } from "lucide-react";

const AddVendorModal = ({ open, onClose, onAdd , vendorEntries}) => {
    const [vendorsList, setVendorsList] = useState([]);
    const [selectedVendorId, setSelectedVendorId] = useState("");
    const anyPreferredAlready = vendorEntries.some(v => v.preferred_vendor === true);
    const totalAssignedSOB = vendorEntries.reduce(
    (sum, v) => sum + (Number(v.sob_percentage) || 0),
    0
);

const remainingSOB = 100 - totalAssignedSOB;

    const [vendor, setVendor] = useState({
        vendor_id: "",
        vendor_sap_code: "",
        vendor_name: "",
        email: "",
        phone: "",
        address: "",
        city: "",
        region: "",
        country: "",
        vendor_type: "",
        sob_percentage: "",
        // preferred_vendor: false,
        preferred_vendor: anyPreferredAlready ? false : false,

        initial_cost: "",
        final_supplier_cost: "",
        reason_for_selection: ""
    });

    const [quotationFile, setQuotationFile] = useState(null);

    // Load vendors
    useEffect(() => {
        if (!open) return;
        (async () => {
            try {
                const res = await axiosInstance.get(API_PATHS.VENDORS.LIST);
                setVendorsList(res.data || []);
            } catch (e) {
                console.error("Vendor load error", e);
            }
        })();
    }, [open]);

    // Autofill vendor details
    useEffect(() => {
        if (!selectedVendorId) {
            setVendor({
                vendor_id: "",
                vendor_sap_code: "",
                vendor_name: "",
                email: "",
                phone: "",
                address: "",
                city: "",
                region: "",
                country: "",
                vendor_type: "",
                sob_percentage: "",
                preferred_vendor: false,
                initial_cost: "",
                final_supplier_cost: "",
                reason_for_selection: ""
            });
            return;
        }
        const v = vendorsList.find((x) => x._id === selectedVendorId);
        if (v) {
            setVendor({
                vendor_id: v._id,
                vendor_sap_code: v.vendor_code || "",
                vendor_name: v.name || "",
                email: v.email || "",
                phone: v.phone || "",
                address: v.address || "",
                city: v.city || "",
                region: v.region || "",
                country: v.country || "",
                vendor_type: v.category || "",
                sob_percentage: "",
                preferred_vendor: false,
                initial_cost: "",
                final_supplier_cost: "",
                reason_for_selection: ""
            });
        }
    }, [selectedVendorId]);

    // Add vendor
    const handleAdd = () => {
        if (!vendor.vendor_name) {
            alert("Vendor name is required");
            return;
        }
        onAdd(
            {
                ...vendor,
                quotation_doc: quotationFile ? URL.createObjectURL(quotationFile) : null
            },
            quotationFile
        );
        setSelectedVendorId("");
        setQuotationFile(null);
        onClose();
    };

    if (!open) return null;

    return (
        <div className="fixed inset-0 z-50">
            <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />

            <div className="relative mx-auto my-6 w-[95%] max-w-4xl bg-white rounded-xl shadow-xl p-6 overflow-auto max-h-[88vh]">

                {/* Header */}
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-xl font-semibold text-slate-900">Add Vendor</h2>
                    <Button variant="ghost" onClick={onClose}>Close</Button>
                </div>

                {/* FORM GRID */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                    {/* Dropdown — Vendor selection */}
                    <div>
                        <Label>Select Existing Vendor</Label>
                        <Select
                            value={selectedVendorId}
                            onValueChange={setSelectedVendorId}
                        >
                            <SelectTrigger className="bg-white border border-slate-300 hover:border-slate-400 focus:ring-2 focus:ring-indigo-300">
                                <SelectValue placeholder="Search vendor" />
                            </SelectTrigger>

                            <SelectContent className="bg-white border border-slate-200 shadow-lg">
                                {vendorsList.map((v) => (
                                    <SelectItem
                                        key={v._id}
                                        value={v._id}
                                        className="hover:bg-slate-100 cursor-pointer"
                                    >
                                        {v.name} — {v.category}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>

                    <div>
                        <Label>Vendor BC Code</Label>
                        <Input
                            value={vendor.vendor_sap_code}
                            onChange={(e) => setVendor({ ...vendor, vendor_sap_code: e.target.value })}
                            className="border-slate-300 focus:ring-2 focus:ring-indigo-300"
                        />
                    </div>

                    <div>
                        <Label>Vendor Name *</Label>
                        <Input
                            value={vendor.vendor_name}
                            onChange={(e) => setVendor({ ...vendor, vendor_name: e.target.value })}
                            className="border-slate-300 focus:ring-2 focus:ring-indigo-300"
                        />
                    </div>

                    <div>
                        <Label>Email</Label>
                        <Input
                            value={vendor.email}
                            onChange={(e) => setVendor({ ...vendor, email: e.target.value })}
                            className="border-slate-300 focus:ring-2 focus:ring-indigo-300"
                        />
                    </div>

                    <div>
                        <Label>Phone</Label>
                        <Input
                            value={vendor.phone}
                            onChange={(e) => setVendor({ ...vendor, phone: e.target.value })}
                            className="border-slate-300 focus:ring-2 focus:ring-indigo-300"
                        />
                    </div>

                    <div>
                        <Label>Country</Label>
                        <Input
                            value={vendor.country}
                            onChange={(e) => setVendor({ ...vendor, country: e.target.value })}
                            className="border-slate-300 focus:ring-2 focus:ring-indigo-300"
                        />
                    </div>

                    <div>
                        <Label>Region</Label>
                        <Input
                            value={vendor.region}
                            onChange={(e) => setVendor({ ...vendor, region: e.target.value })}
                            className="border-slate-300 focus:ring-2 focus:ring-indigo-300"
                        />
                    </div>

                    <div>
                        <Label>City</Label>
                        <Input
                            value={vendor.city}
                            onChange={(e) => setVendor({ ...vendor, city: e.target.value })}
                            className="border-slate-300 focus:ring-2 focus:ring-indigo-300"
                        />
                    </div>

                    <div className="md:col-span-2">
                        <Label>Address</Label>
                        <Input
                            value={vendor.address}
                            onChange={(e) => setVendor({ ...vendor, address: e.target.value })}
                            className="border-slate-300 focus:ring-2 focus:ring-indigo-300"
                        />
                    </div>

                    {/* Vendor Type */}
                    <div>
                        <Label>Vendor Type</Label>
                        <Input
                            value={vendor.vendor_type}
                            onChange={(e) => setVendor({ ...vendor, vendor_type: e.target.value })}
                            className="border-slate-300 focus:ring-2 focus:ring-indigo-300"
                        />
                    </div>

                    {/* Beautiful File Upload */}
                    <div>
                        <Label>Quotation File</Label>

                        <label
                            className="
                                mt-1 flex flex-col items-center justify-center 
                                border border-slate-300 rounded-lg p-4 cursor-pointer bg-slate-50
                                hover:bg-white hover:border-indigo-400 transition-all shadow-sm
                            "
                        >
                            <UploadCloud className="text-indigo-600 mb-1" size={22} />
                            <span className="text-sm text-slate-700">
                                {quotationFile ? quotationFile.name : "Choose file"}
                            </span>

                            <input
                                type="file"
                                className="hidden"
                                onChange={(e) => setQuotationFile(e.target.files[0])}
                            />
                        </label>
                    </div>

                    {/* <div>
                        <Label>SOB %</Label>
                        <Input
                            value={vendor.sob_percentage}
                            onChange={(e) => setVendor({ ...vendor, sob_percentage: e.target.value })}
                            className="border-slate-300 focus:ring-2 focus:ring-indigo-300"
                        />
                    </div> */}
                    <div>
    <Label>SOB %</Label>

    <Input
        type="number"
        min={0}
        max={remainingSOB}
        disabled={remainingSOB === 0}
        value={vendor.sob_percentage}
        onChange={(e) => {
            const val = Number(e.target.value);

            if (val <= remainingSOB) {
                setVendor({ ...vendor, sob_percentage: val });
            } else {
                setVendor({ ...vendor, sob_percentage: remainingSOB });
            }
        }}
        className="border-slate-300 focus:ring-2 focus:ring-indigo-300"
    />

    <p className="text-xs text-slate-500 mt-1">
        Max allowed SOB%: {remainingSOB}
    </p>
</div>


                    {/* Preferred Vendor */}
                    <div>
                        <Label>Preferred Vendor</Label>
                        {/* <Select
                            value={vendor.preferred_vendor ? "yes" : "no"}
                            onValueChange={(val) =>
                                setVendor({ ...vendor, preferred_vendor: val === "yes" })
                            }
                        > */}
                        <Select
    disabled={anyPreferredAlready}    
    value={vendor.preferred_vendor ? "yes" : "no"}
    onValueChange={(val) => {
        if (!anyPreferredAlready) {
            setVendor({ ...vendor, preferred_vendor: val === "yes" });
        }
    }}
>
                            <SelectTrigger className="bg-white border-slate-300 hover:border-slate-400 focus:ring-2 focus:ring-indigo-300">
                                <SelectValue />
                            </SelectTrigger>

                            <SelectContent className="bg-white border border-slate-200 shadow-md">
                                <SelectItem value="no" className="hover:bg-slate-100">No</SelectItem>
                                <SelectItem value="yes" className="hover:bg-slate-100">Yes</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>

                    <div>
                        <Label>Initial Cost</Label>
                        <Input
                            value={vendor.initial_cost}
                            onChange={(e) => setVendor({ ...vendor, initial_cost: e.target.value })}
                            className="border-slate-300 focus:ring-2 focus:ring-indigo-300"
                        />
                    </div>

                    <div>
                        <Label>Final Supplier Cost</Label>
                        <Input
                            value={vendor.final_supplier_cost}
                            onChange={(e) => setVendor({ ...vendor, final_supplier_cost: e.target.value })}
                            className="border-slate-300 focus:ring-2 focus:ring-indigo-300"
                        />
                    </div>

                    <div className="md:col-span-2">
                        <Label>Reason</Label>
                        <Textarea
                            rows={3}
                            value={vendor.reason_for_selection}
                            onChange={(e) =>
                                setVendor({ ...vendor, reason_for_selection: e.target.value })
                            }
                            className="border-slate-300 focus:ring-2 focus:ring-indigo-300"
                        />
                    </div>
                </div>

                {/* Buttons */}
                <div className="flex justify-end gap-3 mt-6">
                    <Button onClick={handleAdd} className="bg-indigo-600 text-white hover:bg-indigo-700">
                        Add Vendor
                    </Button>

                    <Button variant="outline" className="hover:bg-slate-100" onClick={onClose}>
                        Cancel
                    </Button>
                </div>
            </div>
        </div>
    );
};

export default AddVendorModal;
