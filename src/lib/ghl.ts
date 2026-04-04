import { GHLSocialPost, GHLMediaUploadResult, GHLSubAccount } from "@/types";

const GHL_BASE_URL = "https://services.leadconnectorhq.com";

export class GHLClient {
  private apiKey: string;
  private locationId: string;

  constructor(config: { apiKey: string; locationId: string }) {
    this.apiKey = config.apiKey;
    this.locationId = config.locationId;
  }

  // Make authenticated request
  private async apiCall(
    endpoint: string,
    method: string = "GET",
    body?: any,
    isFormData: boolean = false
  ): Promise<any> {
    const headers: Record<string, string> = {
      Authorization: `Bearer ${this.apiKey}`,
      Version: "2021-07-28",
    };

    if (!isFormData) {
      headers["Content-Type"] = "application/json";
    }

    const response = await fetch(`${GHL_BASE_URL}${endpoint}`, {
      method,
      headers,
      body: isFormData ? body : body ? JSON.stringify(body) : undefined,
    });

    if (!response.ok) {
      const error = await response.text();
      throw new Error(`GHL API error: ${response.status} - ${error}`);
    }

    return response.json();
  }

  // Upload media file from URL to GHL media library
  async uploadMediaFromUrl(
    fileUrl: string,
    fileName: string
  ): Promise<GHLMediaUploadResult> {
    // First download the file, then upload to GHL
    const fileResponse = await fetch(fileUrl);
    if (!fileResponse.ok) throw new Error("Failed to download file");

    const blob = await fileResponse.blob();
    const formData = new FormData();
    formData.append("file", blob, fileName);
    formData.append("hosted", "true");

    const data = await this.apiCall(
      `/medias/upload-file`,
      "POST",
      formData,
      true
    );

    return {
      id: data.id || data.fileId,
      url: data.url || data.fileUrl,
      name: fileName,
      type: data.type || "file",
    };
  }

  // Create a social media post
  async createSocialPost(post: GHLSocialPost): Promise<{ id: string }> {
    const data = await this.apiCall(
      `/social-media-posting/${this.locationId}/posts`,
      "POST",
      {
        type: post.type || "post",
        caption: post.caption || "",
        mediaUrls: post.mediaUrls,
        status: post.scheduledAt ? "scheduled" : "draft",
        scheduledAt: post.scheduledAt,
        socialMediaAccountIds: post.socialMediaAccountIds,
      }
    );

    return { id: data.id || data.postId };
  }

  // Get social media accounts for the location
  async getSocialAccounts(): Promise<
    Array<{ id: string; name: string; platform: string; type: string }>
  > {
    const data = await this.apiCall(
      `/social-media-posting/${this.locationId}/accounts`
    );

    return (data.accounts || data.socialMediaAccounts || []).map(
      (acc: any) => ({
        id: acc.id,
        name: acc.name || acc.accountName,
        platform: acc.platform || acc.type,
        type: acc.type,
      })
    );
  }

  // List available locations/sub-accounts
  async listLocations(): Promise<GHLSubAccount[]> {
    const data = await this.apiCall("/locations/search", "POST", {
      limit: 100,
    });

    return (data.locations || []).map((loc: any) => ({
      id: loc.id,
      name: loc.name,
      email: loc.email,
    }));
  }

  // Get location details
  async getLocation(): Promise<GHLSubAccount> {
    const data = await this.apiCall(`/locations/${this.locationId}`);
    return {
      id: data.location?.id || this.locationId,
      name: data.location?.name || "Unknown",
      email: data.location?.email,
    };
  }

  // Upload media and create a social post in one step
  async syncFileToSocialPost(
    fileUrl: string,
    fileName: string,
    socialAccountIds: string[],
    caption?: string,
    scheduledAt?: string
  ): Promise<{ mediaId: string; postId: string }> {
    // Step 1: Upload media
    const media = await this.uploadMediaFromUrl(fileUrl, fileName);

    // Step 2: Create post
    const post = await this.createSocialPost({
      locationId: this.locationId,
      type: "post",
      caption: caption || fileName,
      mediaUrls: [media.url],
      scheduledAt,
      socialMediaAccountIds: socialAccountIds,
    });

    return { mediaId: media.id, postId: post.id };
  }

  // Upload media file only (to media library)
  async syncFileToMediaLibrary(
    fileUrl: string,
    fileName: string
  ): Promise<GHLMediaUploadResult> {
    return this.uploadMediaFromUrl(fileUrl, fileName);
  }
}
