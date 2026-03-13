package com.DevAvance.OpenFood.model.product;

public record SelectedImages(Front front) {

    record Front(Display display){
    }

    record Display(String en,String de){
    }
}
