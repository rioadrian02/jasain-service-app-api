import TokenManager from "../security/TokenManager.js";
import response from "../utils/response.js";

const authentication = (req, res, next) => {
    const tokenManager = new TokenManager();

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

        // simpan payload ke req.user
        req.user = user;
        
        // next ke middleware atau ke handler
        return next();
    } catch(error) {
        return response(res, 401, error.message, null);
    }
}

export default authentication;