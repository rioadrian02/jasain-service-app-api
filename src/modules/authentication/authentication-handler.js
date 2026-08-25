import response from "../../utils/response.js";
import UserRepository from "../users/user-repository.js";
import AuthenticationRepository from "./authentication-repository.js";
import AuthenticationError from '../../exceptions/AuthenticationError.js';
import TokenManager from "../../security/TokenManager.js";

class AuthenticationHandler {
    constructor() {
        this._authenticationRepository = new AuthenticationRepository();
        this._userRepository = new UserRepository();
        this._tokenManager = new TokenManager();

        this.login = this.login.bind(this);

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
}

export default new AuthenticationHandler();