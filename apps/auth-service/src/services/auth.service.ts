import bcrypt from "bcryptjs";
import { MerchantRepository } from "../repositories/merchant.repository";
import { TokenService } from "../modules/jwt";

export class AuthService {
  constructor(
    private merchantRepo: MerchantRepository,
    private tokenService: TokenService
  ) {}

  public async signup(data: { name: string; email: string; password: string; shopifyStoreUrl?: string }) {
    const existing = await this.merchantRepo.findByEmail(data.email);
    if (existing) {
      throw new Error("Merchant already exists with this email");
    }

    const salt = await bcrypt.genSalt(10);
    const hash = await bcrypt.hash(data.password, salt);

    const merchant = await this.merchantRepo.create({
      name: data.name,
      email: data.email,
      passwordHash: hash,
      shopifyStoreUrl: data.shopifyStoreUrl
    });

    const token = this.tokenService.sign({ id: merchant.id, email: merchant.email });

    return { merchant, token };
  }

  public async login(email: string, passwordHash: string) {
    const merchant = await this.merchantRepo.findByEmail(email);
    if (!merchant) {
      throw new Error("Invalid email or password");
    }

    const isMatch = await bcrypt.compare(passwordHash, merchant.passwordHash);
    if (!isMatch) {
      throw new Error("Invalid email or password");
    }

    const token = this.tokenService.sign({ id: merchant.id, email: merchant.email });

    return { merchant, token };
  }
}
