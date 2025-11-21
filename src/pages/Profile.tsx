import { useEffect, useState } from "react";
import { getProfile, updateProfile } from "../service/apis/AuthService";
import { toast } from "react-toastify";
import { useLoading } from "../components/ui/loader/LoadingContext";

export default function Profile() {
    const [user, setUser] = useState<any>(null);
    const [isEditing, setIsEditing] = useState(false);

    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        address: "" // store as string because backend expects string
    });

    const { setLoading } = useLoading();

    useEffect(() => {
        fetchProfile();
    }, []);

    const formatAddress = (address: any) => {
        if (!address) return "";

        // If backend returns object → convert to readable string
        if (typeof address === "object") {
            const { street, city, state, zipCode, country } = address;
            return `${street || ""}, ${city || ""}, ${state || ""} ${zipCode || ""}, ${country || ""}`.trim();
        }

        // If already a string
        return address;
    };

    const fetchProfile = async () => {
        setLoading(true);
        try {
            const response: any = await getProfile();

            if (response.success) {
                const addr = formatAddress(response.data.address);

                setUser(response.data);
                setFormData({
                    firstName: response.data.firstName || "",
                    lastName: response.data.lastName || "",
                    email: response.data.email || "",
                    phone: response.data.phone || "",
                    address: addr
                });
            }
        } catch (error) {
            console.error("Failed to fetch profile", error);
            toast.error("Failed to load profile");
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        const payload = {
            firstName: formData.firstName,
            lastName: formData.lastName,
            phone: formData.phone,
            address: formData.address // send string to backend
        };

        try {
            const response: any = await updateProfile(payload);

            if (response.success) {
                // Reformat address again after update
                const updated = {
                    ...response.data,
                    address: formData.address
                };

                setUser(updated);
                setIsEditing(false);
                toast.success("Profile updated successfully");
            }
        } catch (error) {
            console.error("Failed to update profile", error);
            toast.error("Failed to update profile");
        } finally {
            setLoading(false);
        }
    };

    if (!user) return null;

    return (
        <div className="max-w-2xl mx-auto p-6">
            <div className="bg-white rounded-xl shadow-md overflow-hidden">
                <div className="p-6 border-b border-gray-100 flex justify-between items-center">
                    <h1 className="text-2xl font-bold text-gray-900">My Profile</h1>
                    <button
                        onClick={() => setIsEditing(!isEditing)}
                        className="text-brand-600 hover:text-brand-700 font-medium"
                    >
                        {isEditing ? "Cancel" : "Edit Profile"}
                    </button>
                </div>

                <div className="p-6">
                    {isEditing ? (
                        <form onSubmit={handleSubmit} className="space-y-4">
                            {/* First & Last Name */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
                                    <input
                                        type="text"
                                        value={formData.firstName}
                                        onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                                        className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-brand-500"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
                                    <input
                                        type="text"
                                        value={formData.lastName}
                                        onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                                        className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-brand-500"
                                    />
                                </div>
                            </div>

                            {/* Email (disabled) */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                                <input
                                    type="email"
                                    value={formData.email}
                                    disabled
                                    className="w-full p-2 border rounded-lg bg-gray-50 text-gray-500"
                                />
                            </div>

                            {/* Phone */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                                <input
                                    type="tel"
                                    value={formData.phone}
                                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                    className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-brand-500"
                                />
                            </div>

                            {/* Address textarea (string only) */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
                                <textarea
                                    value={formData.address}
                                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                                    className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-brand-500 focus:border-brand-500"
                                    rows={3}
                                />
                            </div>

                            <button
                                type="submit"
                                className="w-full bg-brand-600 text-white py-2 rounded-lg hover:bg-brand-700 transition"
                            >
                                Save Changes
                            </button>
                        </form>
                    ) : (
                        <div className="space-y-6">
                            {/* Avatar + Name */}
                            <div className="flex items-center gap-4">
                                <div className="w-16 h-16 bg-brand-100 rounded-full flex items-center justify-center text-2xl font-bold text-brand-600">
                                    {(user.firstName || "U").charAt(0).toUpperCase()}
                                </div>
                                <div>
                                    <h2 className="text-xl font-semibold">
                                        {`${user.firstName || ""} ${user.lastName || ""}`.trim()}
                                    </h2>
                                    <p className="text-gray-500">{user.email}</p>
                                </div>
                            </div>

                            {/* Profile Details */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-gray-100">
                                <div>
                                    <label className="block text-sm font-medium text-gray-500 mb-1">Phone</label>
                                    <p className="text-gray-900">{user.phone || "Not set"}</p>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-500 mb-1">Address</label>
                                    <p className="text-gray-900">{formatAddress(user.address) || "Not set"}</p>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-500 mb-1">Role</label>
                                    <span className="inline-block px-2 py-1 bg-gray-100 rounded text-sm capitalize">
                                        {user.role}
                                    </span>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-500 mb-1">Member Since</label>
                                    <p className="text-gray-900">
                                        {new Date(user.createdAt).toLocaleDateString()}
                                    </p>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
