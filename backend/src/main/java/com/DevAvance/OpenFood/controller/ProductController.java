package com.DevAvance.OpenFood.controller;


import com.DevAvance.OpenFood.model.product.Products.Product;
import com.DevAvance.OpenFood.service.ProductService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "*", allowedHeaders = "*")
@RestController
@RequestMapping("/api/products")
public class ProductController {

    private final ProductService productService;

    public ProductController(ProductService productService) {
        this.productService = productService;
    }

    @GetMapping("/{code}")
    public Product getProduct(@PathVariable String code){
        System.out.println("code "+code);
        return this.productService.getProduct(code);
    }


    @GetMapping("/search/grade/{nutrition_grades}")
    public List<Product> getProductsByNutritionScore(@PathVariable String nutrition_grades){
        return this.productService.getProductsByNutritionScore(nutrition_grades);
    }

    @GetMapping("/search/categories/{categorie}")
    public List<Product> getProductsByCategorie(@PathVariable String categorie,@RequestParam String score){
        System.out.println("categorie:"+categorie);
        System.out.println("score:"+score);
        System.out.println("alternatives");
        return this.productService.getProductsByCategorie(categorie,score);
    }
}
