import { PrismaClient } from '@prisma/client';
import { UserRepository } from '@/domain/repositories/UserRepository';
import { JwtService, JwtPayload } from '@/infrastructure/auth/JwtService';
import { User, CreateUserData, LoginCredentials, AuthTokens } from '@/domain/entities/User';

export class AuthService {
  constructor(
    private readonly userRepository: UserRepository,
    private readonly jwtService: JwtService,
    private readonly prisma: PrismaClient
  ) {}

  async register(data: CreateUserData): Promise<{ user: Omit<User, 'password'>; tokens: AuthTokens }> {
    // Check if user already exists
    const existingUser = await this.userRepository.findByEmail(data.email);
    if (existingUser) {
      throw new Error('User already exists with this email');
    }

    // Create user
    const user = await this.userRepository.create(data);

    // Generate tokens
    const tokens = await this.generateTokensForUser(user);

    // Remove password from response
    const { password, ...userWithoutPassword } = user;
    
    return { user: userWithoutPassword, tokens };
  }

  async login(credentials: LoginCredentials): Promise<{ user: Omit<User, 'password'>; tokens: AuthTokens }> {
    // Find user by email
    const user = await this.userRepository.findByEmail(credentials.email);
    if (!user) {
      throw new Error('Invalid email or password');
    }

    // Verify password
    const isPasswordValid = await this.userRepository.comparePassword(credentials.password, user.password);
    if (!isPasswordValid) {
      throw new Error('Invalid email or password');
    }

    // Generate tokens
    const tokens = await this.generateTokensForUser(user);

    // Remove password from response
    const { password, ...userWithoutPassword } = user;
    
    return { user: userWithoutPassword, tokens };
  }

  async refreshToken(refreshToken: string): Promise<AuthTokens> {
    try {
      // Verify refresh token
      const payload = this.jwtService.verifyRefreshToken(refreshToken);

      // Check if refresh token exists in database
      const storedToken = await this.prisma.refreshToken.findUnique({
        where: { 
          token: refreshToken,
          expiresAt: { gt: new Date() }
        },
        include: { user: true }
      });

      if (!storedToken) {
        throw new Error('Invalid refresh token');
      }

      // Delete old refresh token
      await this.prisma.refreshToken.delete({
        where: { id: storedToken.id }
      });

      // Generate new tokens
      return await this.generateTokensForUser(storedToken.user);
    } catch (error) {
      throw new Error('Invalid refresh token');
    }
  }

  async logout(refreshToken: string): Promise<void> {
    await this.prisma.refreshToken.deleteMany({
      where: { token: refreshToken }
    });
  }

  async validateAccessToken(token: string): Promise<User> {
    const payload = this.jwtService.verifyAccessToken(token);
    const user = await this.userRepository.findById(payload.userId);
    
    if (!user) {
      throw new Error('User not found');
    }

    return user;
  }

  private async generateTokensForUser(user: User): Promise<AuthTokens> {
    // Create refresh token record
    const refreshTokenRecord = await this.prisma.refreshToken.create({
      data: {
        token: '', // Will be updated below
        userId: user.id,
        expiresAt: this.jwtService.getRefreshTokenExpiration()
      }
    });

    // Generate JWT tokens
    const jwtPayload: JwtPayload = {
      userId: user.id,
      email: user.email,
      role: user.role
    };

    const tokens = this.jwtService.generateTokens(jwtPayload, refreshTokenRecord.id);

    // Update refresh token with actual token value
    await this.prisma.refreshToken.update({
      where: { id: refreshTokenRecord.id },
      data: { token: tokens.refreshToken }
    });

    return tokens;
  }

  async cleanupExpiredTokens(): Promise<void> {
    await this.prisma.refreshToken.deleteMany({
      where: {
        expiresAt: { lt: new Date() }
      }
    });
  }
}