import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select';
import { toast } from 'sonner';
import { UserPlus } from 'lucide-react';
import { API_PATHS } from '../../utils/apiPaths';
import axiosInstance from '../../utils/axiosInstanse';

const Register = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        role: ''
    });
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            await axiosInstance.post(API_PATHS.AUTH.REGISTER, {
                fullName: formData.name,
                email: formData.email,
                password: formData.password,
                role: formData.role
            });

            toast.success("Registration successful! Please login.");
            navigate('/login');

        } catch (error) {
            toast.error(error.response?.data?.message || "Registration failed");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-4">
            <Card className="w-full max-w-md shadow-2xl border-0 bg-white/90 backdrop-blur-sm">

                <CardHeader className="space-y-1 text-center">
                    <div className="mx-auto w-12 h-12 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full flex items-center justify-center mb-4">
                        <UserPlus className="text-white" size={24} />
                    </div>
                    <CardTitle className="text-3xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                        Create Account
                    </CardTitle>
                    <CardDescription>Register to access the Vendor Portal</CardDescription>
                </CardHeader>

                <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-4">

                        {/* Full Name */}
                        <div className="space-y-2">
                            <Label htmlFor="name">Full Name</Label>
                            <Input
                                id="name"
                                type="text"
                                placeholder="John Doe"
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                required
                                className="
                                    border border-slate-200 
                                    bg-white/70
                                    rounded-lg
                                    transition-all
                                    focus:border-indigo-500 
                                    focus:ring-2
                                    focus:ring-indigo-200
                                    hover:border-slate-300
                                "
                            />
                        </div>

                        {/* Email */}
                        <div className="space-y-2">
                            <Label htmlFor="email">Email</Label>
                            <Input
                                id="email"
                                type="email"
                                placeholder="your.email@company.com"
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                required
                                className="
                                    border border-slate-200 
                                    bg-white/70
                                    rounded-lg
                                    transition-all
                                    focus:border-indigo-500 
                                    focus:ring-2
                                    focus:ring-indigo-200
                                    hover:border-slate-300
                                "
                            />
                        </div>

                        {/* Password */}
                        <div className="space-y-2">
                            <Label htmlFor="password">Password</Label>
                            <Input
                                id="password"
                                type="password"
                                placeholder="Create a strong password"
                                value={formData.password}
                                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                required
                                className="
                                    border border-slate-200 
                                    bg-white/70
                                    rounded-lg
                                    transition-all
                                    focus:border-indigo-500 
                                    focus:ring-2
                                    focus:ring-indigo-200
                                    hover:border-slate-300
                                "
                            />
                        </div>

                        {/* Role Dropdown */}
                        <div className="space-y-2">
                            <Label htmlFor="role">Role</Label>
                            <Select
                                value={formData.role}
                                onValueChange={(value) => setFormData({ ...formData, role: value })}
                            >
                                <SelectTrigger
                                    className="
                                        bg-white 
                                        border border-slate-200 
                                        rounded-lg
                                        focus:border-indigo-500 
                                        focus:ring-2
                                        focus:ring-indigo-200
                                        transition-all
                                        hover:border-slate-300
                                    "
                                >
                                    <SelectValue placeholder="Select your role" />
                                </SelectTrigger>

                                <SelectContent className="bg-white shadow-lg rounded-md border border-slate-200">
                                    <SelectItem value="Initiator">Initiator</SelectItem>
                                    <SelectItem value="L1">L1 Approver</SelectItem>
                                    <SelectItem value="L2">L2 Approver</SelectItem>
                                    <SelectItem value="Director">Director</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>

                        {/* Submit */}
                        <Button
                            type="submit"
                            className="w-full bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600 transition-all"
                            disabled={loading || !formData.role}
                        >
                            {loading ? "Creating Account..." : "Create Account"}
                        </Button>
                    </form>

                    <div className="mt-4 text-center text-sm">
                        Already have an account?{" "}
                        <Link to="/login" className="text-indigo-600 hover:text-indigo-700 font-medium">
                            Login here
                        </Link>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
};

export default Register;
