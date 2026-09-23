import InvariantError from "../../exceptions/InvariantError.js";
import NotFoundError from "../../exceptions/NotFoundError.js";
import response from "../../utils/response.js";
import CategoryRepository from "./category-repository.js";
import ServiceRepository from "../services/service-repository.js";

class CategoryHandler {
    _categoryRepository;

    constructor() {
        this._categoryRepository = new CategoryRepository();
        this._serviceRepository = new ServiceRepository();

        this.getCategories = this.getCategories.bind(this);
        this.getCategory = this.getCategory.bind(this);
        this.getServicesByCategory = this.getServicesByCategory.bind(this);
        this.postCategory = this.postCategory.bind(this);
        this.putCategory = this.putCategory.bind(this);
        this.deleteCategory = this.deleteCategory.bind(this);
    }

    async getCategories(req, res, next) {
        try {
            const categories = await this._categoryRepository.getCategories();

            return response(res, 200, "", categories);
        } catch(error) {
            next(error);
        }
    }

    async getCategory(req, res, next) {
        try {
            const { categoryId } = req.params;

            const category = await this._categoryRepository.findById(categoryId);

            const isExists = await this._categoryRepository.findById(categoryId);

            if(!isExists) {
                throw new NotFoundError("Category Id not found!");
            }

            return response(res, 200, "", category);
        } catch(error) {
            next(error);
        }
    }

    async getServicesByCategory(req, res, next) {
        try {
            const { categoryId } = req.params;

            // check apakah category memang ada
            const isExists = await this._categoryRepository.findById(categoryId);

            // jik atidak, throw not found
            if(!isExists) {
                throw new NotFoundError("Category Id not found!");
            }

            // cari services berdasarkan id category
            const services = await this._serviceRepository.findByCategoryId(categoryId);

            // kembalikan data
            return response(res, 200, "", services);
        } catch(error) {
            next(error);
        }
    }

    async postCategory(req, res, next) {
        try {
            const { name, description, pricingType, fulfillmentType, comissionRate } = req.validated;

            const isExists = await this._categoryRepository.verifyCategory(name);

            if(isExists) {
                throw new  InvariantError("This category is exist");
            }

            const categoryId = await this._categoryRepository.addCategory(name, description, pricingType, fulfillmentType, comissionRate);

            return response(res, 201, "Category successfully added", categoryId);
        } catch(error) {
            next(error);
        }
    }

    async putCategory(req, res, next) {
        try {
            const { name, description, isActive } = req.validated;
            const { categoryId } = req.params;

            const isExists = await this._categoryRepository.findById(categoryId);

            if(!isExists) {
                throw new NotFoundError("Category Id not found!");
            }

            const category = await this._categoryRepository.editCategory(categoryId, name, description, isActive);

            return response(res, 200, "Category succesfully udpdated", category);
        } catch(error) {
            next(error);
        }
    }

    async deleteCategory(req, res, next) {
        try {
            const { categoryId } = req.params;

            const isExists = await this._categoryRepository.findById(categoryId);

            if(!isExists) {
                throw new NotFoundError("Category Id not found!");
            }

            await this._categoryRepository.deleteCategory(categoryId);

            return response(res, 200, "Category succesfully deleted", null);
        } catch(error) {
            next(error);
        }
    }
}

export default new CategoryHandler();