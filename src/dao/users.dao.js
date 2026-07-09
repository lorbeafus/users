import { UserModel } from "../models/user.model.js";

export class UsersDAO {
    async getAll() {
        return await UserModel.find();
    }

    async getById(id) {
        return await UserModel.findById(id);
    }

    async getByEmail(email) {
        return await UserModel.findOne({ email });
    }

    async create(data) {
        return await UserModel.create(data);
    }
}

export const usersDao = new UsersDAO();
