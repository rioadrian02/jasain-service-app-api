import response from "../../utils/response.js";
import ProviderRepository from "./provider-repository.js";

class ProviderHandler {
    constructor() {
        this._providerRepository = new ProviderRepository;

        this.postProvider = this.postProvider.bind(this);
    }

    async postProvider(req, res, next) {
        try {
            // ambil user id dari req validated
            const userId = req.id;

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