package com.DevAvance.OpenFood.model.product;
import com.DevAvance.OpenFood.model.product.Products.Product;


public record BarcodeResponse(String code,
                              Product product,
                              int status,
                              String status_verbose){
}
