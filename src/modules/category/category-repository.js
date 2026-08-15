import prisma from "../../config/prisma.js";
import NotFoundError from "../../exceptions/NotFoundError.js";

class CategoryRepository {
    async getAll () {

    }

    async findById(id) {
        const category = await prisma.category.findFirst({
            where:{
                id
            }
        });

        if(!category) {
            throw new NotFoundError(`Category was not found!`);
        }

        return category;
    }
}

export default CategoryRepository;