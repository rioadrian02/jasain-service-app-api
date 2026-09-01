import response from "../../utils/response.js";
import UserRepository from "../users/user-repository.js";
import AuthenticationRepository from "./authentication-repository.js";
import AuthenticationError from '../../exceptions/AuthenticationError.js';
import TokenManager from "../../security/TokenManager.js";
import NotFoundError from "../../exceptions/NotFoundError.js";

class AuthenticationHandler {
    constructor() {
        this._authenticationRepository = new AuthenticationRepository();
        this._userRepository = new UserRepository();
        this._tokenManager = new TokenManager();

        this.login = this.login.bind(this);
        this.refreshAccessToken = this.refreshAccessToken.bind(this);
        this.logout = this.logout.bind(this);
    }

    async login(req, res, next) {
        try {
            const { email, password } = req.validated;

            const user = await this._userRepository.verifyUserCredential(email, password);

            if(!user) {
                return next(new AuthenticationError('Kredensial yang anda berikan salah'));
            }

            const accessToken = this._tokenManager.generateAccessToken(user);
            const refreshToken = this._tokenManager.generateRefreshToken(user);

            await this._authenticationRepository.addRefreshToken(refreshToken, user.id);

            return response(res, 201, "Authentication Berhasil ditambahkan", {
                accessToken,
                refreshToken
            });
        } catch(error) {
            next(error);
        }
    }

    async refreshAccessToken(req, res, next) {
        try {
            // ambil refresh token dari request
            const { refreshToken } = req.body;

            // verifikasi apakah refresh token ada di database
            const result = await this._authenticationRepository.checkAvailabilityToken(refreshToken);

            // jika tidak ada, kembalikan not found error
            if(!result) {
                throw new NotFoundError('Refresh token not found!');
            }

            // verifiksi refresh token lewat token manager
            const user = this._tokenManager.verifyRefreshToken(refreshToken);

            // hapus refresh token nya dari database
            await this._authenticationRepository.deleteRefreshToken(refreshToken);
            
            // generate access token baru berdasaran payload hasil verifikasi
            const accessToken = this._tokenManager.generateAccessToken({
                id: user.id,
                role: user.role
            });

            // kembalikan access token
            return response(res, 200, "", { accessToken });
        } catch(error) {
            next(error);
        }
    }

    async logout(req, res, next) {
    try {
        const { refreshToken } = req.body;

        const payload = this._tokenManager.verifyRefreshToken(refreshToken);

        const result = await this._authenticationRepository.checkAvailabilityToken(refreshToken);

        if (!result) {
            throw new NotFoundError('Refresh token not found!');
        }

        // Hapus refresh token
        await this._authenticationRepository.deleteRefreshToken(refreshToken);

        // Revoke semua access token user
        await this._userRepository.revokeUserTokens(payload.id);

        return response(res, 200, 'Logout success', null);
    } catch (error) {
        next(error);
    }
}
}

export default new AuthenticationHandler();