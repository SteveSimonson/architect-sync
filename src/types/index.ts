// Dropbox types
export interface DropboxFile {
  id: string;
  name: string;
  path: string;
  size: number;
  modified: string;
  isFolder: boolean;
  contentHash?: string;
  thumbnailLink?: string;
}

export interface DropboxAuthTokens {
  accessToken: string;
  refreshToken: string;
  expiresAt: number;
}

export interface DropboxListFolderResult {
  entries: DropboxFile[];
  cursor: string;
  hasMore: boolean;
}

// GHL types
export interface GHLSocialPost {
  id?: string;
  locationId: string;
  type: string;
  caption?: string;
  mediaUrls: string[];
  scheduledAt?: string;
  status?: string;
  socialMediaAccountIds: string[];
}

export interface GHLMediaUploadResult {
  id: string;
  url: string;
  name: string;
  type: string;
}

export interface GHLSubAccount {
  id: string;
  name: string;
  email?: string;
}

// App types
export interface IntegrationConfig {
  id: string;
  name: string;
  dropboxFolder: string;
  dropboxAccount: string;
  dropboxToken?: string;
  dropboxRefresh?: string;
  ghlApiKey: string;
  ghlSubAccountId: string;
  ghlSubAccountName: string;
  syncFrequency: number;
  isActive: boolean;
}

export interface TypeMappingConfig {
  id: string;
  sourceType: string;
  destination: string;
}

export interface CampaignMappingConfig {
  id: string;
  dropboxFolder: string;
  socialChannel: string;
  itemCount: number;
}

export interface SyncLogEntry {
  id: string;
  fileName: string;
  filePath: string;
  fileType: string;
  sourceFolder: string;
  destination: string;
  status: "synced" | "pending" | "failed";
  ghlPostId?: string;
  syncedAt: string;
}

export interface SyncStatus {
  isRunning: boolean;
  lastSyncAt: string | null;
  filesTotal: number;
  cursor: string | null;
}

export interface DashboardStats {
  systemStatus: "operational" | "degraded" | "offline";
  filesSynced: number;
  filesSyncedChange: number;
  lastSyncMinutes: number;
  syncProgress: number;
}
