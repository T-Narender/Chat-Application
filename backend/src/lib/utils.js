import jwt from 'jsonwebtoken';

export const generateToken = (userId, res) => {
  const token = jwt.sign({ userId }, process.env.JWT_SECRET, {
    expiresIn: '7d'
  });

  res.cookie('jwt',token,{
    httpOnly: true,// Prevent JavaScript access to the cookie
    secure: process.env.NODE_ENV !=='development',// Use secure cookies in production
    sameSite: 'Strict', // Prevent CSRF attacks
    maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days in milliseconds
  })
  return token;
} 
