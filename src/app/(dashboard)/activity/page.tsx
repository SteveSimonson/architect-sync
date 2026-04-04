"use client";

import { useState } from "react";

interface ActivityLogItem {
  id: string;
  fileName: string;
  source: string;
  destination: string;
  status: "synced" | "pending" | "failed";
  timestamp: string;
  fileType: string;
  color: string;
}

const allActivityItems: ActivityLogItem[] = [
  {
    id: "1",
    fileName: "Campaign_Video_04.mp4",
    source: "Dropbox / Marketing / 2024",
    destination: "Main Clinic GHL",
    status: "synced",
    timestamp: "2 minutes ago",
    fileType: "video",
    color: "bg-primary-container",
  },
  {
    id: "2",
    fileName: "Summer_Promo_Final.jpg",
    source: "Dropbox / Assets / Social",
    destination: "Regional Hub GHL",
    status: "synced",
    timestamp: "45 minutes ago",
    fileType: "image",
    color: "bg-tertiary-container",
  },
  {
    id: "3",
    fileName: "Testimonial_Graphic_A.png",
    source: "Dropbox / Customer_Reviews",
    destination: "Main Clinic GHL",
    status: "synced",
    timestamp: "1 hour ago",
    fileType: "image",
    color: "bg-secondary-container",
  },
  {
    id: "4",
    fileName: "Q2_Report_Update.pdf",
    source: "Dropbox / Reports / Q2",
    destination: "Regional Hub GHL",
    status: "pending",
    timestamp: "2 hours ago",
    fileType: "document",
    color: "bg-primary-container",
  },
  {
    id: "5",
    fileName: "Service_Highlight_Reel.mp4",
    source: "Dropbox / Marketing / Video",
    destination: "Main Clinic GHL",
    status: "synced",
    timestamp: "3 hours ago",
    fileType: "video",
    color: "bg-error-container",
  },
  {
    id: "6",
    fileName: "Broken_Link_Image.jpg",
    source: "Dropbox / Assets / Archive",
    destination: "Regional Hub GHL",
    status: "failed",
    timestamp: "4 hours ago",
    fileType: "image",
    color: "bg-error-container",
  },
  {
    id: "7",
    fileName: "Patient_Testimonial_V2.mp4",
    source: "Dropbox / Content / Reviews",
    destination: "Main Clinic GHL",
    status: "synced",
    timestamp: "5 hours ago",
    fileType: "video",
    color: "bg-primary-container",
  },
  {
    id: "8",
    fileName: "Social_Ad_Creative_Set.zip",
    source: "Dropbox / Marketing / Ads",
    destination: "Regional Hub GHL",
    status: "pending",
    timestamp: "6 hours ago",
    fileType: "document",
    color: "bg-secondary-container",
  },
  {
    id: "9",
    fileName: "Before_After_Montage.jpg",
    source: "Dropbox / Portfolio / Results",
    destination: "Main Clinic GHL",
    status: "synced",
    timestamp: "8 hours ago",
    fileType: "image",
    color: "bg-tertiary-container",
  },
  {
    id: "10",
    fileName: "Promo_Code_Banner.png",
    source: "Dropbox / Assets / Banners",
    destination: "Main Clinic GHL",
    status: "synced",
    timestamp: "1 day ago",
    fileType: "image",
    color: "bg-primary-container",
  },
];

const fileTypeOptions = [
  { value: "all", label: "All Files" },
  { value: "video", label: "Video" },
  { value: "image", label: "Image" },
  { value: "document", label: "Document" },
];

const statusOptions = [
  { value: "all", label: "All Status" },
  { value: "synced", label: "Synced" },
  { value: "pending", label: "Pending" },
  { value: "failed", label: "Failed" },
];

function getFileIcon(fileType: string) {
  switch (fileType) {
    case "video":
      return "videocam";
    case "image":
      return "image";
    case "document":
      return "description";
    default:
      return "file_present";
  }
}

function getStatusBadgeStyles(status: string) {
  switch (status) {
    case "synced":
      return "bg-secondary-container text-on-secondary-container";
    case "pending":
      return "bg-tertiary-container text-on-tertiary-container";
    case "failed":
      return "bg-error-container text-on-error-container";
    default:
      return "bg-surface-container text-on-surface";
  }
}

function getStatusIcon(status: string) {
  switch (status) {
    case "synced":
      return "check_circle";
    case "pending":
      return "schedule";
    case "failed":
      return "error";
    default:
      return "help";
  }
}

