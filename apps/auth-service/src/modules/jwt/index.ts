import jwt from "jsonwebtoken";

export class TokenService {
  constructor(private secret: string) {}

  public sign(payload: any, expiresIn: string | number = "1h"): string {
    return jwt.sign(payload, this.secret, { expiresIn: expiresIn as any });
  }

  public verify(token: string): any {
    try {
      return jwt.verify(token, this.secret);
    } catch {
      return null;
    }
  }
}
