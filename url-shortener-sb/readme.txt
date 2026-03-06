@SpringBootApplication:
    This is main annotation that marks the main class and configures the 3 main annotation internally
    @ComponentScan:
        It loads all the @Component, @Service, @Repository, @Bean etc in the application Context
    @EnableAutoConfiguration:
        the pom.xml consist of dependencies for which the .jar files are downloaded
            and added to classPath/JVM of the Application Context/Spring Bucket
        then @EnableAutoConfiguration is provided with the list of list of class files to check for provided through path META-INF
        the @EnableAutoConfiguration goes through each item in the list
            and checks weather the manual configuration is added for this item in the list during @ComponentScan
            if yes:
                then skip the Automatic bean generation for this item
            else:
                look for the .jar/class file inside the classPath adds the Bean definitions for them
            the list consists of mainly used services like:
                DataSource for Database
                Spring web starter pack
                Spring Security etc.
    @SpringBootConfiguration:
        This annotation is built on top of @configuration annotation which is used to mark/configure the bean
        It performs 2 additional tasks:
            marks the class as entry point for application
            acts as the entry class to look for while performing unit and integration tests
application.yml:
    This file get loaded even before the beans and Components are being declared
    As soon as the application gets started it searches the application.yml in /config then in root src/main/resources
    it loads the application.yml into the environment using the Component ConfigLoader..
        to be used by the @Beans and @Components later in the application session
    there are 3 main ways the properties get loaded while running the application:
        @Value: direct insertion
        @configurationProperties: maps a section of application.yml to an object
        AutoConfigure properties: the @EnableAutoConfiguration for each item in the list
            looks for the args/fields in the application.yml to be added while creating the Bean for it.
    

