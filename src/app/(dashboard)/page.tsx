import Link from "next/link";

// Types for dashboard data
interface StatusCard {
  label: string;
  value: string;
  subtitle: string;
  icon: string;
  badge?: { text: string; color: string };
  showProgress?: boolean;
  progressPercent?: number;
}

interface ActivityItem {
  id: string;
  fileName: string;
  filePath: string;
  destination: string;
  timeAgo: string;
  color: string;
}

// This would come from API in production
const statusCards: StatusCard[] = [
  {
    label: "System Status",
    value: "Operational",
    subtitle: "All systems running smoothly",
    icon: "check_circle",
    badge: { text: "Active", color: "bg-tertiary-fixed text-on-tertiary-fixed" },
  },
  {
    label: "Files Synced",
    value: "1,284",
    subtitle: "This Week ( +12% from last )",
    icon: "trending_up",
  },
  {
    label: "Last Sync",
    value: "14m ago",
    subtitle: "",
    icon: "schedule",
    showProgress: true,
    progressPercent: 75,
  },
];

const recentActivity: ActivityItem[] = [
  {
    id: "1",
    fileName: "Campaign_Video_04.mp4",
    filePath: "Dropbox / Marketing / 2024",
    destination: "Main Clinic GHL",
    timeAgo: "2 minutes ago",
    color: "bg-primary-container",
  },
  {
    id: "2",
    fileName: "Summer_Promo_Final.jpg",
    filePath: "Dropbox / Assets / Social",
    destination: "Regional Hub GHL",
    timeAgo: "45 minutes ago",
    color: "bg-tertiary-container",
  },
  {
    id: "3",
    fileName: "Testimonial_Graphic_A.png",
    filePath: "Dropbox / Customer_Reviews",
    destination: "Main Clinic GHL",
    timeAgo: "1 hour ago",
    color: "bg-secondary-container",
  },
];

function StatusCardComponent(card: StatusCard) {
  return (
    <div className="bg-surface-container-lowest p-6 rounded-xl shadow-[0px_4px_20px_rgba(0,75,202,0.06)] flex flex-col justify-between min-h-[160px] border border-outline-variant/15">
      <div className="flex justify-between items-start">
        <span className="text-on-secondary-container font-medium text-sm">
          {card.label}
        </span>
        {card.badge ? (
          <span
            className={`${card.badge.color} px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider`}
          >
            {card.badge.text}
          </span>
        ) : (
          <span className="material-symbols-outlined text-primary">
            {card.icon}
          </span>
        )}
      </div>
      <div>
        <div className="text-4xl font-headline font-extrabold text-on-surface mb-1">
          {card.value}
        </div>
        {card.showProgress ? (
          <div className="w-full bg-surface-container-low h-1.5 rounded-full overflow-hidden mt-2">
            <div
              className="primary-gradient h-full rounded-full"
              style={{ width: `${card.progressPercent}%` }}
            />
          </div>
        ) : (
          <p className="text-xs text-on-secondary-container flex items-center gap-1">
            {card.icon === "check_circle" && (
              <span className="material-symbols-outlined text-xs">
                check_circle
              </span>
            )}
            {card.subtitle}
          </p>
        )}
      </div>
    </div>
  );
}

function ActivityItemComponent(item: ActivityItem) {
  const getFileIcon = (fileName: string) => {
    if (fileName.endsWith(".mp4")) return "videocam";
    if (fileName.endsWith(".jpg")) return "image";
    if (fileName.endsWith(".png")) return "photo";
    return "description";
  };

  return (
    <div className="bg-surface-container-lowest p-4 rounded-xl flex items-center justify-between transition-all hover:translate-x-1 border border-outline-variant/15">
      <div className="flex items-center gap-4">
        <div
          className={`w-12 h-12 rounded-lg ${item.color} flex items-center justify-center flex-shrink-0`}
        >
          <span className="material-symbols-outlined text-on-primary text-sm">
            {getFileIcon(item.fileName)}
          </span>
        </div>
        <div className="min-w-0">
          <p className="font-bold text-on-surface text-sm truncate">
            {item.fileName}
          </p>
          <p className="text-xs text-on-secondary-container truncate">
            {item.filePath}
          </p>
        </div>
      </div>
      <div className="hidden md:flex flex-col items-end gap-1 ml-4 flex-shrink-0">
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-on-secondary-container">
            {item.destination}
          </span>
          <span className="material-symbols-outlined text-tertiary text-sm">
            verified
          </span>
        </div>
        <span className="text-[10px] text-on-secondary-container opacity-60">
          {item.timeAgo}
        </span>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <div className="p-8 max-w-7xl mx-auto">
      {/* Hero Header */}
      <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-12">
        <div>
          <h3 className="font-headline text-3xl font-extrabold text-on-surface tracking-tight mb-2">
            Integration Dashboard
          </h3>
          <p className="text-on-secondary-container max-w-md">
            Real-time synchronization between your Dropbox media assets and GHL
            social scheduler.
          </p>
        </div>
        <button className="primary-gradient text-on-primary px-8 py-3 rounded-lg font-bold flex items-center gap-2 shadow-xl hover:scale-[0.98] transition-all whitespace-nowrap">
          <span className="material-symbols-outlined">sync</span>
          Sync Now
        </button>
      </div>

      {/* Status Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {statusCards.map((card) => (
          <StatusCardComponent key={card.label} {...card} />
        ))}
      </div>

      {/* Recent Activity */}
      <div className="bg-surface-container-low rounded-2xl p-8">
        <div className="flex items-center justify-between mb-8">
          <h4 className="font-headline text-xl font-bold text-on-surface">
            Recent Activity
          </h4>
          <Link
            href="/activity"
            className="text-primary font-semibold text-sm hover:underline"
          >
            View History
          </Link>
        </div>

        <div className="space-y-4">
          {recentActivity.map((item) => (
            <ActivityItemComponent key={item.id} {...item} />
          ))}
        </div>
      </div>
    </div>
  );
}
