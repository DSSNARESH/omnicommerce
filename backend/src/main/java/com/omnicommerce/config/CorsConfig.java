package com.omnicommerce.config;

import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

/**
 * CORS Configuration for allowing cross-origin requests from the frontend
 */
@Configuration
public class CorsConfig implements WebMvcConfigurer {

    @Override
    public void addCorsMappings(CorsRegistry registry) {

    	registry.addMapping("/api/**")
	        .allowedOrigins(
	                "http://localhost:3000",
	                "http://localhost:8000",
	                "http://localhost:5173",
	                "http://127.0.0.1:3000",
	                "http://127.0.0.1:8000",
	                "http://127.0.0.1:5173"
	        )
	        .allowedMethods("GET", "POST", "PUT", "DELETE", "OPTIONS")
	        .allowedHeaders("*")
	        .allowCredentials(true)
	        .maxAge(3600);

    	// Allow Swagger UI and API docs from any origin (no credentials needed)
    	registry.addMapping("/swagger-ui/**")
	        .allowedOriginPatterns("*")
	        .allowedMethods("GET", "POST", "PUT", "DELETE", "OPTIONS")
	        .allowedHeaders("*")
	        .allowCredentials(false)
	        .maxAge(3600);

    	registry.addMapping("/v3/api-docs/**")
	        .allowedOriginPatterns("*")
	        .allowedMethods("GET", "POST", "PUT", "DELETE", "OPTIONS")
	        .allowedHeaders("*")
	        .allowCredentials(false)
	        .maxAge(3600);
    }
}
