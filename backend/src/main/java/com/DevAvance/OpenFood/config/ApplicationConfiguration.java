package com.DevAvance.OpenFood.config;

import com.DevAvance.OpenFood.service.Impl.ProductServiceImpl;
import com.DevAvance.OpenFood.service.ProductService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.client.RestClient;

@Configuration
public class ApplicationConfiguration {

    private static final Logger log = LoggerFactory.getLogger(ApplicationConfiguration.class);


    @Bean
    public ProductService productService(){
        return new ProductServiceImpl(buildRestClient());
    }


    @Bean
    public RestClient buildRestClient() {
        return RestClient.builder()
                .build();
    }
}
