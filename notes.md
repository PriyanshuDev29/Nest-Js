* main.ts --> Entry point for our application.
* nest g controller user ---> g to Generate. This command is used to create new controller.
* @ --> Special functions. These are called Decorators.

 	eg -> @Controller makes the function act like a controller that will handle the incoming HTTP requests.

* Use npm run start:dev to see the changes in realtime.





# **Services**

* Typescript class with logic like calculations, data access, API calling, etc.
* Used to write business logic in a clean and reusable way
* Marked as **@Injectable()** so that Nest js can use them.
* Services are part of ***Dependency Injection System.***
* nest g service product --> To create a new service.



# 

# **Modules**

* Modules are containers where we keep related controllers, services and providers of our application.
* Core part of Nest js architecture.
* Every NestJS app has atleast one module.
* nest g module employee --> To generate new module.





# **Dependency Injection**

* It is a mechanism where the framework automatically provides the required dependencies without the need for creating them manually.
* It promotes loose coupling (Classes don't depend on each other tightly).
* Use of constructor in controller to receive the defined service. Like --> constructor(private readonly categoryService: CategoryService){}





# **Data Transfer Object (DTO)**

* An object which used to carry data between layers (like client to backend)
* Used to define the shape of incoming request data.
* Ensures only required data is passed (security + validation)
* Typescript classes don't work during runtime. They are removed during runtime. They only work during compile time. Hence whatever is written in DTO is not validated during runtime.
* We need to install validator packages --> npm i class-validator class-transformer
* Class validator validates class instances not json directly.
* Hence class-transformer converts the incoming json data into class instance data.





### Custom Pipes

* Pipes are used to transform or validate incoming data.
* NestJS allows you to create your own custom pipes.
* They are used to perform custom validation, data transformation and business logic filtering.
* A pipe runs before the data hits the route handler (controller method)
* You can apply pipes at method level, controller level or global level.
* Custom Pipes implement the PipeTransform interface.
* **nest g pipe common/pipe/uppercase --> To generate custom pipe in a common then pipe directory.**





# **Protecting Routes**

* It means restricting access to certain API routes.
* Only authorized users (like logged in users or admins) can access them.



### Guards

* Guards are classes that implement logic to decide whether a request is allowed or not.
* They use the CanActivate interface and run before the route handler.
* Mostly used for authentication and authorization.
* **nest g guard guards/auth** --> To generate auth guard wherein we can define our rules for the access.



#### Used for

* For protecting private routes.
* To avoid duplicating checks in every controller.
* To build role based access control system.





# **Exception Filters**

* Handle errors and exceptions in a centralized way.
* Can be used at method level, controller level or globally (main.ts).
* @Catch() decorator is used to define which exception the filter will handle.
* **nest g filter filters/http-exception -->** Generate exceptions folder





# **Middleware**

* Middleware is a function which runs before the request reaches the controller
* Used for logging incoming requests.
* Authenticating the JWT tokens.
* Request Transformation (Converting string to numbers)
* Blocking or redirecting requests.
* Setting headers.



### Middleware vs Guard

|**Guard**|**Middleware**|
|-|-|
|Before routes are accessed|Before controller is accessed|
|Authentication (role check, access allowed?)|Common tasks (logging, token decode)|
|Nest js function. Cannot be used in Express|Express js function. Can be used anywhere.|



**NextFuntion is an important component for middleware which will pass the control to the next middleware or controller after the current one is executed. Without this the control will be stuck.**



# **Lifecycle Events**

* Special methods/hooks provided by NestJs.
* Automatically called at different stages of a module/service/component's life.
* Used to perform actions during creation or destruction.
* Helps run some code when app/module/service is initialized.
* Helps run some cleanup code when app/module/service is destroyed.
* Useful for tasks like DB Connections, logging, resource cleanup, etc.





# **Environment variables**

* Download the package --> npm i @nestjs/config
* We then need to import it in the app.module.ts --->   ConfigModule.forRoot({ isGlobal: true })





# **MongoDb Integration**

* Install the package of mongoose ---> npm i @nestjs/mongoose mongoose
* Import the mongoose module in the app.module.ts using ---> MongooseModule.forRoot(process.env.MONGO\_URL!)  ---> This states that MONGO\_URL cannot be an empty string.



* async getAllStudents(): Promise<Student\[]> {
* &nbsp;       return this.studentModel.find().exec();			// We use .exec() to smoothly handle promises. Without this, some errors can come up.
* &nbsp;   }
