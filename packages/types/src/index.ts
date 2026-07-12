export interface Merchant {
  id: string;
  name: string;
  email: string;
  shopifyStoreUrl?: string;
  createdAt: Date;
}

export interface UserSession {
  userId: string;
  merchantId: string;
  token: string;
  expiresAt: Date;
}

export interface WebhookPayload {
  topic: string;
  domain: string;
  payload: any;
}
