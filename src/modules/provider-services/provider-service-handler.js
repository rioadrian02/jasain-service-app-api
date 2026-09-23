import NotFoundError from "../../exceptions/NotFoundError.js";
import AuthorizationError from "../../exceptions/AuthorizationError.js";
import response from "../../utils/response.js";
import ProviderServicesRepository from "./provider-service-repository.js";
import ProviderRepository from "../provider/provider-repository.js";
import ServiceRepository from "../services/service-repository.js";

class ProviderServicesHandler {
    constructor() {
        this._providerServicesRepository = new ProviderServicesRepository();
        this._providerRepository = new ProviderRepository();
        this._serviceRepository = new ServiceRepository();

        this.postProviderService = this.postProviderService.bind(this);
    }

    async postProviderService(req, res, next) {
        try {
            const { serviceId, price } = req.validated;

            const provider = await this._providerRepository.findByUserId(req.user.id);

            if(!provider) {
                throw new NotFoundError("Provider profile not found. Please complete your provider profile first.");
            }

            const isServiceExist = await this._serviceRepository.findById(serviceId);

            if(!isServiceExist) {
                throw new NotFoundError("Service id not found");
            }

            const data = await this._providerServicesRepository.addProviderService(provider.id, serviceId, price);

            return response(res, 201, "Service successfully created!", data);
        } catch(error) {
            next(error)
        }
    }
}

export default new ProviderServicesHandler();