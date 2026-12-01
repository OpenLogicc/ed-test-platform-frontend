import React, { useState, useEffect } from "react";

interface UserProfile {
  name: string;
  email: string;
  mobile: string;
  targetExam: string;
  targetExamYear: string;
  bio: string;
}

type StoredUser = Partial<UserProfile> & {
  fullName?: string;
  mobileNumber?: string;
  targetGoal?: string;
};

type ProfileResponse = Partial<StoredUser>;

const targetExamLabels: Record<string, string> = {
  jee: "JEE Main & Advanced",
  neet: "NEET UG",
  upsc: "UPSC CSE",
  cat: "CAT / MBA",
  gate: "GATE",
  boards: "Board Exams (Class 11-12)",
};

const getUserProfile = (user: ProfileResponse = {}): UserProfile => {
  const targetExam = user.targetExam ?? user.targetGoal ?? "";

  return {
    name: user.name ?? user.fullName ?? "",
    email: user.email ?? "",
    mobile: user.mobile ?? user.mobileNumber ?? "",
    targetExam: targetExamLabels[targetExam] ?? targetExam,
    targetExamYear: user.targetExamYear ?? "",
    bio: user.bio ?? "",
  };
};

const getSavedProfile = (): UserProfile => {
  const savedUser = localStorage.getItem("user");
  if (!savedUser) {
    return { ...getUserProfile(), targetExam: "JEE Main & Advanced" };
  }

  try {
    const profile = getUserProfile(JSON.parse(savedUser) as ProfileResponse);
    return {
      ...profile,
      targetExam: profile.targetExam || "JEE Main & Advanced",
    };
  } catch {
    return { ...getUserProfile(), targetExam: "JEE Main & Advanced" };
  }
};

interface NotificationPrefs {
  testReminders: boolean;
  mentorshipAlerts: boolean;
  weeklyAnalytics: boolean;
}

