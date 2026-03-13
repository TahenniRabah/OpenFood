package com.DevAvance.OpenFood.model.product;
import com.DevAvance.OpenFood.model.product.Products.Product;

import java.util.List;

public record SearchResponse(
        int count,
        int page,
        List<Product> products
) { }
