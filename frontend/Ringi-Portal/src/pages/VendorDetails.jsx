import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axiosInstance from "../utils/axiosInstanse";
import { API_PATHS } from "../utils/apiPaths";

import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
    CardDescription,
} from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Label } from "../components/ui/label";
import { Separator } from "../components/ui/separator";

import {
    FileText,
    ArrowLeft,
    Download,
    Building2,
    Mail,
    Phone,
    MapPin,
    Trash,
} from "lucide-react";

import { Button } from "../components/ui/button";

// Dialog Components
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
} from "../components/ui/dialog";

import { toast } from "sonner";

const VendorDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [vendor, setVendor] = useState(null);
    const [loading, setLoading] = useState(true);

    const [showDeleteDialog, setShowDeleteDialog] = useState(false);

    useEffect(() => {
        loadVendor();
    }, []);

    const loadVendor = async () => {
        try {
            const res = await axiosInstance.get(API_PATHS.VENDORS.GET_BY_ID(id));
            setVendor(res.data);
        } catch (error) {
            console.error(error);
            toast.error("Vendor not found");
            navigate("/app/vendors/list");
        } finally {
            setLoading(false);
        }
    };

    const deleteVendor = async () => {
        if (!window.confirm("Are you sure you want to permanently delete this vendor?")) return;

        try {
            await axiosInstance.delete(API_PATHS.VENDORS.DELETE(id));
            toast.success("Vendor deleted successfully");

            navigate("/app/vendors/list");
        } catch (error) {
            console.error("Delete Error:", error);
            toast.error("Failed to delete vendor");
        }
    };


    if (loading || !vendor) {
        return (
            <div className="flex h-full items-center justify-center">
                <p className="text-gray-600 text-lg">Loading vendor details...</p>
            </div>
        );
    }

    return (
        <div className="space-y-6 max-w-5xl mx-auto animate-fade-in">

            {/* Back Button */}
            <Button
                variant="ghost"
                onClick={() => navigate("/app/vendors/list")}
                className="hover:bg-slate-100 hover:text-indigo-600 transition"
            >
                <ArrowLeft size={18} className="mr-2" /> Back to Vendors
            </Button>

            <Card className="bg-white rounded-xl shadow-lg border border-slate-200 hover:shadow-xl transition-all duration-300">
                <CardHeader>
                    <div className="flex items-start justify-between">

                        {/* Left Section */}
                        <div className="flex items-center gap-4">
                            <div className="p-3 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-xl shadow-md">
                                <Building2 className="text-white" size={26} />
                            </div>

                            <div>
                                <CardTitle className="text-3xl font-semibold text-slate-900">
                                    {vendor.name}
                                </CardTitle>
                                <CardDescription className="text-slate-600 text-sm">
                                    {vendor.category}
                                </CardDescription>
                            </div>
                        </div>

                        <div className="flex flex-col items-end gap-3">
                            {/* Status */}
                            <Badge className="bg-green-100 text-green-800 px-3 py-1.5 rounded-md shadow-sm text-sm font-medium">
                                {vendor.status}
                            </Badge>

                            {/* Delete Button */}
                            <Button
                                onClick={() => setShowDeleteDialog(true)}
                                className="
                                    bg-red-500 hover:bg-red-600
                                    text-white px-4 py-2 rounded-lg
                                    shadow-md hover:shadow-lg
                                    flex items-center gap-2
                                    transition-all
                                "
                            >
                                <Trash size={16} /> Delete Vendor
                            </Button>
                        </div>
                    </div>
                </CardHeader>

                <CardContent className="space-y-2">

                    {/* Contact Info */}
                    <div className="grid grid-cols-2 gap-6 text-slate-700">
                        <div className="flex items-center gap-2">
                            <Mail size={18} className="text-indigo-600" />
                            <span>{vendor.email}</span>
                        </div>

                        <div className="flex items-center gap-2">
                            <Phone size={18} className="text-indigo-600" />
                            <span>{vendor.phone}</span>
                        </div>

                        <div className="flex items-start gap-2 col-span-2">
                            <MapPin size={20} className="mt-1 text-indigo-600" />
                            <span>{vendor.address}</span>
                        </div>
                    </div>

                    <Separator />

                    {/* Contact Person */}
                    <div>
                        <Label className="text-slate-700 font-semibold">Contact Person</Label>
                        <p className="text-slate-800 mt-1">{vendor.contact_person}</p>
                    </div>

                    <Separator />

                    {/* Documents */}
                    {vendor.documents.length > 0 && (
                        <div>
                            <Label className="text-slate-700 font-semibold">Documents</Label>
                            <ul className="mt-4 space-y-3">
                                {vendor.documents.map((file, index) => (
                                    <li
                                        key={index}
                                        className="
                                            flex items-center justify-between 
                                            p-3 rounded-lg border border-slate-200 
                                            hover:bg-slate-50 transition
                                        "
                                    >
                                        <div className="flex items-center gap-3">
                                            <FileText className="text-indigo-600" size={20} />
                                            <span className="text-sm text-slate-700">
                                                {file.split("/").pop()}
                                            </span>
                                        </div>

                                        <Button
                                            size="sm"
                                            onClick={() =>
                                                window.open(
                                                    `${axiosInstance.defaults.baseURL}${file}`,
                                                    "_blank"
                                                )
                                            }
                                            className="
                                                bg-gradient-to-r from-indigo-500 to-purple-500
                                                text-white shadow-md
                                                px-3 py-1.5 rounded-md
                                                flex items-center gap-2
                                                hover:scale-[1.03] hover:shadow-lg
                                                transition-all duration-200
                                            "
                                        >
                                            <Download size={16} />
                                            View / Download
                                        </Button>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}

                    <Separator />

                    {/* Created At */}
                    <div>
                        <Label className="text-slate-700 font-semibold">Created At</Label>
                        <p className="text-sm text-slate-600 mt-1">
                            {new Date(vendor.createdAt).toLocaleString()}
                        </p>
                    </div>
                </CardContent>
            </Card>

            {/* DELETE CONFIRMATION DIALOG */}
            <Dialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Delete Vendor</DialogTitle>
                        <DialogDescription>
                            This action will permanently delete the vendor and cannot be undone.
                        </DialogDescription>
                    </DialogHeader>

                    <div className="flex gap-3 mt-4">
                        <Button
                            onClick={deleteVendor}
                            className="flex-1 bg-red-600 hover:bg-red-700 text-white"
                        >
                            Delete Permanently
                        </Button>

                        <Button
                            variant="outline"
                            onClick={() => setShowDeleteDialog(false)}
                        >
                            Cancel
                        </Button>
                    </div>
                </DialogContent>
            </Dialog>

        </div>
    );
};

export default VendorDetails;
