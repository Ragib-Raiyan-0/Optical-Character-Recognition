import React, { useState } from "react";
import { User, Calendar, FileText, Edit3, Save, X, MapPin, Book, LogOut } from "lucide-react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Profile = () => {
  const [user, setUser] = useState({
    name: "Aysha Siddika",
    username: "aysha_s",
    email: "aysha@example.com",
    address: "123, Main Street, Dhaka, Bangladesh",
    qualification: "BSc in Computer Science",
    joined: "2025-05-15",
    totalOCR: 32,
  });

  const [formData, setFormData] = useState(user);
  const [editMode, setEditMode] = useState(false);
  const [saving, setSaving] = useState(false);

  const [passwordData, setPasswordData] = useState({
    newPassword: "",
    confirmPassword: "",
  });
  const [passwordSaving, setPasswordSaving] = useState(false);

  // Input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Password input change
  const handlePasswordChange = (e) => {
    const { name, value } = e.target;
    setPasswordData((prev) => ({ ...prev, [name]: value }));
  };

  // Save profile
  const handleSaveProfile = async () => {
    setSaving(true);
    try {
      const response = await fetch("https://example.com/api/update-profile", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!response.ok) throw new Error("Failed to save profile");

      setUser(formData);
      setEditMode(false);
      toast.success("Profile updated successfully!");
    } catch (error) {
      console.error(error);
      toast.error("Failed to update profile");
    } finally {
      setSaving(false);
    }
  };

  // Reset password
  const handleResetPassword = async () => {
    if (!passwordData.newPassword || !passwordData.confirmPassword) {
      return toast.error("Please fill in all password fields");
    }
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      return toast.error("Passwords do not match");
    }

    setPasswordSaving(true);
    try {
      const response = await fetch("https://example.com/api/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password: passwordData.newPassword }),
      });

      if (!response.ok) throw new Error("Failed to reset password");

      toast.success("Password updated successfully!");
      setPasswordData({ newPassword: "", confirmPassword: "" });
    } catch (error) {
      console.error(error);
      toast.error("Failed to reset password");
    } finally {
      setPasswordSaving(false);
    }
  };

  const handleLogout = () => {
    toast.success("Logged out successfully!");
    // Optional: localStorage.clear(), redirect, etc.
  };

  const handleCancel = () => {
    setFormData(user);
    setEditMode(false);
  };

  return (
    <div className="p-8 flex justify-center items-start">
      <ToastContainer />
      <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-2 gap-8 p-6 rounded-2xl shadow-md">

        {/* Left Side - Profile Form */}
        <div className="flex flex-col gap-6">
          <h2 className="text-2xl font-bold text-primary mb-4">
            {editMode ? "Edit Profile Information" : "Your Profile Information"}
          </h2>

          <div className="space-y-4">
            {/* Full Name */}
            <div>
              <label className="block text-sm font-semibold mb-1">Full Name</label>
              <input
                type="text"
                name="name"
                placeholder="Enter your full name"
                value={formData.name}
                disabled={!editMode}
                onChange={handleChange}
                className={`input input-bordered w-full ${!editMode && "bg-base-200 cursor-not-allowed"}`}
              />
            </div>

            {/* Username */}
            <div>
              <label className="block text-sm font-semibold mb-1">Username</label>
              <input
                type="text"
                name="username"
                placeholder="Choose a unique username"
                value={formData.username}
                disabled={!editMode}
                onChange={handleChange}
                className={`input input-bordered w-full ${!editMode && "bg-base-200 cursor-not-allowed"}`}
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-semibold mb-1">Email Address</label>
              <input
                type="email"
                name="email"
                placeholder="example@domain.com"
                value={formData.email}
                disabled={!editMode}
                onChange={handleChange}
                className={`input input-bordered w-full ${!editMode && "bg-base-200 cursor-not-allowed"}`}
              />
            </div>

            {/* Address */}
            <div>
              <label className="block text-sm font-semibold mb-1">Address (Optional)</label>
              <input
                type="text"
                name="address"
                placeholder="Enter your current location"
                value={formData.address}
                disabled={!editMode}
                onChange={handleChange}
                className={`input input-bordered w-full ${!editMode && "bg-base-200 cursor-not-allowed"}`}
              />
            </div>

            {/* Qualification */}
            <div>
              <label className="block text-sm font-semibold mb-1">Qualification</label>
              <input
                type="text"
                name="qualification"
                placeholder="Add your education or expertise"
                value={formData.qualification}
                disabled={!editMode}
                onChange={handleChange}
                className={`input input-bordered w-full ${!editMode && "bg-base-200 cursor-not-allowed"}`}
              />
            </div>

            {/* Joined */}
            <div>
              <label className="block text-sm font-semibold mb-1">Joined Date</label>
              <input
                type="text"
                value={formData.joined}
                disabled
                className="input input-bordered w-full bg-base-200 cursor-not-allowed"
              />
            </div>
          </div>

          {/* Action Buttons */}
          <div className="mt-4 flex gap-3">
            {editMode ? (
              <>
                <button
                  onClick={handleSaveProfile}
                  disabled={saving}
                  className="btn btn-success flex items-center gap-2"
                >
                  <Save className="w-4 h-4" />
                  {saving ? "Saving..." : "Save"}
                </button>
                <button onClick={handleCancel} className="btn btn-outline btn-error flex items-center gap-2">
                  <X className="w-4 h-4" /> Cancel
                </button>
              </>
            ) : (
              <>
                <button onClick={() => setEditMode(true)} className="btn btn-primary flex items-center gap-2">
                  <Edit3 className="w-4 h-4" /> Edit
                </button>
                <button onClick={handleLogout} className="btn btn-outline flex items-center gap-2">
                  <LogOut className="w-4 h-4" /> Logout
                </button>
              </>
            )}
          </div>

          {/* Reset Password */}
          <div className="mt-8 border-t border-base-300 pt-4">
            <h3 className="text-xl font-semibold text-primary mb-4">Reset Password</h3>
            <div className="space-y-4">
              <input
                type="password"
                placeholder="Enter new password"
                name="newPassword"
                value={passwordData.newPassword}
                onChange={handlePasswordChange}
                className="input input-bordered w-full"
              />
              <input
                type="password"
                placeholder="Confirm new password"
                name="confirmPassword"
                value={passwordData.confirmPassword}
                onChange={handlePasswordChange}
                className="input input-bordered w-full"
              />
              <button
                onClick={handleResetPassword}
                disabled={passwordSaving}
                className="btn btn-warning w-full"
              >
                {passwordSaving ? "Saving..." : "Reset Password"}
              </button>
            </div>
          </div>
        </div>

        {/* Right Side - Profile Card */}
        <div className="flex flex-col items-center justify-center text-center bg-base-200 rounded-2xl p-6 shadow-inner">
          <div className="avatar mb-4">
            <div className="w-24 rounded-full ring ring-primary ring-offset-base-100 ring-offset-2">
              <User className="w-16 h-16 m-4 text-base-content/70" />
            </div>
          </div>

          <h2 className="text-2xl font-bold text-primary mb-1">{user.name}</h2>
          <p className="text-sm text-base-content/70 mb-4">@{user.username}</p>

          <div className="w-full border-t border-base-300 pt-4 space-y-3">
            <div className="flex justify-center items-center gap-2">
              <Calendar className="w-5 h-5 text-primary" />
              <p>Joined: {user.joined}</p>
            </div>
            <div className="flex justify-center items-center gap-2">
              <FileText className="w-5 h-5 text-primary" />
              <p>Total OCRs: {user.totalOCR}</p>
            </div>
            <div className="flex justify-center items-center gap-2">
              <MapPin className="w-5 h-5 text-primary" />
              <p>{user.address}</p>
            </div>
            <div className="flex justify-center items-center gap-2">
              <Book className="w-5 h-5 text-primary" />
              <p>{user.qualification}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
