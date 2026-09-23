import response from "../../utils/response.js";
import ProviderRepository from "./provider-repository.js";
import InvariantError from "../../exceptions/InvariantError.js";

class ProviderHandler {
    constructor() {
        this._providerRepository = new ProviderRepository;

        this.postProvider = this.postProvider.bind(this);
    }

    async postProvider(req, res, next) {
        try {
            // ambil user id dari req validated
            const userId = req.user.id;

            // ambil dari body request
            const { 
                businessName,
                description,
                address,
                latitude,
                longitude,
                serviceRadiusKm,
                operatingHoursStart,
                operatingHoursEnd
            } = req.validated;

            // cek dulu, apakah user ini sudah punya profil provider?
            const existingProvider = await this._providerRepository.findByUserId(userId);

            if (existingProvider) {
                throw new InvariantError("Provider profile already exists for this user");
            }

            // simpan data
            const providerId = await this._providerRepository.addProvider({
                userId,
                businessName,
                description,
                address,
                latitude,
                longitude,
                serviceRadiusKm,
                operatingHoursStart,
                operatingHoursEnd
            });

            return response(res, 201, "Provider data successfully added!", providerId);
        } catch(error) {
            next(error);
        }
    }
}

export default new ProviderHandler();