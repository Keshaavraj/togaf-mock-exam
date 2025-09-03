import { Request, Response } from 'express';
import { z } from 'zod';
import { AuthService } from '@/application/services/AuthService';
import { UserRepository } from '@/domain/repositories/UserRepository';
import { AuthenticatedRequest } from '@/presentation/middleware/auth';

const registerSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
  firstName: z.string().min(1),
  lastName: z.string().min(1)
});

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1)
});

const refreshTokenSchema = z.object({
  refreshToken: z.string()
});

export class AuthController {
  constructor(
    private readonly authService: AuthService,
    private readonly userRepository: UserRepository
  ) {}

  register = async (req: Request, res: Response): Promise<void> => {
    try {
      const data = registerSchema.parse(req.body);
      
      const result = await this.authService.register(data);
      
      res.status(201).json({
        message: 'User registered successfully',
        user: result.user,
        tokens: result.tokens
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({
          error: 'Validation error',
          details: error.errors
        });
        return;
      }

      res.status(400).json({
        error: error instanceof Error ? error.message : 'Registration failed'
      });
    }
  };

  login = async (req: Request, res: Response): Promise<void> => {
    try {
      const credentials = loginSchema.parse(req.body);
      
      const result = await this.authService.login(credentials);
      
      res.json({
        message: 'Login successful',
        user: result.user,
        tokens: result.tokens
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({
          error: 'Validation error',
          details: error.errors
        });
        return;
      }

      res.status(401).json({
        error: error instanceof Error ? error.message : 'Login failed'
      });
    }
  };

  refreshToken = async (req: Request, res: Response): Promise<void> => {
    try {
      const { refreshToken } = refreshTokenSchema.parse(req.body);
      
      const tokens = await this.authService.refreshToken(refreshToken);
      
      res.json({
        message: 'Tokens refreshed successfully',
        tokens
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({
          error: 'Validation error',
          details: error.errors
        });
        return;
      }

      res.status(401).json({
        error: 'Invalid refresh token'
      });
    }
  };

  logout = async (req: Request, res: Response): Promise<void> => {
    try {
      const { refreshToken } = refreshTokenSchema.parse(req.body);
      
      await this.authService.logout(refreshToken);
      
      res.json({ message: 'Logout successful' });
    } catch (error) {
      res.status(400).json({
        error: error instanceof Error ? error.message : 'Logout failed'
      });
    }
  };

  getProfile = async (req: Request, res: Response): Promise<void> => {
    try {
      const authReq = req as AuthenticatedRequest;
      const profile = await this.userRepository.getUserProfile(authReq.user.id);
      
      if (!profile) {
        res.status(404).json({ error: 'User profile not found' });
        return;
      }

      res.json(profile);
    } catch (error) {
      res.status(500).json({
        error: error instanceof Error ? error.message : 'Failed to get profile'
      });
    }
  };

  updateProfile = async (req: Request, res: Response): Promise<void> => {
    try {
      const authReq = req as AuthenticatedRequest;
      const updateSchema = z.object({
        firstName: z.string().min(1).optional(),
        lastName: z.string().min(1).optional()
      });

      const data = updateSchema.parse(req.body);
      
      const updatedUser = await this.userRepository.update(authReq.user.id, data);
      const { password, ...userWithoutPassword } = updatedUser;
      
      res.json({
        message: 'Profile updated successfully',
        user: userWithoutPassword
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({
          error: 'Validation error',
          details: error.errors
        });
        return;
      }

      res.status(500).json({
        error: error instanceof Error ? error.message : 'Failed to update profile'
      });
    }
  };
}