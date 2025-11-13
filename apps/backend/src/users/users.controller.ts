import { Controller, Get, Param } from '@nestjs/common';
import { UsersService } from './users.service';

import { ApiTags } from '@nestjs/swagger';
import { ApiOperation } from '@nestjs/swagger';

@ApiTags('Users')
@Controller('users')
export class UsersController {
  constructor(private readonly userService: UsersService) {}

  @Get()
  @ApiOperation({ summary: 'Find all users' })
  findAllUsers() {
    return this.userService.findAllUsers();
  }

  @Get(':email')
  @ApiOperation({ summary: 'Find one user' })
  findOneUser(@Param('email') email: string) {
    return this.userService.findByEmail(email);
  }
}
