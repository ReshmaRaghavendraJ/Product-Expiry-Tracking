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

public class Billed
{
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer billno;
    private String customername;
    private String mobileno;
    private Double nettotal;
    @JsonFormat(shape = JsonFormat.Shape.STRING, pattern = "yyyy-MM-dd'T'HH:mm")
    private LocalDateTime datetime;

    public Billed()
    {
    }

    public Billed(Integer billno, String customername, String mobileno, Double nettotal, LocalDateTime datetime, List<Sales> sales1) {
        this.billno = billno;
        this.customername = customername;
        this.mobileno = mobileno;
        this.nettotal = nettotal;
        this.datetime = datetime;
        this.sales1 = sales1;
    }

    public Integer getBillno() {
        return billno;
    }

    public void setBillno(Integer billno) {
        this.billno = billno;
    }

    public String getCustomername() {
        return customername;
    }

    public void setCustomername(String customername) {
        this.customername = customername;
    }

    public String getMobileno() {
        return mobileno;
    }

    public void setMobileno(String mobileno) {
        this.mobileno = mobileno;
    }

    public Double getNettotal() {
        return nettotal;
    }

    public void setNettotal(Double nettotal) {
        this.nettotal = nettotal;
    }

    public LocalDateTime getDatetime() {
        return datetime;
    }

    public void setDatetime(LocalDateTime datetime) {
        this.datetime = datetime;
    }

    public List<Sales> getSales1() {
        return sales1;
    }

    public void setSales1(List<Sales> sales1) {
        this.sales1 = sales1;
    }

    @OneToMany(mappedBy = "billed1")
    @JsonIgnore
    private List<Sales> sales1;

}
