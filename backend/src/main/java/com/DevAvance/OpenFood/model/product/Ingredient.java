package com.DevAvance.OpenFood.model.product;

public record Ingredient(
        String id,
        int is_in_taxonomy,
        double percent_estimate,
        int percent_max,
        int percent_min,
        String text
) {
}
