import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User } from './schemas/users.schema';


@Injectable()
export class UsersService {
    constructor( @InjectModel(User.name) private userModel: Model<User> ) {}
    private users: any[] = []

    createNewUser(body){
        this.users.push(body.name)
        return `create user for ${body.name}`
    }

    getAllUsers(){
        // return `all users - ${this.users}`
        return this.userModel.find()
    }

    getUserById(id){
        return `user with id - ${id}`
    }

    updateUserById(id){
        return `update user with id - ${id}`
    }

    deleteUserById(id){
        return `delete user with id - ${id}`
    }

}
