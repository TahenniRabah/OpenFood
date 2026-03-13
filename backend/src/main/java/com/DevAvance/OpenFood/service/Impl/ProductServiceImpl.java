package com.DevAvance.OpenFood.service.Impl;

import com.DevAvance.OpenFood.model.product.Products.Product;

import com.DevAvance.OpenFood.model.product.BarcodeResponse;
import com.DevAvance.OpenFood.model.product.SearchResponse;
import com.DevAvance.OpenFood.service.ProductService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;

import java.util.List;

@Service
public class ProductServiceImpl implements ProductService {

    private static final Logger log = LoggerFactory.getLogger(ProductServiceImpl.class);
    private final RestClient restClient;

    public ProductServiceImpl(RestClient restClient) {
        this.restClient = restClient;
    }

    @Override
    public List<Product> getProductsByNutritionScore(String nutrition_grades) {
        SearchResponse response = this.restClient.get()
                .uri("https://fr.openfoodfacts.org/api/v2/search?nutrition_grades_tags={nutrition_grades}&fields=code,product_name,product_quantity,nutrition_grades,categories_tags_en&sort_by=nutrition_grades",nutrition_grades)
                .retrieve()
                .body(SearchResponse.class);
        log.info("{}",response);
        return response.products();
    }

    @Override
    public Product getProduct(String code) {
        BarcodeResponse response = this.restClient.get()
                .uri("https://fr.openfoodfacts.org/api/v2/product/{code}?fields=selected_images,code,product_name,product_quantity,nutrition_grades,categories_tags_en",code)
                .retrieve()
                .body(BarcodeResponse.class);
        //BarcodeResponse response = new BarcodeResponse("code",new Product("tset",1,"ST",new Ingredients(null)));
        log.info("barcode {}:",response.code());
        log.info("product {}:",response.product());
        //log.info("url: {}",response.product().image_front_small_url());
        return response.product();
    }

    public List<Product> getProductsByCategorie(String categorie,String score) {
        score = switch (score){
            case "a", "b" -> "a";
            default -> "+b";
        };
        System.out.println("https://fr.openfoodfacts.org/api/v2/search?categories_tags_en="+categorie+"&nutrition_grades_tags="+score+"&fields=selected_images,code,product_name,product_quantity,nutrition_grades,categories_tags_en&sort_by=nutrition_grades");
        SearchResponse response = this.restClient.get()
                .uri("https://fr.openfoodfacts.org/api/v2/search?categories_tags_en={categorie}&nutrition_grades_tags={score}&fields=selected_images,code,product_name,product_quantity,nutrition_grades,categories_tags_en&sort_by=nutrition_grades",categorie,score)
                .retrieve()
                .body(SearchResponse.class);
        log.info("{}",response);
        return response.products();
    }
}
