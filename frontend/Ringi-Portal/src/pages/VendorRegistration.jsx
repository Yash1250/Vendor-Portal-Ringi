import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../utils/axiosInstanse";
import { API_PATHS } from "../utils/apiPaths";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../components/ui/card";
import { toast } from "sonner";
import { Building2 } from "lucide-react";

const VendorRegistration = () => {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        contact_person: "",
        email: "",
        phone: "",
        address: "",
        category: "",
    });

    const [files, setFiles] = useState([]);
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const data = new FormData();
            Object.entries(formData).forEach(([k, v]) => data.append(k, v));
            //files.forEach((file) => data.append("files", file));
            files.forEach((file) => data.append("documents", file));

            await axiosInstance.post(API_PATHS.VENDORS.REGISTER, data, {
                headers: { "Content-Type": "multipart/form-data" },
            });



            toast.success("Vendor registered successfully!");
            navigate("/vendors/list");
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to register vendor");
        } finally {
            setLoading(false);
        }
    };

    // ✅ Elegant soft input styles
    const inputStyle =
        "bg-white rounded-l border border-slate-200 focus:border-indigo-400 focus:ring-3 focus:ring-indigo-200 transition-all shadow-sm";

    return (
        <div className="max-w-3xl mx-auto animate-fade-in">
            <Card className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-all border-0">
                <CardHeader>
                    <div className="flex items-center gap-3">
                        <div className="p-3 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-xl shadow-sm">
                            <Building2 className="text-white" size={24} />
                        </div>
                        <div>
                            <CardTitle className="text-2xl font-semibold text-slate-800">
                                Register New Vendor
                            </CardTitle>
                            <CardDescription className="text-slate-500">
                                Add vendor information and upload documents
                            </CardDescription>
                        </div>
                    </div>
                </CardHeader>

                <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-5">

                        {/* Vendor Name + Contact */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <Label>Vendor Name *</Label>
                                <Input
                                    className={inputStyle}
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    required
                                />
                            </div>
                            <div>
                                <Label>Contact Person *</Label>
                                <Input
                                    className={inputStyle}
                                    value={formData.contact_person}
                                    onChange={(e) => setFormData({ ...formData, contact_person: e.target.value })}
                                    required
                                />
                            </div>
                        </div>

                        {/* Email + Phone */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <Label>Email *</Label>
                                <Input
                                    className={inputStyle}
                                    type="email"
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    required
                                />
                            </div>
                            <div>
                                <Label>Phone *</Label>
                                <Input
                                    className={inputStyle}
                                    value={formData.phone}
                                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                    required
                                />
                            </div>
                        </div>

                        {/* Category */}
                        <div>
                            <Label>Category *</Label>
                            <Input
                                className={inputStyle}
                                placeholder="e.g. IT Services, Consulting"
                                value={formData.category}
                                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                                required
                            />
                        </div>

                        {/* Address */}
                        <div>
                            <Label>Address *</Label>
                            <Textarea
                                className={inputStyle}
                                rows={3}
                                value={formData.address}
                                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                                required
                            />
                        </div>

                        {/* Files */}
                        <div>
                            <Label>Documents (Optional)</Label>
                            <Input
                                className={inputStyle}
                                type="file"
                                multiple
                                onChange={(e) => setFiles(Array.from(e.target.files))}
                            />
                            {files.length > 0 && (
                                <p className="text-sm text-slate-600 mt-1">
                                    {files.length} file(s) selected
                                </p>
                            )}
                        </div>

                        {/* Buttons */}
                        <div className="flex gap-3 pt-3">
                            <Button
                                type="submit"
                                className="flex-1 bg-gradient-to-r from-indigo-500 to-purple-500 shadow-md hover:shadow-lg"
                                disabled={loading}
                            >
                                {loading ? "Registering..." : "Register Vendor"}
                            </Button>

                            <Button type="button" variant="outline" onClick={() => navigate("/vendors/list")}>
                                Cancel
                            </Button>
                        </div>
                    </form>
                </CardContent>
            </Card>
        </div>
    );
};

export default VendorRegistration;
