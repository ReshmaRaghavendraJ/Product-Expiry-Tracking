package com.example.Productexpiry.Entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.util.List;

@Entity
@Getter
@Setter
public class Category
{
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer categoryid;
    private String category;
    @Lob
    @Column(columnDefinition = "LONGTEXT")
    private String photo;

    public Category()
    {
    }

    public Category(Integer categoryid, String category, String photo, List<Products> product1) {
        this.categoryid = categoryid;
        this.category = category;
        this.photo = photo;
        this.product1 = product1;
    }

    public Integer getCategoryid() {
        return categoryid;
    }

    public void setCategoryid(Integer categoryid) {
        this.categoryid = categoryid;
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public String getPhoto() {
        return photo;
    }

    public void setPhoto(String photo) {
        this.photo = photo;
    }

    public List<Products> getProduct1() {
        return product1;
    }

    public void setProduct1(List<Products> product1) {
        this.product1 = product1;
    }

    @OneToMany(mappedBy = "category1")
    @JsonIgnore
    private List<Products> product1;
}
