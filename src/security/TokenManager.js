import jwt from 'jsonwebtoken';
import InvariantError from '../exceptions/InvariantError.js';

class TokenManager {
    generateAccessToken(payload) {
        return jwt.sign(payload, process.env.ACCESS_TOKEN_KEY, {
            expiresIn: '15m'
        });
    }

    generateRefreshToken(payload) {
        return jwt.sign(payload, process.env.REFRESH_TOKEN_KEY, {
            expiresIn: '7d'
        });
    }

    verify(accessToken) {
        try {
            const payload = jwt.verify(accessToken, process.env.ACCESS_TOKEN_KEY);
            return payload;
        } catch(error) {
            console.log(error);
            throw new InvariantError('Access token is not valid');
        }
    }

    verifyRefreshToken(refreshToken) {
        try {
            const payload = jwt.verify(refreshToken, process.env.REFRESH_TOKEN_KEY);
            return payload;
        } catch(error) {
            console.log(error);
            throw new InvariantError('Refresh token is not valid');
        }
    }
}

export default TokenManager;