export default function ActivityLogPage() {
  const [selectedFileType, setSelectedFileType] = useState("all");
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const filteredItems = allActivityItems.filter((item) => {
    const matchesFileType =
      selectedFileType === "all" || item.fileType === selectedFileType;
    const matchesStatus =
      selectedStatus === "all" || item.status === selectedStatus;
    const matchesSearch =
      item.fileName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.source.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.destination.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesFileType && matchesStatus && matchesSearch;
  });

  const totalPages = Math.ceil(filteredItems.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedItems = filteredItems.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  const handlePageChange = (newPage: number) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
    }
  };

  return (
    <div className="p-8 max-w-7xl mx-auto">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="font-headline text-4xl font-extrabold text-on-surface tracking-tight mb-2">
          Activity Log
        </h1>
        <p className="text-on-secondary-container max-w-2xl">
          View the complete history of all file synchronizations between Dropbox
          and GHL. Filter by file type, status, or search by filename.
        </p>
      </div>

      {/* Filter Bar */}
      <div className="bg-surface-container-low rounded-2xl p-6 mb-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {/* Search */}
          <div className="md:col-span-2">
            <label className="block text-on-surface font-semibold text-sm mb-2">
              Search
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 material-symbols-outlined text-on-secondary-container">
                search
              </span>
              <input
                type="text"
                placeholder="Search by filename, path, or destination..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full pl-10 pr-4 py-2.5 bg-surface-container-lowest rounded-lg border border-outline-variant/15 text-on-surface placeholder-on-secondary-container focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>

          {/* File Type Filter */}
          <div>
            <label className="block text-on-surface font-semibold text-sm mb-2">
              File Type
            </label>
            <select
              value={selectedFileType}
              onChange={(e) => {
                setSelectedFileType(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full px-4 py-2.5 bg-surface-container-lowest rounded-lg border border-outline-variant/15 text-on-surface focus:outline-none focus:ring-2 focus:ring-primary cursor-pointer"
            >
              {fileTypeOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          {/* Status Filter */}
          <div>
            <label className="block text-on-surface font-semibold text-sm mb-2">
              Status
            </label>
            <select
              value={selectedStatus}
              onChange={(e) => {
                setSelectedStatus(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full px-4 py-2.5 bg-surface-container-lowest rounded-lg border border-outline-variant/15 text-on-surface focus:outline-none focus:ring-2 focus:ring-primary cursor-pointer"
            >
              {statusOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Activity List */}
      <div className="space-y-3">
        {paginatedItems.length > 0 ? (
          paginatedItems.map((item) => (
            <div
              key={item.id}
              className="bg-surface-container-lowest p-4 rounded-xl border border-outline-variant/15 hover:shadow-[0px_4px_20px_rgba(0,75,202,0.06)] transition-all"
            >
              <div className="flex items-center justify-between gap-4">
                {/* File Info */}
                <div className="flex items-center gap-4 flex-1 min-w-0">
                  <div
                    className={`w-12 h-12 rounded-lg ${item.color} flex items-center justify-center flex-shrink-0`}
                  >
                    <span className="material-symbols-outlined text-on-primary text-sm">
                      {getFileIcon(item.fileType)}
                    </span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-bold text-on-surface text-sm truncate">
                      {item.fileName}
                    </p>
                    <p className="text-xs text-on-secondary-container truncate">
                      {item.source}
                    </p>
                  </div>
                </div>

                {/* Destination */}
                <div className="hidden lg:flex flex-col gap-1 flex-shrink-0 text-right min-w-[140px]">
                  <p className="text-xs font-semibold text-on-secondary-container">
                    {item.destination}
                  </p>
                  <p className="text-[10px] text-on-secondary-container opacity-60">
                    {item.timestamp}
                  </p>
                </div>

                {/* Status Badge */}
                <div className="flex items-center gap-2 flex-shrink-0">
                  <span
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 ${getStatusBadgeStyles(item.status)}`}
                  >
                    <span className="material-symbols-outlined text-xs">
                      {getStatusIcon(item.status)}
                    </span>
                    <span className="capitalize">{item.status}</span>
                  </span>
                </div>
              </div>

              {/* Mobile Details */}
              <div className="lg:hidden mt-3 pt-3 border-t border-outline-variant/15 flex justify-between text-xs text-on-secondary-container">
                <div>
                  <p className="font-semibold">{item.destination}</p>
                  <p className="opacity-60">{item.timestamp}</p>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="bg-surface-container-lowest p-12 rounded-xl border border-outline-variant/15 text-center">
            <span className="material-symbols-outlined text-4xl text-on-secondary-container mb-4 block opacity-50">
              folder_open
            </span>
            <p className="text-on-secondary-container font-semibold">
              No activities found
            </p>
            <p className="text-xs text-on-secondary-container opacity-60 mt-1">
              Try adjusting your filters or search query
            </p>
          </div>
        )}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="mt-8 flex items-center justify-between">
          <p className="text-sm text-on-secondary-container">
            Showing {startIndex + 1} to{" "}
            {Math.min(startIndex + itemsPerPage, filteredItems.length)} of{" "}
            {filteredItems.length} activities
          </p>
          <div className="flex items-center gap-2">
            <button
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className="px-4 py-2 rounded-lg border border-outline-variant/15 text-on-surface font-semibold text-sm disabled:opacity-50 disabled:cursor-not-allowed hover:bg-surface-container-low transition-colors"
            >
              <span className="material-symbols-outlined">
                navigate_before
              </span>
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                onClick={() => handlePageChange(page)}
                className={`px-3 py-2 rounded-lg font-semibold text-sm transition-colors ${
                  currentPage === page
                    ? "primary-gradient text-on-primary"
                    : "border border-outline-variant/15 text-on-surface hover:bg-surface-container-low"
                }`}
              >
                {page}
              </button>
            ))}

            <button
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="px-4 py-2 rounded-lg border border-outline-variant/15 text-on-surface font-semibold text-sm disabled:opacity-50 disabled:cursor-not-allowed hover:bg-surface-container-low transition-colors"
            >
              <span className="material-symbols-outlined">
                navigate_next
              </span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
