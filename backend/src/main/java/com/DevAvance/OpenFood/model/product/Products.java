package com.DevAvance.OpenFood.model.product;

import java.util.List;

public sealed interface Products {
    record Product(
                String code,
                String product_name,
                Integer product_quantity,
                String nutrition_grades,
                List<String> categories_tags_en,
                String image_front_small_url,
                SelectedImages selected_images
    ) implements Products {
    }

}
