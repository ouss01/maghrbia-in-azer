package tn.esprit.microservice.gateway;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.client.discovery.EnableDiscoveryClient;
import org.springframework.cloud.gateway.route.RouteLocator;
import org.springframework.cloud.gateway.route.builder.RouteLocatorBuilder;
import org.springframework.context.annotation.Bean;

@SpringBootApplication
@EnableDiscoveryClient
public class




GatewayApplication {

    public static void main(String[] args) {
        SpringApplication.run(GatewayApplication.class, args);
    }

    @Bean
    public RouteLocator customRouteLocator(RouteLocatorBuilder builder) {
        return builder.routes()
            // User Service Routes
            .route("users",
                r -> r.path("/api/auth/**")
                    .uri("lb://USERMICROSERVICE"))
            
            // Reservation Service Routes
            .route("reservations",
                r -> r.path("/api/reservations/**")
                    .uri("lb://RESERVATIONMICROSERVICE"))

                // Tour Package Service Routes
                .route("tour-packages",
                        r -> r.path("/api/tour-packages/**")
                                .uri("lb://TOURPACKAGEMICRO"))


                .route("accomodation",
                        r -> r.path("/api/accomodations/**")
                                .uri("lb://MICROSERVICES"))

                .route("guides",
                        r -> r.path("/api/guides/**")
                                .uri("lb://MICROSERVICES"))


                .route("transportation",
                        r -> r.path("/transportations/**")
                                .uri("lb://TRANSPORTATION"))



                .route("customer",
                        r -> r.path("/api/customers")
                                .uri("lb://CUSTOMER_MICROSERVICE"))


                .route("contrat",
                        r -> r.path("/contrat/**")
                                .uri("lb://CONTRACTPARTENAIRE"))


                .route("partenaire",
                        r -> r.path("/partenaire/**")
                                .uri("lb://CONTRACTPARTENAIRE"))



                .route("mail",
                        r -> r.path("/mail/**")
                                .uri("lb://CONTRACTPARTENAIRE"))




                .build();
    }
}
