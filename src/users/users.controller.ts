import { Body, Controller, Delete, Get, Param, Patch, Post } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDTO } from './dto/create.users.dto';

@Controller('users')
export class UsersController {
    constructor(private readonly userService: UsersService){}

    @Post()
    createNewUser(@Body() body: CreateUserDTO){
        return this.userService.createNewUser(body)
    }

    @Get()
    getAllUsers(){
        return this.userService.getAllUsers()
    }

    @Get(':id')
    GetUserById(@Param('id') id: string){
        return this.userService.getUserById(id)
    }

    @Patch(':id')
    updateUserById(@Param('id') id: string){
        return this.userService.updateUserById(id)
    }

    @Delete(':id')
    deleteUserById(@Param('id') id: string){
        return this.userService.deleteUserById(id)
    }

}
