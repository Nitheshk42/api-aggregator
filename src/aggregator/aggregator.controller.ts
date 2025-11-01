import { Controller, Get, Query, Post, Body } from '@nestjs/common';
import { AggregatorService } from './aggregator.service';

@Controller('aggregator')
export class AggregatorController {
    constructor(private readonly svc: AggregatorService) {}

    //API 1
    @Get('jsonplaceholder')
    getJsonPlaceHolderUser(@Query('userId') userId = '1') {
        return this.svc.fetchJsonPlaceholderUser(userId);
       }


    //API 2
    @Get('country')
    getCountryByName(@Query('country') country = 'india') {
        return this.svc.fetchCountryByName(country);
        }


    //API 3
    @Post('reqres')
      postReqResCreate(@Body() body: { name: string; job: string }) {
            const { name = 'Sam' , job = 'Developer' } = body || {};
            return this.svc.createUserReqRes(name, job);
            }


    //userId=1&country=india&name=Sam&job=Developer
    @Get('summary')
    getSummary(
        @Query('userId') userId = '1',
        @Query('country') country = 'india',
        @Query('name') name = 'Sam',
        @Query('job') job = 'Developer',
        ) {
            return this.svc.getSummary({ userId, country, name, job });
            }

        }