export const Settings: React.FC = () => {
  const [profile, setProfile] = useState<UserProfile>(getSavedProfile);

  const [passwords, setPasswords] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [notifications, setNotifications] = useState<NotificationPrefs>({
    testReminders: true,
    mentorshipAlerts: true,
    weeklyAnalytics: false,
  });

  const [loadingProfile, setLoadingProfile] = useState(true);
  const [savingProfile, setSavingProfile] = useState(false);
  const [savingPassword, setSavingPassword] = useState(false);

  const [statusMessage, setStatusMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const token = localStorage.getItem("token");

  useEffect(() => {
    let active = true;

    const fetchUserProfile = async () => {
      if (!token) {
        setStatusMessage({
          type: "error",
          text: "You are not logged in. Please sign in to load your profile.",
        });
        setLoadingProfile(false);
        return;
      }

      try {
        const response = await fetch(
          "http://localhost:8080/api/v1/user/profile",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        );

        if (!response.ok) {
          throw new Error("Could not load your profile from the server.");
        }

        const data = (await response.json()) as ProfileResponse;
        const updatedProfile = getUserProfile(data);
        if (!active) return;

        const savedProfile = getSavedProfile();
        const mergedProfile = {
          ...savedProfile,
          ...updatedProfile,
          name: updatedProfile.name || savedProfile.name,
          email: updatedProfile.email || savedProfile.email,
          mobile: updatedProfile.mobile || savedProfile.mobile,
          targetExam: updatedProfile.targetExam || savedProfile.targetExam,
          targetExamYear:
            updatedProfile.targetExamYear || savedProfile.targetExamYear,
          bio: updatedProfile.bio || savedProfile.bio,
        };
        setProfile(mergedProfile);
        localStorage.setItem("user", JSON.stringify(mergedProfile));
      } catch (error) {
        if (!active) return;
        setStatusMessage({
          type: "error",
          text:
            error instanceof Error
              ? `${error.message} Showing saved signup details instead.`
              : "Could not load your profile. Showing saved signup details instead.",
        });
      } finally {
        if (active) setLoadingProfile(false);
      }
    };

    fetchUserProfile();
    return () => {
      active = false;
    };
  }, [token]);

  // Save Profile Info
  const handleProfileSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMessage(null);
    setSavingProfile(true);

    try {
      const response = await fetch(
        "http://localhost:8080/api/v1/user/profile",
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(profile),
        },
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to update profile");
      }

      setStatusMessage({
        type: "success",
        text: "Profile details updated successfully.",
      });
      localStorage.setItem("user", JSON.stringify(profile));
    } catch (err: any) {
      setStatusMessage({
        type: "error",
        text: err.message || "Something went wrong while saving.",
      });
    } finally {
      setSavingProfile(false);
    }
  };

  // Change Password
  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMessage(null);

    if (passwords.newPassword !== passwords.confirmPassword) {
      setStatusMessage({
        type: "error",
        text: "New password and confirm password do not match.",
      });
      return;
    }

    if (passwords.newPassword.length < 6) {
      setStatusMessage({
        type: "error",
        text: "New password must be at least 6 characters long.",
      });
      return;
    }

    setSavingPassword(true);

    try {
      const response = await fetch(
        "http://localhost:8080/api/v1/user/change-password",
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            currentPassword: passwords.currentPassword,
            newPassword: passwords.newPassword,
          }),
        },
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to change password");
      }

      setPasswords({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });

      setStatusMessage({
        type: "success",
        text: "Password updated successfully.",
      });
    } catch (err: any) {
      setStatusMessage({
        type: "error",
        text: err.message || "Could not update password.",
      });
    } finally {
      setSavingPassword(false);
    }
  };

  const getInitials = (name: string) => {
    if (!name.trim()) return "U";
    return name
      .split(" ")
      .map((part) => part[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  if (loadingProfile) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-300 flex items-center justify-center">
        Loading your settings...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 p-6 md:p-10">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-white">Account Settings</h1>
          <p className="text-slate-400 text-sm mt-1">
            Manage your personal information, password, and notification
            preferences.
          </p>
        </div>

        {/* Status Alert */}
        {statusMessage && (
          <div
            className={`p-4 rounded-2xl border text-sm ${
              statusMessage.type === "success"
                ? "bg-emerald-500/10 border-emerald-500/40 text-emerald-300"
                : "bg-red-500/10 border-red-500/40 text-red-300"
            }`}
          >
            {statusMessage.text}
          </div>
        )}

        {/* Section 1: Personal Information */}
        <form
          onSubmit={handleProfileSave}
          className="bg-slate-800 border border-slate-800 rounded-2xl p-6 md:p-8 space-y-6"
        >
          <div className="flex items-center gap-4 pb-6 border-b border-slate-800">
            <div className="w-16 h-16 rounded-full bg-purple-500/20 border border-purple-500/50 text-purple-300 flex items-center justify-center text-xl font-bold">
              {getInitials(profile.name)}
            </div>
            <div>
              <h2 className="text-lg font-semibold text-white">
                {profile.name || "Student Profile"}
              </h2>
              <p className="text-sm text-slate-400">
                {profile.email || "No email loaded"}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Full Name */}
            <div>
              <label className="block text-sm text-slate-300 mb-1.5">
                Full Name
              </label>
              <input
                type="text"
                required
                value={profile.name}
                onChange={(e) =>
                  setProfile({ ...profile, name: e.target.value })
                }
                placeholder="Enter your full name"
                className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-purple-500"
              />
            </div>

            {/* Email (Read-only or editable based on your auth design) */}
            <div>
              <label className="block text-sm text-slate-300 mb-1.5">
                Email Address
              </label>
              <input
                type="email"
                value={profile.email}
                disabled
                className="w-full px-4 py-2.5 rounded-xl bg-slate-950/60 border border-slate-800 text-slate-400 cursor-not-allowed"
              />
              <span className="text-xs text-slate-500 mt-1 block">
                Email is linked to your login ID.
              </span>
            </div>

            {/* Mobile Number */}
            <div>
              <label className="block text-sm text-slate-300 mb-1.5">
                Mobile Number
              </label>
              <input
                type="tel"
                required
                value={profile.mobile}
                onChange={(e) =>
                  setProfile({ ...profile, mobile: e.target.value })
                }
                placeholder="9876543210"
                className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-purple-500"
              />
            </div>

            {/* Target Exam / Track */}
            <div>
              <label className="block text-sm text-slate-300 mb-1.5">
                Target Exam / Course
              </label>
              <select
                value={profile.targetExam}
                onChange={(e) =>
                  setProfile({ ...profile, targetExam: e.target.value })
                }
                className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-purple-500"
              >
                <option value="JEE Main & Advanced">JEE Main & Advanced</option>
                <option value="NEET UG">NEET UG</option>
                <option value="UPSC CSE">UPSC CSE</option>
                <option value="GATE">GATE</option>
                <option value="CAT / MBA">CAT / MBA</option>
                <option value="Board Exams (Class 11-12)">
                  Board Exams (Class 11-12)
                </option>
              </select>
            </div>

            <div>
              <span className="block text-sm text-slate-300 mb-1.5">
                Target Exam Year
              </span>
              <p className="w-full px-4 py-2.5 rounded-xl bg-slate-950/60 border border-slate-800 text-slate-300">
                {profile.targetExamYear || "Not provided"}
              </p>
            </div>
          </div>

          {/* Bio / Study Goal */}
          <div>
            <label className="block text-sm text-slate-300 mb-1.5">
              Bio / Study Goal
            </label>
            <textarea
              rows={3}
              value={profile.bio}
              onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
              placeholder="Write a short note about your target rank, subjects, or preparation goals..."
              className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-purple-500"
            />
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={savingProfile}
              className="px-6 py-2.5 rounded-xl bg-purple-500 hover:bg-purple-600 text-white font-medium transition-all duration-300 disabled:opacity-50"
            >
              {savingProfile ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </form>

        {/* Section 2: Security & Password */}
        <form
          onSubmit={handlePasswordChange}
          className="bg-slate-800 border border-slate-800 rounded-2xl p-6 md:p-8 space-y-5"
        >
          <div>
            <h2 className="text-lg font-semibold text-white">
              Change Password
            </h2>
            <p className="text-sm text-slate-400">
              Keep your account secure with a strong password.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div>
              <label className="block text-sm text-slate-300 mb-1.5">
                Current Password
              </label>
              <input
                type="password"
                required
                value={passwords.currentPassword}
                onChange={(e) =>
                  setPasswords({
                    ...passwords,
                    currentPassword: e.target.value,
                  })
                }
                placeholder="••••••••"
                className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-purple-500"
              />
            </div>

            <div>
              <label className="block text-sm text-slate-300 mb-1.5">
                New Password
              </label>
              <input
                type="password"
                required
                value={passwords.newPassword}
                onChange={(e) =>
                  setPasswords({ ...passwords, newPassword: e.target.value })
                }
                placeholder="••••••••"
                className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-purple-500"
              />
            </div>

            <div>
              <label className="block text-sm text-slate-300 mb-1.5">
                Confirm New Password
              </label>
              <input
                type="password"
                required
                value={passwords.confirmPassword}
                onChange={(e) =>
                  setPasswords({
                    ...passwords,
                    confirmPassword: e.target.value,
                  })
                }
                placeholder="••••••••"
                className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-purple-500"
              />
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={savingPassword}
              className="px-6 py-2.5 rounded-xl bg-slate-800 hover:bg-purple-500 text-white font-medium transition-all duration-300 disabled:opacity-50"
            >
              {savingPassword ? "Updating..." : "Update Password"}
            </button>
          </div>
        </form>

        {/* Section 3: Notification Preferences */}
        <div className="bg-slate-800 border border-slate-800 rounded-2xl p-6 md:p-8 space-y-4">
          <div>
            <h2 className="text-lg font-semibold text-white">
              Study & Test Notifications
            </h2>
            <p className="text-sm text-slate-400">
              Choose which updates you want to receive.
            </p>
          </div>

          <div className="divide-y divide-slate-800">
            {[
              {
                key: "testReminders" as const,
                title: "Live Test Series Reminders",
                desc: "Get notified 30 minutes before a scheduled mock test starts.",
              },
              {
                key: "mentorshipAlerts" as const,
                title: "1-to-1 Mentorship Alerts",
                desc: "Receive reminders for upcoming mentor sessions and doubt replies.",
              },
              {
                key: "weeklyAnalytics" as const,
                title: "Weekly Performance Summary",
                desc: "Get a weekly report of your test accuracy and weak chapters.",
              },
            ].map((item) => (
              <div
                key={item.key}
                className="py-4 flex items-center justify-between gap-4"
              >
                <div>
                  <p className="text-sm font-medium text-white">{item.title}</p>
                  <p className="text-xs text-slate-400">{item.desc}</p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setNotifications({
                      ...notifications,
                      [item.key]: !notifications[item.key],
                    })
                  }
                  className={`w-12 h-6 rounded-full transition-colors duration-300 p-1 ${
                    notifications[item.key] ? "bg-purple-500" : "bg-slate-700"
                  }`}
                >
                  <div
                    className={`w-4 h-4 rounded-full bg-white transition-transform duration-300 ${
                      notifications[item.key]
                        ? "translate-x-6"
                        : "translate-x-0"
                    }`}
                  />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
