import { Injectable } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class AggregatorService {
  constructor(private readonly http : HttpService) {}

   async fetchJsonPlaceholderUser(userId: string) {
       const url = `https://jsonplaceholder.typicode.com/users/${encodeURIComponent(userId)}`;
       const res = await firstValueFrom(this.http.get(url));
       return res.data;
       }

   async fetchCountryByName(country: string) {
       const url = `https://restcountries.com/v3.1/name/${encodeURIComponent(country)}?fullText=true`;
       const res = await firstValueFrom(this.http.get(url));
       return res.data;
       }

    async createUserReqRes(name:string, job:string) {
        const url = 'https://reqres.in/api/users';
        const headers = {
            'Content-Type': 'application/json',
            'x-api-key': 'reqres-free-v1',}
        const res = await firstValueFrom(this.http.post(url, {name, job }, { headers }),
        );
     return res.data;
    }

async getSummary(args: { userId: string; country: string; name: string; job: string}) {
    const { userId, country, name, job } = args;
    const pUser = this.fetchJsonPlaceholderUser(userId);
    const pCountry = this.fetchCountryByName(country);
    const pCreated = this.createUserReqRes(name, job);

    const [user, countryArr, created] = await Promise.all([pUser, pCountry, pCreated]);

    return {
        user,
        country:Array.isArray(countryArr) ? countryArr[0] : countryArr,
        created,
        meta: { aggregator: new Date().toISOString() },
    };
   }
}
