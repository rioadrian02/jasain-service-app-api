import response from "../../utils/response.js";
import ProviderRepository from "./provider-repository.js";
import InvariantError from "../../exceptions/InvariantError.js";
import NotFoundError from "../../exceptions/NotFoundError.js";

class ProviderHandler {
    constructor() {
        this._providerRepository = new ProviderRepository;

        this.postProvider = this.postProvider.bind(this);
        this.getMe = this.getMe.bind(this);
        this.getById = this.getById.bind(this);
        this.patchMe = this.patchMe.bind(this);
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

    async getMe(req, res, next) {
        try {
            const { id } = req.user;

            const provider = await this._providerRepository.findByUserId(id);

            if(!provider) {
                throw new NotFoundError("You don't have a provider profile yet");
            }

            return response(res, 200, "", provider);
        } catch(error) {
            next(error);
        }
    }

    async getById(req, res, next) {
        try {
            const { id } = req.params;

            const provider = await this._providerRepository.findById(id);

            if(!provider) {
                throw new NotFoundError("Provider not found");
            }

            return response(res, 200, "", provider);
        } catch(error) {
            next(error);
        }
    }

    async patchMe(req, res, next) {
        try {
            const { id } = req.user;

            const {
                businessName,
                description,
                address,
                latitude,
                longitude,
                serviceRadiusKm,
                operatingHoursStart,
                operatingHoursEnd,
                isOpen
            } = req.validated;

            const provider = await this._providerRepository.findByUserId(id);

            if(!provider) {
                throw new NotFoundError("You don't have a provider profile yet")
            }

            const newProvider = await this._providerRepository.updateProvider(provider.id, { businessName, description, address, latitude, longitude, serviceRadiusKm, operatingHoursStart, operatingHoursEnd, isOpen });

            return response(res, 200, "Provider profile successfully updated!", newProvider);
        } catch(error) {
            next(error);
        }
    }

    async searchNearby(req, res, next) {
        try {
            const { serviceId, latitude, longitude } = req.validatedQuery;

            const providers = await this._providerRepository.findNearbyProvidersByService(
                serviceId, latitude, longitude
            );

            return response(res, 200, "", providers);
        } catch(error) {
            next(error);
        }
    }
}

export default new ProviderHandler();