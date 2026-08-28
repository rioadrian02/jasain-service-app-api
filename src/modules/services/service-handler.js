import NotFoundError from "../../exceptions/NotFoundError.js";
import response from "../../utils/response.js";
import CategoryRepository from "../category/category-repository.js";
import ServiceRepository from "./service-repository.js";

class ServiceHandler {
    constructor() {
        this._serviceRepository = new ServiceRepository();
        this._categoryRepository = new CategoryRepository();

        this.getServices = this.getServices.bind(this);
        this.postServices = this.postServices.bind(this);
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

    async postServices(req, res, next) {
        try {
            const { categoryId, name, description, price } = req.validated;

            // validasi category ID apakah ada
            const isCategoryExist = await this._categoryRepository.findById(categoryId);

            // kalau tidak, return error
            if(!isCategoryExist) {
                throw new NotFoundError("Category id not found");
            }
            // kalau ada simpan dta
            const service = await this._serviceRepository.addService(categoryId, name, description, price);

            // return
            return response(res, 201, "Service successfully created!", service);
        } catch(error) {
            next(error)
        }
    }
}

export default new ServiceHandler();