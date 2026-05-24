package com.example.Productexpiry.Controller;

import com.example.Productexpiry.Entity.Billed;
import com.example.Productexpiry.Entity.Products;
import com.example.Productexpiry.Entity.Sales;
import com.example.Productexpiry.Repository.BilledRepo;
import com.example.Productexpiry.Repository.ProductsRepo;
import com.example.Productexpiry.Repository.SalesRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@CrossOrigin("*")

public class SalesController
{
    @Autowired
    SalesRepo salesRepo;

    @Autowired
    BilledRepo billedRepo;

    @Autowired
    ProductsRepo productsRepo;

    /* Add Sales Information */
    @PostMapping("/addsalesinfo/{billno}/{productid}")
    public ResponseEntity<?> addsalesinfo(@PathVariable Integer billno, @PathVariable Integer productid, @RequestBody Sales obj) {
        Billed billinfo = billedRepo.findById(billno)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Bill number not found"));

        Products productinfo = productsRepo.findById(productid)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Product ID not found"));

        if (obj.getQty() == null || obj.getQty() <= 0) {
            return ResponseEntity.badRequest().body("Invalid quantity");
        }

        if (productinfo.getPrice() == null) {
            return ResponseEntity.badRequest().body("Product price is not set");
        }

        if (productinfo.getQuantity() < obj.getQty()) {
            return ResponseEntity.badRequest().body("Insufficient stock available");
        }

        // Deduct the quantity from the available stock
        productinfo.setQuantity(productinfo.getQuantity() - obj.getQty());
        productsRepo.save(productinfo); // Save updated quantity

        // Set Sales details
        obj.setBilled1(billinfo);
        obj.setProducts2(productinfo);
        obj.setTotal((double) (obj.getQty() * productinfo.getPrice()));

        // Save the sales record
        salesRepo.save(obj);

        // Recalculate net total by summing all sales for the given bill number
        Double newNetTotal = salesRepo.findAll().stream()
                .filter(s -> s.getBilled1().getBillno().equals(billno))
                .mapToDouble(Sales::getTotal)
                .sum();

        billinfo.setNettotal(newNetTotal);
        billedRepo.save(billinfo);

        Map<String, Object> response = new HashMap<>();
        response.put("message", "Sales details added successfully");
        response.put("total", obj.getTotal());
        response.put("Nettotal", newNetTotal);
        response.put("RemainingStock", productinfo.getQuantity());

        return ResponseEntity.ok(response);
    }


    /* display Sales Information */
    @GetMapping("/displaysalesinfo")
    public ResponseEntity<?> displaysalesinfo()
    {
        List<Sales> salesList=salesRepo.findAll();
        return new ResponseEntity<>(salesList,HttpStatus.OK);
    }

}
