import response from "../../utils/response.js";
import ServiceRepository from "./service-repository.js";

class ServiceHandler {
    constructor() {
        this._serviceRepository = new ServiceRepository();

        this.getServices = this.getServices.bind(this);
    }

    async getServices(req, res, next) {
        try {
            // ambil nilai category id dari req.params
            const { categoryId } = req.params;

            // jika category id ada, ambil data services berdasarkan category id
            // jika tidak ada,ambil semua data services
            const services = await this._serviceRepository.getServices(categoryId);

            // kembalikan datanya
            return response(res, 200, "", services);
        } catch(error) {
            next(error)
        }
    }
}

export default new ServiceHandler();