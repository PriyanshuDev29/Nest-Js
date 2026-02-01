import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class EvService {

    constructor(private readonly configService: ConfigService) { }      // Inject ConfigService

    getDBUrl() {
        return this.configService.get<string>('MONGO_URL');     // Retrieve MONGO_URL from configuration
    }
}
