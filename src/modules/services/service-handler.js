import NotFoundError from "../../exceptions/NotFoundError.js";
import response from "../../utils/response.js";
import CategoryRepository from "../category/category-repository.js";
import ServiceRepository from "./service-repository.js";

class ServiceHandler {
    constructor() {
        this._serviceRepository = new ServiceRepository();
        this._categoryRepository = new CategoryRepository();

        this.getServices = this.getServices.bind(this);
        this.getService = this.getService.bind(this);
        this.postServices = this.postServices.bind(this);
        this.putService = this.putService.bind(this);
        this.deleteService = this.deleteService.bind(this);
    }

    async getServices(req, res, next) {
        try {
            const services = await this._serviceRepository.getServices();

            // kembalikan datanya
            return response(res, 200, "", services);
        } catch(error) {
            next(error)
        }
    }

    async getService(req, res, next) {
        try {
            const { serviceId } = req.params; 

            // validasi category ID apakah ada
            const isServiceExist = await this._serviceRepository.findById(serviceId);

            if(!isServiceExist) {
                throw new NotFoundError("Service id not found");
            }

            const service = await this._serviceRepository.findById(serviceId);

            // kembalikan datanya
            return response(res, 200, "", service);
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

    async putService(req, res, next) {
        try {
            const { serviceId } = req.params; 
            const { categoryId, name, description, price, isActive } = req.validated;

            // validasi category ID apakah ada
            const isServiceExist = await this._serviceRepository.findById(serviceId);

            if(!isServiceExist) {
                throw new NotFoundError("Service id not found");
            }

            // validasi ID apakah ada
            const isCategoryExist = await this._categoryRepository.findById(categoryId);

            // kalau tidak, return error
            if(!isCategoryExist) {
                throw new NotFoundError("Category id not found");
            }

            // kalau ada simpan dta
            const service = await this._serviceRepository.editService(serviceId, categoryId, name, description, price, isActive);

            // return
            return response(res, 201, "Service successfully created!", service);
        } catch(error) {
            next(error)
        }
    }

    async deleteService(req, res, next) {
        try {
            const { serviceId } = req.params;

            // validasi ID apakah ada
            const isServiceExists = await this._serviceRepository.findById(serviceId);

            // kalau tidak, return error
            if(!isServiceExists) {
                throw new NotFoundError("Service id not found");
            }
            // kalau ada hapus dta
            await this._serviceRepository.deleteService(serviceId);

            // return
            return response(res, 201, "Service successfully deleted!", null);
        } catch(error) {
            next(error)
        }
    }
}

export default new ServiceHandler();