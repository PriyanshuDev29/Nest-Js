import { Injectable, OnModuleInit, OnApplicationShutdown } from '@nestjs/common';

@Injectable()
export class DatabaseService {

    private isConnected = false;

    onModuleInit() {                                // Called when the module is initialized
        this.isConnected = true;
        console.log('Database connected successfully.');
    }

    onApplicationShutdown(signal: string) {         // Called when the application is shutting down
        this.isConnected = false;
        console.log(`Database disconnected successfully. Signal: ${signal}`);       // Tells why the applicationm closed.
    }

    getStatus() {
        return this.isConnected ? 'Connected' : 'Disconnected';
    }
}


// To apply the shutdown hook, we need to enable it in the main.ts file of the application:
