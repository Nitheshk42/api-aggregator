import { Module } from '@nestjs/common';
//import { AppController } from './app.controller';
//import { AppService } from './app.service';
import { AggregatorModule } from './aggregator/aggregator.module';
//import { AggregatorController } from './aggregator/aggregator.controller';
//import { AggregatorService } from './aggregator/aggregator.service';


@Module({
  imports: [AggregatorModule],
 // controllers: [AppController, AggregatorController],
 // providers: [AppService, AggregatorService],
})
export class AppModule {}
