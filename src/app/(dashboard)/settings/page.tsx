"use client";

import { useState } from "react";
import { Trash2, Eye, EyeOff, FolderOpen, Plus } from "lucide-react";

interface TypeMapping {
  id: string;
  sourceType: string;
  destination: string;
}

interface CampaignMapping {
  id: string;
  dropboxFolder: string;
  socialChannel: string;
  itemCount: number;
}

export default function SettingsPage() {
  const [showApiKey, setShowApiKey] = useState(false);
  const [apiKey, setApiKey] = useState("ghl_sk_live_9988227766554433");
  const [subAccount, setSubAccount] = useState("Main Marketing Agency (ID: 0021)");

  const [typeMappings, setTypeMappings] = useState<TypeMapping[]>([
    { id: "1", sourceType: "Image Folder", destination: "GHL Social Post" },
    { id: "2", sourceType: "Video Assets", destination: "Media Library" },
  ]);

  const [campaignMappings, setCampaignMappings] = useState<CampaignMapping[]>([
    {
      id: "1",
      dropboxFolder: "/Campaigns/Summer2024",
      socialChannel: "Instagram Business",
      itemCount: 45,
    },
    {
      id: "2",
      dropboxFolder: "/Promos/BlackFriday",
      socialChannel: "Facebook Page",
      itemCount: 12,
    },
  ]);

  const [newCampaignFolder, setNewCampaignFolder] = useState("");
  const [newCampaignChannel, setNewCampaignChannel] = useState(
    "Instagram Business"
  );

  // Handlers for Type Mappings
  const handleDeleteTypeMapping = (id: string) => {
    setTypeMappings(typeMappings.filter((mapping) => mapping.id !== id));
  };

  const handleAddTypeMapping = () => {
    const newMapping: TypeMapping = {
      id: String(Date.now()),
      sourceType: "New Type",
      destination: "New Destination",
    };
    setTypeMappings([...typeMappings, newMapping]);
  };

  // Handlers for Campaign Mappings
  const handleDeleteCampaignMapping = (id: string) => {
    setCampaignMappings(campaignMappings.filter((mapping) => mapping.id !== id));
  };

  const handleAddCampaignMapping = () => {
    if (newCampaignFolder.trim()) {
      const newMapping: CampaignMapping = {
        id: String(Date.now()),
        dropboxFolder: newCampaignFolder,
        socialChannel: newCampaignChannel,
        itemCount: 0,
      };
      setCampaignMappings([...campaignMappings, newMapping]);
      setNewCampaignFolder("");
      setNewCampaignChannel("Instagram Business");
    }
  };

  // Form actions
  const handleSave = () => {
    console.log({
      apiKey,
      subAccount,
      typeMappings,
      campaignMappings,
    });
    // API call would go here
  };

  const handleDiscard = () => {
    // Reset form to initial state
    setApiKey("ghl_sk_live_9988227766554433");
    setSubAccount("Main Marketing Agency (ID: 0021)");
  };

  return (
    <main className="flex-1 p-8 md:p-12 bg-surface">
      <div className="max-w-6xl mx-auto space-y-12">
        {/* Section Header */}
        <div className="space-y-2">
          <h1 className="text-4xl font-bold text-on-surface font-headline">
            Integration Settings
          </h1>
          <p className="text-on-surface-variant">
            Manage your Dropbox and Go High Level configurations
          </p>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column */}
          <div className="lg:col-span-4 space-y-6">
            {/* Source Account Card */}
            <div className="bg-surface-container-lowest rounded-xl p-8 shadow-sm border border-outline-variant/15 space-y-6">
              {/* Card Header */}
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-4">
                  <div className="mt-1">
                    <span className="material-symbols-outlined text-2xl text-primary">
                      cloud
                    </span>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-on-surface font-headline">
                      Source Account
                    </h3>
                    <p className="text-sm text-on-surface-variant">
                      Dropbox Integration
                    </p>
                  </div>
                </div>
                <div className="bg-tertiary/10 text-tertiary px-3 py-1 rounded-full text-xs font-medium">
                  Connected
                </div>
              </div>

              {/* Active Folder Row */}
              <div className="flex items-center justify-between py-4 border-y border-outline-variant/15 group">
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-lg text-on-surface-variant">
                    folder
                  </span>
                  <div>
                    <p className="text-sm font-medium text-on-surface">
                      /SocialMediaPosts
                    </p>
                    <p className="text-xs text-on-surface-variant">
                      1,284 items
                    </p>
                  </div>
                </div>
                <button className="text-tertiary text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                  Edit
                </button>
              </div>

              {/* Account Row */}
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-lg text-on-surface-variant">
                  person
                </span>
                <p className="text-sm text-on-surface">admin@agency-sync.com</p>
              </div>

              {/* Reconnect Button */}
              <button className="w-full bg-secondary-container text-on-secondary-container py-3 rounded-lg font-medium text-sm flex items-center justify-center gap-2 transition-all hover:shadow-md group">
                <span className="material-symbols-outlined text-lg group-hover:animate-spin">
                  sync
                </span>
                Reconnect Dropbox
              </button>
            </div>

            {/* Sync Frequency Info Card */}
            <div className="bg-tertiary-fixed rounded-xl p-6 relative overflow-hidden">
              <div className="relative z-10">
                <h3 className="text-lg font-semibold text-on-tertiary-fixed-variant font-headline mb-2">
                  Sync Frequency
                </h3>
                <p className="text-sm text-on-tertiary-fixed-variant">
                  New files are detected and pushed every 15 minutes.
                </p>
              </div>

              {/* Background Icon */}
              <div className="absolute bottom-0 right-0 opacity-10">
                <span className="material-symbols-outlined text-7xl text-on-tertiary-fixed-variant">
                  schedule
                </span>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-8 space-y-6">
            {/* Destination Mapping Section */}
            <div className="bg-surface-container-lowest rounded-xl p-8 shadow-sm border border-outline-variant/15 space-y-6">
              {/* Section Header */}
              <div className="flex items-start gap-4">
                <span className="material-symbols-outlined text-2xl text-primary mt-1">
                  hub
                </span>
                <div>
                  <h3 className="text-lg font-semibold text-on-surface font-headline">
                    Destination Mapping
                  </h3>
                  <p className="text-sm text-on-surface-variant">
                    Go High Level Configuration
                  </p>
                </div>
              </div>

              {/* GHL API Key Input */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-on-surface">
                  GHL API Key
                </label>
                <div className="relative">
                  <input
                    type={showApiKey ? "text" : "password"}
                    value={apiKey}
                    onChange={(e) => setApiKey(e.target.value)}
                    className="w-full bg-surface-container-low rounded-lg px-4 py-3 border border-outline-variant/30 text-on-surface placeholder-on-surface-variant focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all text-sm"
                  />
                  <button
                    type="button"
                    onClick={() => setShowApiKey(!showApiKey)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-on-surface-variant hover:text-on-surface transition-colors"
                  >
                    {showApiKey ? (
                      <EyeOff className="w-5 h-5" />
                    ) : (
                      <Eye className="w-5 h-5" />
                    )}
                  </button>
                </div>
              </div>

              {/* Sub-account Selection */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-on-surface">
                  Sub-account Selection
                </label>
                <select
                  value={subAccount}
                  onChange={(e) => setSubAccount(e.target.value)}
                  className="w-full bg-surface-container-low rounded-lg px-4 py-3 border border-outline-variant/30 text-on-surface focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all text-sm appearance-none cursor-pointer"
                >
                  <option value="Main Marketing Agency (ID: 0021)">
                    Main Marketing Agency (ID: 0021)
                  </option>
                  <option value="Local Dental Clinic (ID: 4491)">
                    Local Dental Clinic (ID: 4491)
                  </option>
                  <option value="E-commerce Brand (ID: 8820)">
                    E-commerce Brand (ID: 8820)
                  </option>
                </select>
              </div>

              {/* Type Mapping Section */}
              <div className="pt-6 border-t border-outline-variant/15 space-y-4">
                <h4 className="text-xs font-bold text-on-surface-variant tracking-widest uppercase">
                  Type Mapping
                </h4>

                {/* Existing Type Mappings */}
                <div className="space-y-2">
                  {typeMappings.map((mapping) => (
                    <div
                      key={mapping.id}
                      className="flex items-center justify-between p-3 bg-surface-container-low rounded-lg group hover:bg-surface-container transition-colors"
                    >
                      <div className="flex items-center gap-3 flex-1">
                        <span className="material-symbols-outlined text-lg text-on-surface-variant">
                          folder
                        </span>
                        <div className="flex-1">
                          <p className="text-sm font-medium text-on-surface">
                            {mapping.sourceType}
                          </p>
                          <p className="text-xs text-on-surface-variant">
                            → {mapping.destination}
                          </p>
                        </div>
                      </div>
                      <button
                        onClick={() => handleDeleteTypeMapping(mapping.id)}
                        className="text-error opacity-40 hover:opacity-100 transition-opacity p-2"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>

                {/* Add New Mapping Button */}
                <button
                  onClick={handleAddTypeMapping}
                  className="w-full py-3 rounded-lg border-2 border-dashed border-outline-variant/40 text-on-surface-variant hover:border-primary/30 hover:text-primary transition-all text-sm font-medium flex items-center justify-center gap-2"
                >
                  <Plus className="w-4 h-4" />
                  Add New Mapping Rule
                </button>
              </div>
            </div>

            {/* Campaign Mapping Section */}
            <div className="bg-surface-container-lowest rounded-xl p-8 shadow-sm border border-outline-variant/15 space-y-6">
              {/* Section Header */}
              <div className="flex items-start gap-4">
                <span className="material-symbols-outlined text-2xl text-primary mt-1">
                  campaign
                </span>
                <div>
                  <h3 className="text-lg font-semibold text-on-surface font-headline">
                    Campaign Mapping
                  </h3>
                  <p className="text-sm text-on-surface-variant">
                    Link cloud folders to social channels
                  </p>
                </div>
              </div>

              {/* Campaign Mappings Table */}
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-outline-variant/15">
                      <th className="text-left py-3 px-4 font-semibold text-on-surface-variant text-xs uppercase tracking-wider">
                        Dropbox Source
                      </th>
                      <th className="text-left py-3 px-4 font-semibold text-on-surface-variant text-xs uppercase tracking-wider">
                        GHL Channel
                      </th>
                      <th className="text-right py-3 px-4 font-semibold text-on-surface-variant text-xs uppercase tracking-wider">
                        Action
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-outline-variant/15">
                    {campaignMappings.map((mapping) => (
                      <tr
                        key={mapping.id}
                        className="hover:bg-surface-container-low transition-colors"
                      >
                        <td className="py-4 px-4">
                          <div className="flex items-center gap-2">
                            <span className="material-symbols-outlined text-sm text-on-surface-variant">
                              folder_open
                            </span>
                            <span className="text-on-surface font-medium">
                              {mapping.dropboxFolder}
                            </span>
                          </div>
                        </td>
                        <td className="py-4 px-4">
                          <div className="flex items-center gap-2">
                            <div className="w-5 h-5 rounded-full bg-gradient-to-br from-pink-500 to-red-500" />
                            <span className="text-on-surface font-medium">
                              {mapping.socialChannel}
                            </span>
                          </div>
                        </td>
                        <td className="py-4 px-4 text-right">
                          <div className="flex items-center justify-end gap-3">
                            <span className="text-xs text-on-surface-variant">
                              {mapping.itemCount} items
                            </span>
                            <button
                              onClick={() =>
                                handleDeleteCampaignMapping(mapping.id)
                              }
                              className="text-error opacity-40 hover:opacity-100 transition-opacity p-1"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Add New Campaign Form */}
              <div className="pt-6 border-t border-outline-variant/15">
                <div className="p-6 rounded-lg border-2 border-dashed border-outline-variant/40 space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Dropbox Folder Input */}
                    <div className="space-y-2">
                      <label className="block text-xs font-medium text-on-surface-variant uppercase tracking-wider">
                        Dropbox Folder
                      </label>
                      <div className="relative">
                        <input
                          type="text"
                          placeholder="/Campaigns/NewCampaign"
                          value={newCampaignFolder}
                          onChange={(e) => setNewCampaignFolder(e.target.value)}
                          className="w-full bg-surface-container-low rounded-lg px-4 py-3 pl-10 border border-outline-variant/30 text-on-surface placeholder-on-surface-variant focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all text-sm"
                        />
                        <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-lg">
                          folder_open
                        </span>
                      </div>
                    </div>

                    {/* Social Channel Select */}
                    <div className="space-y-2">
                      <label className="block text-xs font-medium text-on-surface-variant uppercase tracking-wider">
                        Social Channel
                      </label>
                      <select
                        value={newCampaignChannel}
                        onChange={(e) => setNewCampaignChannel(e.target.value)}
                        className="w-full bg-surface-container-low rounded-lg px-4 py-3 border border-outline-variant/30 text-on-surface focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all text-sm appearance-none cursor-pointer"
                      >
                        <option value="Instagram Business">
                          Instagram Business
                        </option>
                        <option value="Facebook Page">Facebook Page</option>
                        <option value="LinkedIn Company">
                          LinkedIn Company
                        </option>
                        <option value="X Twitter">X Twitter</option>
                        <option value="TikTok">TikTok</option>
                      </select>
                    </div>
                  </div>

                  {/* Add New Campaign Button */}
                  <button
                    onClick={handleAddCampaignMapping}
                    className="w-full bg-surface-container-lowest border border-primary text-primary py-3 rounded-lg font-medium text-sm hover:bg-primary hover:text-on-primary transition-all flex items-center justify-center gap-2"
                  >
                    <Plus className="w-4 h-4" />
                    Add New Campaign Mapping
                  </button>
                </div>
              </div>
            </div>

            {/* Form Actions */}
            <div className="flex items-center justify-end gap-3">
              <button
                onClick={handleDiscard}
                className="px-6 py-3 text-on-surface-variant font-medium text-sm hover:text-on-surface transition-colors"
              >
                Discard
              </button>
              <button
                onClick={handleSave}
                className="px-8 py-3 bg-gradient-to-r from-primary to-primary-container text-on-primary rounded-lg font-medium text-sm shadow-md hover:shadow-lg transition-shadow"
              >
                Save Configuration
              </button>
            </div>
          </div>
        </div>

        {/* Footer Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8 border-t border-outline-variant/15">
          {/* Last Sync */}
          <div className="flex items-center gap-4 p-4 bg-surface-container-low rounded-lg">
            <div className="flex-1">
              <p className="text-xs text-on-surface-variant uppercase tracking-wider font-medium">
                Last Sync
              </p>
              <p className="text-lg font-semibold text-on-surface">
                4 minutes ago
              </p>
            </div>
            <span className="material-symbols-outlined text-2xl text-primary">
              published_with_changes
            </span>
          </div>

          {/* Files Transferred */}
          <div className="flex items-center gap-4 p-4 bg-surface-container-low rounded-lg">
            <div className="flex-1">
              <p className="text-xs text-on-surface-variant uppercase tracking-wider font-medium">
                Files Transferred
              </p>
              <p className="text-lg font-semibold text-on-surface">
                1,284 total
              </p>
            </div>
            <span className="material-symbols-outlined text-2xl text-primary">
              data_usage
            </span>
          </div>

          {/* Status */}
          <div className="flex items-center gap-4 p-4 bg-surface-container-low rounded-lg">
            <div className="flex-1">
              <p className="text-xs text-on-surface-variant uppercase tracking-wider font-medium">
                Status
              </p>
              <p className="text-lg font-semibold text-tertiary">
                Active & Secured
              </p>
            </div>
            <span className="material-symbols-outlined text-2xl text-tertiary">
              verified_user
            </span>
          </div>
        </div>
      </div>
    </main>
  );
}
