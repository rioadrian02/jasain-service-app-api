import UserRepository from "../modules/users/user-repository.js";
import TokenManager from "../security/TokenManager.js";
import response from "../utils/response.js";
import AuthenticationError from "../exceptions/AuthenticationError.js";

const authentication = async (req, res, next) => {
    const tokenManager = new TokenManager();
    const userRepository = new UserRepository();

    // dapatkan kode jwt user di header
    const { authorization } = req.headers;

    // jika tidak ada, lempar error tidak terauntentikasi
    if(!authorization) {
        return response(res, 401, "Unauthenticated", null);
    }

    try{
        // ambil token nya saja dna hilangkan kata 'bearer'
        const token = authorization.split('Bearer ')[1];

        // verifikasi kode jwt dan dptkn payload user berupa id dan role
        const user = tokenManager.verify(token);

        const userData = await userRepository.findById(user.id);
        
        const userTokenVersion = userData.tokenVersion;

        if (user.tokenVersion !== userTokenVersion) {
            throw new AuthenticationError('Access token has been revoked');
        }

        // simpan payload ke req.user
        req.user = user;
        
        // next ke middleware atau ke handler
        return next();
    } catch(error) {
        return response(res, 401, error.message, null);
    }
}

export default authentication;