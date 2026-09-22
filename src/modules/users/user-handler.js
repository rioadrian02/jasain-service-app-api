import response from "../../utils/response.js";
import UserRepository from "./user-repository.js";
import InvariantError from "../../exceptions/InvariantError.js";
import NotFoundError from "../../exceptions/NotFoundError.js";
import bcrypt from "bcrypt";
import AuthorizationError from "../../exceptions/AuthorizationError.js";

class UserHandler {
    _userRepository;

    constructor() {
        this._userRepository = new UserRepository();

        this.getUsers = this.getUsers.bind(this);
        this.getUser = this.getUser.bind(this);
        this.postCustomer = this.postCustomer.bind(this);
        this.postProvider = this.postProvider.bind(this);
        this.putUser = this.putUser.bind(this);
        this.deleteUser = this.deleteUser.bind(this);
    }

    async getUsers(req, res, next) {
        try {
            const users = await this._userRepository.getUsers();

            return response(res, 200, "User was found!", users);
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

    async postCustomer(req, res, next) {
        try {
            const { name, email, phone, password, address } = req.validated;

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

    async postProvider(req, res, next) {
        try {
            const { name, email, phone, password, address, } = req.validated;

            // cek email sudah dipakai atau belum
            const isExist = await this._userRepository.verifyEmail(email);
            if (isExist) {
                throw new InvariantError("This email was used by other user!");
            }

            // cek semua serviceId valid, sebelum masuk transaction
            const serviceIds = services.map((service) => service.serviceId);
            const foundServiceIds = await this._userRepository.verifyServicesExist(serviceIds);

            for (const id of serviceIds) {
                if (!foundServiceIds.includes(id)) {
                    throw new NotFoundError(`Service id ${id} not found`);
                }
            }

            // hash password
            const hashedPassword = await bcrypt.hash(password, 10);

            // create user + provider + providerServices dalam 1 transaction
            const result = await this._userRepository.createProviderUser({
                name,
                email,
                phone,
                password: hashedPassword,
                address,
                businessName,
                description,
                services,
            });

            return response(res, 201, "Provider successfully created", result);
        } catch(error) {
            next(error);
        }
    }

    async putUser(req, res, next) {
        try {
            const { id } = req.params;
            const { name, email, phone, password, role, address, isActive } = req.validated;

            // apakah user ada?
            const isExist = await this._userRepository.findById(id);

            // jika tidk, throw not found
            if(!isExist) {
                throw new NotFoundError("User not found!");
            }

            if(req.user.id !== id && req.user.role !== 'admin') {
                throw new AuthorizationError("Forbidden")
            }

           // handler
            if (email) {
                const isEmailExist = await this._userRepository.verifyEmail(email, id);
                if (isEmailExist) {
                    throw new InvariantError("This email was used by other user!");
                }
            }

            const hashedPassword = password ? await bcrypt.hash(password, 10) : undefined;

            // update user
            const user = await this._userRepository.updateUser(id, name, email, phone, hashedPassword, role, address, isActive);

            // kembalikan user id
            return response(res, 200, "User update successfully", user);
        } catch (error) {
            next(error);
        }
    }

    async deleteUser(req, res, next) {
        try {
            const { id } = req.params;

            const isExist = await this._userRepository.findById(id);

            if(!isExist) {
                throw new NotFoundError("User not found!");
            }

            await this._userRepository.deleteUser(id);

            return response(res, 200, "User successfully deleted", null);
        } catch(error) {
            next(error);
        }
    }
}

export default new UserHandler();