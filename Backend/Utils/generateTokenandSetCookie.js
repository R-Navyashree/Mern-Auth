import jwt from 'jsonwebtoken';

export const generateTokenandSetCookie = (res, userId) => {
    const token = jwt.sign({ id: userId }, process.env.JWT_SECRET, { expiresIn: '1d' });
    
    res.cookie('token', token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        samesite:"strict" ,// Use secure cookies in production
        maxAge: 24 * 60 * 60 * 1000 // 1 day
    });

    return token;
}