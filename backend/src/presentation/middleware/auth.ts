import { Request, Response, NextFunction } from 'express';
import { AuthService } from '@/application/services/AuthService';

export interface AuthenticatedRequest extends Request {
  user: {
    id: string;
    email: string;
    role: string;
  };
}

export const authMiddleware = (authService: AuthService) => {
  return async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const authHeader = req.headers.authorization;
      
      if (!authHeader || !authHeader.startsWith('Bearer ')) {
        res.status(401).json({ error: 'Access token required' });
        return;
      }

      const token = authHeader.substring(7);
      const user = await authService.validateAccessToken(token);

      (req as AuthenticatedRequest).user = {
        id: user.id,
        email: user.email,
        role: user.role
      };

      next();
    } catch (error) {
      res.status(401).json({ error: 'Invalid or expired token' });
    }
  };
};

export const adminMiddleware = (req: Request, res: Response, next: NextFunction): void => {
  const authReq = req as AuthenticatedRequest;
  
  if (authReq.user.role !== 'ADMIN') {
    res.status(403).json({ error: 'Admin access required' });
    return;
  }

  next();
};

export const optionalAuth = (authService: AuthService) => {
  return async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const authHeader = req.headers.authorization;
      
      if (authHeader && authHeader.startsWith('Bearer ')) {
        const token = authHeader.substring(7);
        const user = await authService.validateAccessToken(token);

        (req as AuthenticatedRequest).user = {
          id: user.id,
          email: user.email,
          role: user.role
        };
      }

      next();
    } catch (error) {
      // For optional auth, we don't return an error, just continue without user
      next();
    }
  };
};