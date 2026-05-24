package com.example.Productexpiry.Entity;

import com.fasterxml.jackson.annotation.JsonFormat;
import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDateTime;
import java.util.List;

@Entity
@Getter
@Setter

public class Products
{
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer productid;
    private String productname;
    private String descripion;
    private String companyname;
    private Integer quantity;
    @JsonFormat(shape = JsonFormat.Shape.STRING, pattern = "yyyy-MM-dd'T'HH:mm")
    private LocalDateTime expirydate;
    @JsonFormat(shape = JsonFormat.Shape.STRING, pattern = "yyyy-MM-dd'T'HH:mm")
    private LocalDateTime inwarddate;
    private String ingredients;
    private Integer price;
    private String offer;
    private Integer discount;
    @Lob
    @Column(columnDefinition = "LONGTEXT")
    private String photo;

    public Products()
    {
    }

    public Products(Integer productid, String productname, String descripion, String companyname, Integer quantity, LocalDateTime expirydate, LocalDateTime inwarddate, String ingredients, Integer price, String offer, Integer discount, String photo, Category category1, List<Sales> sales2) {
        this.productid = productid;
        this.productname = productname;
        this.descripion = descripion;
        this.companyname = companyname;
        this.quantity = quantity;
        this.expirydate = expirydate;
        this.inwarddate = inwarddate;
        this.ingredients = ingredients;
        this.price = price;
        this.offer = offer;
        this.discount = discount;
        this.photo = photo;
        this.category1 = category1;
        this.sales2 = sales2;
    }

    public Integer getProductid() {
        return productid;
    }

    public void setProductid(Integer productid) {
        this.productid = productid;
    }

    public String getProductname() {
        return productname;
    }

    public void setProductname(String productname) {
        this.productname = productname;
    }

    public String getDescripion() {
        return descripion;
    }

    public void setDescripion(String descripion) {
        this.descripion = descripion;
    }

    public String getCompanyname() {
        return companyname;
    }

    public void setCompanyname(String companyname) {
        this.companyname = companyname;
    }

    public Integer getQuantity() {
        return quantity;
    }

    public void setQuantity(Integer quantity) {
        this.quantity = quantity;
    }

    public LocalDateTime getExpirydate() {
        return expirydate;
    }

    public void setExpirydate(LocalDateTime expirydate) {
        this.expirydate = expirydate;
    }

    public LocalDateTime getInwarddate() {
        return inwarddate;
    }

    public void setInwarddate(LocalDateTime inwarddate) {
        this.inwarddate = inwarddate;
    }

    public String getIngredients() {
        return ingredients;
    }

    public void setIngredients(String ingredients) {
        this.ingredients = ingredients;
    }

    public Integer getPrice() {
        return price;
    }

    public void setPrice(Integer price) {
        this.price = price;
    }

    public String getOffer() {
        return offer;
    }

    public void setOffer(String offer) {
        this.offer = offer;
    }

    public Integer getDiscount() {
        return discount;
    }

    public void setDiscount(Integer discount) {
        this.discount = discount;
    }

    public String getPhoto() {
        return photo;
    }

    public void setPhoto(String photo) {
        this.photo = photo;
    }

    public Category getCategory1() {
        return category1;
    }

    public void setCategory1(Category category1) {
        this.category1 = category1;
    }

    public List<Sales> getSales2() {
        return sales2;
    }

    public void setSales2(List<Sales> sales2) {
        this.sales2 = sales2;
    }

    @ManyToOne
    @JoinColumn(name="categoryid")
    private Category category1;

    @OneToMany(mappedBy = "products2")
    @JsonIgnore
    private List<Sales> sales2;
}
