import NotFoundError from "../../exceptions/NotFoundError.js";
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
            const { providerId, serviceId, price  } = req.validated;

            // validasi category ID apakah ada
            const isProviderExist = await this._providerRepository.findById(providerId);

            // kalau tidak, return error
            if(!isProviderExist) {
                throw new NotFoundError("Provider id not found");
            }

            const isServiceExist = await this._serviceRepository.findById(serviceId);

            if(!isServiceExist) {
                throw new NotFoundError("Service id not found");
            }

            // kalau ada simpan dta
            const data = await this._providerServicesRepository.addProviderService(providerId, serviceId, price );

            // return
            return response(res, 201, "Service successfully created!", data);
        } catch(error) {
            next(error)
        }
    }
}

export default new ProviderServicesHandler();