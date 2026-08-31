import response from "../../utils/response.js";
import UserRepository from "./user-repository.js";
import InvariantError from "../../exceptions/InvariantError.js";
import NotFoundError from "../../exceptions/NotFoundError.js";
import bcrypt from "bcrypt";

class UserHandler {
    _userRepository;

    constructor() {
        this._userRepository = new UserRepository();

        this.getUser = this.getUser.bind(this);
        this.postUser = this.postUser.bind(this);
    }

    async getUsers(req, res, next) {
        try {
            const user = await this._userRepository.getUsers;

            if(!user) {
                throw new NotFoundError(`User was not found!`);
            }

            return response(res, 200, "User was found!", user);
        } catch(error) {
            next(error);
        }
    }

    async getUser(req, res, next) {
        try {
            const { id } = req.params;

            const user = await this._userRepository.findById(id);

            if(!user) {
                throw new NotFoundError(`User was not found!`);
            }

            return response(res, 200, "User was found!", user);
        } catch(error) {
            next(error);
        }
    }

    async postUser(req, res, next) {
        try {
            const { name, email, phone, password, role, address } = req.validated;

            // cek apakah email sudah digunakan
            const isExist = await this._userRepository.verifyEmail(email);

            // jika iya, lempar error
            if(isExist) {
                throw new InvariantError("This email was used by other user!");
            }

            // jika belum, hash password user
            const hashedPassword = await bcrypt.hash(password, 10);
            
            // simpan user menggunakan hashed password
            const user = await this._userRepository.createUser({ name, email, phone, password: hashedPassword, role, address: address ?? null});

            return response(res, 201, "User successfully created", user);
        } catch(error) {
            next(error);
        }
    }
}

export default new UserHandler();