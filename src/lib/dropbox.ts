import { DropboxFile, DropboxAuthTokens, DropboxListFolderResult } from "@/types";

const DROPBOX_API_URL = "https://api.dropboxapi.com/2";
const DROPBOX_CONTENT_URL = "https://content.dropboxapi.com/2";
const DROPBOX_AUTH_URL = "https://www.dropbox.com/oauth2";

export class DropboxClient {
  private accessToken: string;
  private refreshToken?: string;
  private appKey: string;
  private appSecret: string;

  constructor(config: {
    accessToken: string;
    refreshToken?: string;
    appKey?: string;
    appSecret?: string;
  }) {
    this.accessToken = config.accessToken;
    this.refreshToken = config.refreshToken;
    this.appKey = config.appKey || process.env.DROPBOX_APP_KEY || "";
    this.appSecret = config.appSecret || process.env.DROPBOX_APP_SECRET || "";
  }

  // Build OAuth authorization URL
  static getAuthUrl(): string {
    const appKey = process.env.DROPBOX_APP_KEY;
    const redirectUri = process.env.DROPBOX_REDIRECT_URI;
    return `${DROPBOX_AUTH_URL}/authorize?client_id=${appKey}&redirect_uri=${encodeURIComponent(redirectUri || "")}&response_type=code&token_access_type=offline`;
  }

  // Exchange authorization code for tokens
  static async exchangeCode(code: string): Promise<DropboxAuthTokens> {
    const response = await fetch(`${DROPBOX_AUTH_URL}/oauth2/token`, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        code,
        grant_type: "authorization_code",
        client_id: process.env.DROPBOX_APP_KEY || "",
        client_secret: process.env.DROPBOX_APP_SECRET || "",
        redirect_uri: process.env.DROPBOX_REDIRECT_URI || "",
      }),
    });

    if (!response.ok) {
      throw new Error(`Dropbox auth failed: ${response.statusText}`);
    }

    const data = await response.json();
    return {
      accessToken: data.access_token,
      refreshToken: data.refresh_token,
      expiresAt: Date.now() + data.expires_in * 1000,
    };
  }

  // Refresh access token
  async refreshAccessToken(): Promise<string> {
    if (!this.refreshToken) throw new Error("No refresh token available");

    const response = await fetch("https://api.dropboxapi.com/oauth2/token", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        refresh_token: this.refreshToken,
        grant_type: "refresh_token",
        client_id: this.appKey,
        client_secret: this.appSecret,
      }),
    });

    if (!response.ok) throw new Error("Token refresh failed");

    const data = await response.json();
    this.accessToken = data.access_token;
    return data.access_token;
  }

  // Make authenticated API request
  private async apiCall(endpoint: string, body?: object, isContent = false): Promise<any> {
    const baseUrl = isContent ? DROPBOX_CONTENT_URL : DROPBOX_API_URL;

    const response = await fetch(`${baseUrl}${endpoint}`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${this.accessToken}`,
        "Content-Type": "application/json",
      },
      body: body ? JSON.stringify(body) : undefined,
    });

    if (response.status === 401 && this.refreshToken) {
      await this.refreshAccessToken();
      return this.apiCall(endpoint, body, isContent);
    }

    if (!response.ok) {
      const error = await response.text();
      throw new Error(`Dropbox API error: ${response.status} - ${error}`);
    }

    return response.json();
  }

  // List folder contents
  async listFolder(path: string): Promise<DropboxListFolderResult> {
    const data = await this.apiCall("/files/list_folder", {
      path: path === "/" ? "" : path,
      recursive: false,
      include_media_info: true,
      include_deleted: false,
      limit: 100,
    });

    return {
      entries: data.entries.map((entry: any) => this.mapEntry(entry)),
      cursor: data.cursor,
      hasMore: data.has_more,
    };
  }

  // Continue listing with cursor
  async listFolderContinue(cursor: string): Promise<DropboxListFolderResult> {
    const data = await this.apiCall("/files/list_folder/continue", { cursor });
    return {
      entries: data.entries.map((entry: any) => this.mapEntry(entry)),
      cursor: data.cursor,
      hasMore: data.has_more,
    };
  }

  // Get latest changes since cursor
  async getLatestChanges(cursor: string): Promise<DropboxListFolderResult> {
    return this.listFolderContinue(cursor);
  }

  // Get temporary download link
  async getTemporaryLink(path: string): Promise<string> {
    const data = await this.apiCall("/files/get_temporary_link", { path });
    return data.link;
  }

  // Get file metadata
  async getMetadata(path: string): Promise<DropboxFile> {
    const data = await this.apiCall("/files/get_metadata", {
      path,
      include_media_info: true,
    });
    return this.mapEntry(data);
  }

  // Get current account info
  async getCurrentAccount(): Promise<{ email: string; displayName: string }> {
    const data = await this.apiCall("/users/get_current_account");
    return {
      email: data.email,
      displayName: data.name?.display_name || "",
    };
  }

  // Map Dropbox API entry to our type
  private mapEntry(entry: any): DropboxFile {
    return {
      id: entry.id,
      name: entry.name,
      path: entry.path_display || entry.path_lower,
      size: entry.size || 0,
      modified: entry.server_modified || entry.client_modified || "",
      isFolder: entry[".tag"] === "folder",
      contentHash: entry.content_hash,
    };
  }
}
