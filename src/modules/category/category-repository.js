import prisma from "../../config/prisma.js";
import NotFoundError from "../../exceptions/NotFoundError.js";

class CategoryRepository {
    async getCategories () {
        const categories = await prisma.category.findMany();

        return categories?? [];
    }

    async findById(id) {
        const category = await prisma.category.findFirst({
            where:{
                id
            }
        });

        return category;
    }
}

export default CategoryRepository;