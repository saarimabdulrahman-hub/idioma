"use client";

import { useState } from "react";
import { Icon } from "@/components/ui/Icons";

const SECTIONS = [
  { id: "profile", label: "Profile", icon: "settings" as const },
  { id: "account", label: "Account", icon: "dashboard" as const },
  { id: "notifications", label: "Notifications", icon: "flashcard" as const },
  { id: "billing", label: "Billing & Payments", icon: "earnings" as const },
];

export default function SettingsPage() {
  const [active, setActive] = useState("profile");

  return (
    <div className="max-w-4xl">
      <h1 className="text-3xl font-extrabold text-zinc-900 mb-8">Settings</h1>

      <div className="flex gap-8">
        {/* Sidebar nav */}
        <aside className="w-56 shrink-0">
          <nav className="space-y-0.5">
            {SECTIONS.map((section) => (
              <button
                key={section.id}
                onClick={() => setActive(section.id)}
                className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all text-left ${
                  active === section.id
                    ? "bg-teal-50 text-teal-700"
                    : "text-zinc-500 hover:text-zinc-900 hover:bg-zinc-50"
                }`}
              >
                <Icon name={section.icon} className={`w-4 h-4 ${active === section.id ? "text-teal-600" : "text-zinc-400"}`} />
                {section.label}
              </button>
            ))}
          </nav>
        </aside>

        {/* Content area */}
        <div className="flex-1 min-w-0">
          {active === "profile" && <ProfileSection />}
          {active === "account" && <AccountSection />}
          {active === "notifications" && <NotificationsSection />}
          {active === "billing" && <BillingSection />}
        </div>
      </div>
    </div>
  );
}

function ProfileSection() {
  const [name, setName] = useState("Demo User");
  const [headline, setHeadline] = useState("");
  const [bio, setBio] = useState("");
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="space-y-6">
      <div className="bg-white border border-zinc-200 rounded-2xl p-6 shadow-sm">
        <h2 className="text-lg font-bold text-zinc-900 mb-1">Public Profile</h2>
        <p className="text-sm text-zinc-500 mb-6">This information will be shown on your profile.</p>
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-zinc-700 mb-1.5 uppercase tracking-wide">Name</label>
            <input value={name} onChange={(e) => setName(e.target.value)}
              className="w-full h-11 px-4 bg-zinc-50 border border-zinc-200 rounded-xl text-zinc-900 focus:outline-none focus:border-teal-400 focus:ring-2 focus:ring-teal-100 transition-all text-sm" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-zinc-700 mb-1.5 uppercase tracking-wide">Headline</label>
            <input value={headline} onChange={(e) => setHeadline(e.target.value)} placeholder="e.g. Language enthusiast & instructor"
              className="w-full h-11 px-4 bg-zinc-50 border border-zinc-200 rounded-xl text-zinc-900 placeholder-zinc-400 focus:outline-none focus:border-teal-400 focus:ring-2 focus:ring-teal-100 transition-all text-sm" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-zinc-700 mb-1.5 uppercase tracking-wide">Bio</label>
            <textarea value={bio} onChange={(e) => setBio(e.target.value)} rows={4} placeholder="Tell learners about yourself..."
              className="w-full px-4 py-3 bg-zinc-50 border border-zinc-200 rounded-xl text-zinc-900 placeholder-zinc-400 focus:outline-none focus:border-teal-400 focus:ring-2 focus:ring-teal-100 transition-all text-sm resize-none" />
          </div>
          <button onClick={handleSave}
            className="bg-zinc-900 hover:bg-zinc-800 text-white font-semibold px-6 py-2.5 rounded-xl transition-all text-sm">
            {saved ? "Saved!" : "Save Profile"}
          </button>
        </div>
      </div>

      {/* Avatar upload placeholder */}
      <div className="bg-white border border-zinc-200 rounded-2xl p-6 shadow-sm">
        <h2 className="text-lg font-bold text-zinc-900 mb-1">Profile Photo</h2>
        <p className="text-sm text-zinc-500 mb-4">Upload a photo to personalize your account.</p>
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-teal-500 to-teal-700 flex items-center justify-center text-white text-xl font-bold">D</div>
          <button className="text-sm font-semibold text-teal-600 hover:text-teal-500 border border-teal-300 hover:border-teal-400 px-4 py-2 rounded-xl transition-all">
            Upload Image
          </button>
        </div>
      </div>
    </div>
  );
}

function AccountSection() {
  return (
    <div className="space-y-6">
      <div className="bg-white border border-zinc-200 rounded-2xl p-6 shadow-sm">
        <h2 className="text-lg font-bold text-zinc-900 mb-1">Email</h2>
        <p className="text-sm text-zinc-500 mb-4">The email associated with your account.</p>
        <div className="flex items-center gap-3">
          <input value="demo@idioma.dev" disabled
            className="flex-1 h-11 px-4 bg-zinc-100 border border-zinc-200 rounded-xl text-zinc-600 text-sm cursor-not-allowed" />
          <button className="text-sm font-semibold text-teal-600 hover:text-teal-500 border border-teal-300 px-4 py-2.5 rounded-xl transition-all whitespace-nowrap">
            Change Email
          </button>
        </div>
      </div>

      <div className="bg-white border border-zinc-200 rounded-2xl p-6 shadow-sm">
        <h2 className="text-lg font-bold text-zinc-900 mb-1">Password</h2>
        <p className="text-sm text-zinc-500 mb-4">Change your account password.</p>
        <div className="space-y-3">
          <input type="password" placeholder="Current password"
            className="w-full h-11 px-4 bg-zinc-50 border border-zinc-200 rounded-xl text-zinc-900 focus:outline-none focus:border-teal-400 text-sm" />
          <input type="password" placeholder="New password"
            className="w-full h-11 px-4 bg-zinc-50 border border-zinc-200 rounded-xl text-zinc-900 focus:outline-none focus:border-teal-400 text-sm" />
          <input type="password" placeholder="Confirm new password"
            className="w-full h-11 px-4 bg-zinc-50 border border-zinc-200 rounded-xl text-zinc-900 focus:outline-none focus:border-teal-400 text-sm" />
          <button className="bg-zinc-900 hover:bg-zinc-800 text-white font-semibold px-6 py-2.5 rounded-xl transition-all text-sm">
            Update Password
          </button>
        </div>
      </div>

      <div className="bg-white border border-zinc-200 rounded-2xl p-6 shadow-sm">
        <h2 className="text-lg font-bold text-red-600 mb-1">Danger Zone</h2>
        <p className="text-sm text-zinc-500 mb-4">Permanently delete your account and all data.</p>
        <button className="text-sm font-semibold text-red-600 border border-red-300 hover:bg-red-50 px-4 py-2 rounded-xl transition-all">
          Delete Account
        </button>
      </div>
    </div>
  );
}

function NotificationsSection() {
  const items = [
    { label: "New course announcements", desc: "Get notified when new courses are published" },
    { label: "Flashcard reminders", desc: "Daily reminders to review your flashcards" },
    { label: "Progress updates", desc: "Weekly summary of your learning progress" },
    { label: "Promotions & deals", desc: "Receive special offers and discounts" },
  ];

  return (
    <div className="bg-white border border-zinc-200 rounded-2xl p-6 shadow-sm">
      <h2 className="text-lg font-bold text-zinc-900 mb-1">Email Notifications</h2>
      <p className="text-sm text-zinc-500 mb-6">Choose what emails you want to receive.</p>
      <div className="space-y-4">
        {items.map((item) => (
          <div key={item.label} className="flex items-center justify-between py-3 border-b border-zinc-100 last:border-0">
            <div>
              <p className="text-sm font-semibold text-zinc-900">{item.label}</p>
              <p className="text-xs text-zinc-500 mt-0.5">{item.desc}</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" defaultChecked className="sr-only peer" />
              <div className="w-9 h-5 bg-zinc-200 peer-checked:bg-teal-600 rounded-full peer transition-colors after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:after:translate-x-4" />
            </label>
          </div>
        ))}
      </div>
    </div>
  );
}

function BillingSection() {
  return (
    <div className="space-y-6">
      <div className="bg-white border border-zinc-200 rounded-2xl p-6 shadow-sm">
        <h2 className="text-lg font-bold text-zinc-900 mb-1">Payment Methods</h2>
        <p className="text-sm text-zinc-500 mb-4">Manage your saved payment methods.</p>
        <div className="flex items-center gap-4 p-4 bg-zinc-50 rounded-xl border border-zinc-200">
          <div className="w-10 h-7 bg-gradient-to-br from-blue-600 to-blue-800 rounded-md" />
          <div>
            <p className="text-sm font-medium text-zinc-900">•••• 4242</p>
            <p className="text-xs text-zinc-500">Expires 12/28</p>
          </div>
          <span className="text-xs text-zinc-400 ml-auto">Default</span>
        </div>
        <button className="mt-4 text-sm font-semibold text-teal-600 hover:text-teal-500 transition-colors">
          + Add Payment Method
        </button>
      </div>

      <div className="bg-white border border-zinc-200 rounded-2xl p-6 shadow-sm">
        <h2 className="text-lg font-bold text-zinc-900 mb-1">Billing History</h2>
        <p className="text-sm text-zinc-500 mb-4">View your past invoices and transactions.</p>
        <div className="text-center py-8">
          <div className="w-12 h-12 bg-zinc-100 rounded-2xl flex items-center justify-center mx-auto mb-3">
            <Icon name="earnings" className="w-5 h-5 text-zinc-400" />
          </div>
          <p className="text-zinc-500 text-sm">No transactions yet</p>
        </div>
      </div>

      <div className="bg-white border border-zinc-200 rounded-2xl p-6 shadow-sm">
        <h2 className="text-lg font-bold text-zinc-900 mb-1">Subscription</h2>
        <p className="text-sm text-zinc-500 mb-4">You are on the free plan. No active subscription.</p>
        <button className="bg-teal-600 hover:bg-teal-500 text-white font-semibold px-6 py-2.5 rounded-xl transition-all text-sm">
          View Plans
        </button>
      </div>
    </div>
  );
}
