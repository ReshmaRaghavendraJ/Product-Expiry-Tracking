package com.example.Productexpiry.Entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

@Entity
@Getter
@Setter

public class Sales
{
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer salesid;
    private Integer qty;
    private Double total;

    public Sales()
    {
    }

    public Sales(Integer salesid, Integer qty, Double total, Billed billed1, Products products2) {
        this.salesid = salesid;
        this.qty = qty;
        this.total = total;
        this.billed1 = billed1;
        this.products2 = products2;
    }

    public Integer getSalesid() {
        return salesid;
    }

    public void setSalesid(Integer salesid) {
        this.salesid = salesid;
    }

    public Integer getQty() {
        return qty;
    }

    public void setQty(Integer qty) {
        this.qty = qty;
    }

    public Double getTotal() {
        return total;
    }

    public void setTotal(Double total) {
        this.total = total;
    }

    public Billed getBilled1() {
        return billed1;
    }

    public void setBilled1(Billed billed1) {
        this.billed1 = billed1;
    }

    public Products getProducts2() {
        return products2;
    }

    public void setProducts2(Products products2) {
        this.products2 = products2;
    }

    @ManyToOne
    @JoinColumn(name="billno")
    private Billed billed1;

    @ManyToOne
    @JoinColumn(name="productid")
    private Products products2;
}
