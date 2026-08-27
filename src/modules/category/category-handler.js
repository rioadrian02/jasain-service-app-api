import response from "../../utils/response.js";
import CategoryRepository from "./category-repository.js";

class CategoryHandler {
    _categoryRepository;

    constructor() {
        this._categoryRepository = new CategoryRepository();

        this.getCategories = this.getCategories.bind(this);
    }

    async getCategories(req, res, next) {
        const categories = await this._categoryRepository.getCategories();

        return response(res, 200, "", categories);
    }
}

export default new CategoryHandler();