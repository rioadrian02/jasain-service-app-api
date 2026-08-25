import jwt from 'jsonwebtoken';

class TokenManager {
    generateAccessToken(payload) {
        return jwt.sign(payload, process.env.ACCESS_TOKEN_KEY);
    }

    generateRefreshToken(payload) {
        return jwt.sign(payload, process.env.REFRESH_TOKEN_KEY);
    }
}

export default TokenManager;