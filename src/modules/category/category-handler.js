import InvariantError from "../../exceptions/InvariantError.js";
import response from "../../utils/response.js";
import CategoryRepository from "./category-repository.js";

class CategoryHandler {
    _categoryRepository;

    constructor() {
        this._categoryRepository = new CategoryRepository();

        this.getCategories = this.getCategories.bind(this);
        this.postCategory = this.postCategory.bind(this);
    }

    async getCategories(req, res, next) {
        try {
            const categories = await this._categoryRepository.getCategories();

            return response(res, 200, "", categories);
        } catch(error) {
            next(error);
        }
    }

    async postCategory(req, res, next) {
        try {
            const { name, description } = req.validated;

            const isExists = await this._categoryRepository.verifyCategory(name);

            if(isExists) {
                throw new  InvariantError("This category is exist");
            }

            const categoryId = await this._categoryRepository.addCategory(name, description);

            return response(res, 201, "Category successfully added", categoryId);
        } catch(error) {
            next(error);
        }
    }
}

export default new CategoryHandler();