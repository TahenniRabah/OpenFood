package com.DevAvance.OpenFood.service;
import com.DevAvance.OpenFood.model.product.Products.Product;


import java.util.List;

public interface ProductService {

    Product getProduct(String code);

    List<Product> getProductsByNutritionScore(String nutrition_grades);

    List<Product> getProductsByCategorie(String categorie,String score);
}
