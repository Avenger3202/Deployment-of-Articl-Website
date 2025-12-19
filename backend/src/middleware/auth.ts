import { Request, Response, NextFunction } from 'express';
import admin from 'firebase-admin';
import { config } from '../config';
import { HTTP_STATUS, ERROR_MESSAGES } from '../../../shared/constants';

// Initialize Firebase Admin
if (!admin.apps.length && config.firebase.projectId && config.firebase.privateKey && config.firebase.clientEmail) {
  try {
    admin.initializeApp({
      credential: admin.credential.cert({
        projectId: config.firebase.projectId,
        privateKey: config.firebase.privateKey,
        clientEmail: config.firebase.clientEmail,
      }),
    });
    console.log('✓ Firebase Admin initialized');
  } catch (error) {
    console.warn('⚠️  Firebase Admin initialization failed:', error);
  }
} else {
  console.warn('⚠️  Firebase credentials not configured - authentication will not work');
}

// Extend Express Request type
declare global {
  namespace Express {
    interface Request {
      user?: {
        uid: string;
        email: string;
        role: 'admin' | 'user';
      };
    }
  }
}

/**
 * Verify Firebase ID token
 */
export const authenticateUser = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const authHeader = req.headers.authorization;
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(HTTP_STATUS.UNAUTHORIZED).json({
        success: false,
        error: ERROR_MESSAGES.UNAUTHORIZED,
      });
    }
    
    const token = authHeader.split('Bearer ')[1];
    
    // Verify token with Firebase
    const decodedToken = await admin.auth().verifyIdToken(token);
    
    // Check if user is admin
    const isAdmin = config.adminEmails.includes(decodedToken.email || '');
    
    // Attach user to request
    req.user = {
      uid: decodedToken.uid,
      email: decodedToken.email || '',
      role: isAdmin ? 'admin' : 'user',
    };
    
    next();
  } catch (error) {
    console.error('Authentication error:', error);
    return res.status(HTTP_STATUS.UNAUTHORIZED).json({
      success: false,
      error: ERROR_MESSAGES.UNAUTHORIZED,
    });
  }
};

/**
 * Require admin role
 */
export const requireAdmin = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  if (!req.user) {
    return res.status(HTTP_STATUS.UNAUTHORIZED).json({
      success: false,
      error: ERROR_MESSAGES.UNAUTHORIZED,
    });
  }
  
  if (req.user.role !== 'admin') {
    return res.status(HTTP_STATUS.FORBIDDEN).json({
      success: false,
      error: ERROR_MESSAGES.FORBIDDEN,
    });
  }
  
  next();
};

/**
 * Optional authentication (doesn't fail if no token)
 */
export const optionalAuth = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const authHeader = req.headers.authorization;
    
    if (authHeader && authHeader.startsWith('Bearer ')) {
      const token = authHeader.split('Bearer ')[1];
      const decodedToken = await admin.auth().verifyIdToken(token);
      const isAdmin = config.adminEmails.includes(decodedToken.email || '');
      
      req.user = {
        uid: decodedToken.uid,
        email: decodedToken.email || '',
        role: isAdmin ? 'admin' : 'user',
      };
    }
  } catch (error) {
    // Silently fail for optional auth
    console.log('Optional auth failed, continuing without user');
  }
  
  next();
};
