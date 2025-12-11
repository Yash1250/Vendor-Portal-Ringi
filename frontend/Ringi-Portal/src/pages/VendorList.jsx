import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Input } from "../components/ui/input";
import { Building2, Mail, Phone, MapPin } from "lucide-react";
import axiosInstance from "../utils/axiosInstanse";
import { API_PATHS } from "../utils/apiPaths";
import { useNavigate } from "react-router-dom";


const VendorList = () => {
    const [vendors, setVendors] = useState([]);
    const [filteredVendors, setFilteredVendors] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");
    const navigate = useNavigate();


    useEffect(() => {
        fetchVendors();
    }, []);

    useEffect(() => {
        const filtered = vendors.filter(
            (vendor) =>
                vendor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                vendor.category.toLowerCase().includes(searchTerm.toLowerCase())
        );
        setFilteredVendors(filtered);
    }, [searchTerm, vendors]);

    const fetchVendors = async () => {
        try {
            const response = await axiosInstance.get(API_PATHS.VENDORS.LIST);
            setVendors(response.data);
            setFilteredVendors(response.data);
        } catch (error) {
            console.error("Error fetching vendors:", error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center h-full">
                <div className="text-lg text-gray-600">Loading vendors...</div>
            </div>
        );
    }

    const inputStyle =
        "max-w-md bg-white rounded-l border border-slate-200 shadow-sm transition-all focus:border-indigo-400 focus:ring-2 focus:ring-indigo-200";

    return (
        <div className="space-y-6 animate-fade-in">
            <div>
                <h1 className="text-4xl font-bold text-slate-900 mb-2">Vendors</h1>
                <p className="text-slate-600">View all registered vendors</p>
            </div>

            {/* Search Field */}
            <div className="flex gap-4 items-center">
                <Input
                    placeholder="Search vendors by name or category..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className={inputStyle}
                />
                <Badge className="bg-slate-100 text-slate-700 shadow-sm">
                    {filteredVendors.length} vendors
                </Badge>
            </div>

            {/* Card Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredVendors.map((vendor) => (
                    <Card
                        key={vendor._id}
                        className="bg-white rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition-all"
                    >
                        <CardHeader>
                            <div className="flex items-start justify-between">
                                <div className="flex items-center gap-3">
                                    <div className="p-2 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-lg shadow-sm">
                                        <Building2 className="text-white" size={20} />
                                    </div>
                                    <div>
                                        <CardTitle className="text-lg text-slate-900">{vendor.name}</CardTitle>
                                        <CardDescription className="text-slate-500">
                                            {vendor.category}
                                        </CardDescription>
                                    </div>
                                </div>

                                <Badge className="bg-green-100 text-green-700 px-2 py-1 rounded-md shadow-sm">
                                    {vendor.status}
                                </Badge>
                            </div>
                        </CardHeader>

                        {/* <CardContent className="space-y-2">
                            <div className="flex items-center gap-2 text-sm text-slate-600">
                                <Mail size={16} />
                                <span>{vendor.email}</span>
                            </div>

                            <div className="flex items-center gap-2 text-sm text-slate-600">
                                <Phone size={16} />
                                <span>{vendor.phone}</span>
                            </div>

                            <div className="flex items-start gap-2 text-sm text-slate-600">
                                <MapPin size={16} className="mt-0.5" />
                                <span>{vendor.address}</span>
                            </div>

                            <div className="pt-2 text-xs text-slate-500">
                                Contact: <span className="font-medium">{vendor.contact_person}</span>
                            </div>
                        </CardContent> */}
                        <CardContent className="space-y-3">
                            <div className="flex items-center gap-2 text-sm text-slate-600">
                                <Mail size={16} />
                                <span>{vendor.email}</span>
                            </div>

                            <div className="flex items-center gap-2 text-sm text-slate-600">
                                <Phone size={16} />
                                <span>{vendor.phone}</span>
                            </div>

                            <div className="flex items-start gap-2 text-sm text-slate-600">
                                <MapPin size={16} className="mt-0.5" />
                                <span>{vendor.address}</span>
                            </div>

                            <div className="pt-2 text-xs text-slate-500">
                                Contact: <span className="font-medium">{vendor.contact_person}</span>
                            </div>

                            {/* ⭐ VIEW BUTTON */}
                            <button
                                onClick={() => navigate(`/app/vendors/${vendor._id}`)}
                                className="
            mt-3 w-full py-2 text-sm font-medium
            bg-gradient-to-r from-indigo-500 to-purple-500
            text-white rounded-lg shadow
            hover:shadow-lg hover:scale-[1.02]
            transition-all flex items-center justify-center gap-2
        "
                            >
                                View Details →
                            </button>
                        </CardContent>

                    </Card>
                ))}
            </div>

            {/* No Vendors */}
            {filteredVendors.length === 0 && (
                <div className="text-center py-12">
                    <p className="text-slate-500">No vendors found</p>
                </div>
            )}
        </div>
    );
};

export default VendorList;
