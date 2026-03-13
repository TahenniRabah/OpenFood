package com.DevAvance.OpenFood.Workflow;

import com.DevAvance.OpenFood.model.product.Products.Product;
import com.DevAvance.OpenFood.service.ProductService;
import org.springframework.web.client.RestClient;

public class orchestrator {

    private RestClient restClient;
    private ProductService productService;


    public orchestrator(RestClient restClient, ProductService productService) {
        this.restClient = restClient;
        this.productService = productService;
    }

    private Product identification(String code){
        Product product = this.productService.getProduct(code);
        return product;
    }




}
