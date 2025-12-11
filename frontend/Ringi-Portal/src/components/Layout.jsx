import { Outlet, Link, useLocation } from 'react-router-dom';
import { Home, Users, FileText, Plus, List, ClipboardList, LogOut, Bell, Menu, X } from 'lucide-react';
import { useState, useEffect, useContext } from 'react';
import axiosInstance from '../utils/axiosInstanse';
import { Badge } from './ui/badge';
import { UserContext } from '../context/UserContext';

const Layout = () => {
    const location = useLocation();
    const { user, logoutUser } = useContext(UserContext);

    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [notifications, setNotifications] = useState([]);
    const [showNotifications, setShowNotifications] = useState(false);

    useEffect(() => {
        fetchNotifications();
        const interval = setInterval(fetchNotifications, 30000);
        return () => clearInterval(interval);
    }, []);

    const fetchNotifications = async () => {
        try {
            const res = await axiosInstance.get('/api/v1/notifications/list');
            setNotifications(res.data.notifications || []);
        } catch (error) {
            console.error('Error fetching notifications:', error);
        }
    };

    const markAsRead = async (notifId) => {
        try {
            await axiosInstance.put(`/api/v1/notifications/${notifId}/read`);
            fetchNotifications();
        } catch (error) {
            console.error('Error marking notification as read:', error);
        }
    };

    const unreadCount = notifications.filter(n => !n.is_read).length;

    const navItems = [
        { path: '/dashboard', icon: Home, label: 'Dashboard', roles: ['Initiator', 'L1', 'L2', 'Director'] },
        { path: '/vendors/register', icon: Plus, label: 'Register Vendor', roles: ['Initiator'] },
        { path: '/vendors/list', icon: Users, label: 'Vendors', roles: ['Initiator', 'L1', 'L2', 'Director'] },
        { path: '/requests/create', icon: FileText, label: 'New Request', roles: ['Initiator'] },
        { path: '/requests/list', icon: List, label: 'Requests', roles: ['Initiator', 'L1', 'L2', 'Director'] },
        { path: '/audit-logs', icon: ClipboardList, label: 'Audit Logs', roles: ['Initiator', 'L1', 'L2', 'Director'] },
    ];

    const filteredNavItems = navItems.filter(item => item.roles.includes(user.role));

    return (
        <div className="flex h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">

            {/* Sidebar */}
            <aside className={`${sidebarOpen ? 'w-64' : 'w-20'} bg-white/80 backdrop-blur-md border-r border-slate-200 transition-all duration-300 flex flex-col shadow-lg`}>

                {/* Toggle + Logo when sidebar is open */}
                <div className="h-16 flex items-center justify-between px-4 border-b border-slate-200">

                    {/* Sidebar Logo Only When Open */}
                    {sidebarOpen && (
                        <img
                            src="https://www.yamazen.co.in/images/logoy-2.png"
                            alt="Yamazen Logo"
                            className="h-10 object-contain"
                        />
                    )}

                    {/* Toggle Button */}
                    <button
                        onClick={() => setSidebarOpen(!sidebarOpen)}
                        className="p-2 hover:bg-slate-100 rounded-lg"
                    >
                        {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
                    </button>
                </div>

                {/* Navigation */}
                <nav className="flex-1 py-4 overflow-y-auto">
                    {filteredNavItems.map((item) => {
                        const Icon = item.icon;
                        const isActive = location.pathname === item.path;

                        return (
                            <Link
                                key={item.path}
                                to={item.path}
                                className={`flex items-center gap-3 px-4 py-3 mx-2 rounded-lg transition-all ${isActive
                                    ? 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white shadow-lg'
                                    : 'text-slate-600 hover:bg-slate-100'
                                    }`}
                            >
                                <Icon size={20} />
                                {sidebarOpen && <span className="font-medium">{item.label}</span>}
                            </Link>
                        );
                    })}
                </nav>

                {/* User section */}
                <div className="border-t border-slate-200 p-4">
                    {sidebarOpen ? (
                        <div className="space-y-2">
                            <div className="text-sm font-medium text-slate-900">{user.fullName}</div>
                            <div className="text-xs text-slate-500">{user.role}</div>
                            <button
                                onClick={logoutUser}
                                className="w-full flex items-center gap-2 px-3 py-2 text-red-600 hover:bg-red-50 rounded-lg"
                            >
                                <LogOut size={18} />
                                <span>Logout</span>
                            </button>
                        </div>
                    ) : (
                        <button
                            onClick={logoutUser}
                            className="w-full flex justify-center p-2 text-red-600 hover:bg-red-50 rounded-lg"
                        >
                            <LogOut size={20} />
                        </button>
                    )}
                </div>
            </aside>

            {/* Main Content */}
            <div className="flex-1 flex flex-col overflow-hidden">

                {/* Header */}
                <header className="h-16 bg-white shadow-md border-b border-slate-200 flex items-center justify-between px-6 shadow-sm">

                    {/* LOGO ON HEADER WHEN SIDEBAR IS CLOSED */}
                    {!sidebarOpen && (
                        <img
                            src="https://www.yamazen.co.in/images/logoy-2.png"
                            alt="Logo"
                            className="h-10 object-contain"
                        />
                    )}

                    {/* Notifications Right */}
                    <div className="relative ml-auto">
                        <button
                            onClick={() => setShowNotifications(!showNotifications)}
                            className="relative p-2 hover:bg-slate-100 rounded-lg"
                        >
                            <Bell size={20} />
                            {unreadCount > 0 && (
                                <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 bg-red-500 text-white text-xs">
                                    {unreadCount}
                                </Badge>
                            )}
                        </button>

                        {/* Notifications Dropdown */}
                        {showNotifications && (
                            <div className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-xl border border-slate-200 z-50 max-h-96 overflow-y-auto">
                                <div className="p-4 border-b border-slate-200">
                                    <h3 className="font-semibold">Notifications</h3>
                                </div>

                                {notifications.length === 0 ? (
                                    <div className="p-4 text-center text-slate-500">No notifications</div>
                                ) : (
                                    <div className="divide-y divide-slate-100">
                                        {notifications.slice(0, 10).map((notif) => (
                                            <div
                                                key={notif._id}
                                                className={`p-4 hover:bg-slate-50 cursor-pointer ${!notif.read ? 'bg-blue-50' : ''
                                                    }`}
                                                onClick={() => markAsRead(notif._id)}
                                            >
                                                <p className="text-sm text-slate-900">{notif.message}</p>
                                                <p className="text-xs text-slate-500 mt-1">
                                                    {new Date(notif.createdAt).toLocaleString()}
                                                </p>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                </header>

                {/* Page Content */}
                <main className="flex-1 overflow-y-auto p-6">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default Layout;
