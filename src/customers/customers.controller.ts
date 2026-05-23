import {  Controller, Get, Post, Body, Param, ParseIntPipe,Patch, Delete, HttpCode, UseGuards } from '@nestjs/common';
import { CustomersService } from './customers.service'; 
import { CreateCustomerDto } from './dto/create-customers.dto';
import { UpdateCustomerDto } from './dto/update-customer.dto';
import { JwtAuthGuard } from 'src/auth/wt-auth.guard'; 
import { CurrentUser } from '../auth/current-user.decorator';

@Controller('customers')
export class CustomersController {
    constructor(private readonly customersService: CustomersService) { } 

    @UseGuards(JwtAuthGuard)
    @Get()
    async list(@CurrentUser() user: any){
        return this.customersService.findAll();
    }

    @Post()
    async create(@Body()dto: CreateCustomerDto){
        return this.customersService.create(dto);
    }

    @UseGuards(JwtAuthGuard)
    @Get(':id')     
    async findOne(@CurrentUser() user: any,
        @Param('id', ParseIntPipe) id: number) {         
        return this.customersService.findOne(id);     
    } 

    @Patch(':id')     
    async update(         
        @Param('id', ParseIntPipe) id: number,         
        @Body() dto: UpdateCustomerDto     
    ) {         
        return this.customersService.update(id, dto);     
    } 

      @Delete(':id')     
      @HttpCode(204)    
    async remove(@Param('id', ParseIntPipe) id: number) {         
        await this.customersService.remove(id);      

      } 

}
