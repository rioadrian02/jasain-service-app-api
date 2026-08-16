import response from "../../utils/response.js";
import CategoryRepository from "./category-repository.js";

class CategoryHandler {
    _categoryRepository;

    constructor() {
        this._categoryRepository = new CategoryRepository();

        this.getCategories = this.getCategories.bind(this);
        this.getCategory = this.getCategory.bind(this);
        this.postCategory = this.postCategory.bind(this);
        this.putCategory = this.putCategory.bind(this);
        this.deleteCategory = this.deleteCategory.bind(this);
    }

    async getCategories(req, res, next) {


    }

    async getCategory(req, res, next) {
        try {
            const { id } = req.params;

            const category = await this._categoryRepository.findById(id);

            if(!category) {
                throw new NotFoundError(`Category was not found!`);
            }

            return response(res, 200, "Category was found!", category);
        } catch(error) {
            next(error);
        }
    }

    async postCategory(req, res, next) {

    }

    async putCategory(req, res, next) {

    }

    async deleteCategory(req, res, next) {

    }
}

export default new CategoryHandler();