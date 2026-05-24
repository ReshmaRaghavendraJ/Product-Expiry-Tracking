package com.example.Productexpiry.Controller;

import com.example.Productexpiry.Entity.Products;
import com.example.Productexpiry.Entity.Weeks;
import com.example.Productexpiry.Repository.CategoryRepo;
import com.example.Productexpiry.Repository.ProductsRepo;
import com.example.Productexpiry.Repository.WeeksRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.time.temporal.ChronoUnit;
import java.util.Collections;
import java.util.List;
import java.util.Optional;

@RestController
@CrossOrigin("*")

public class ProductsController
{
    @Autowired
    ProductsRepo productsRepo;

    @Autowired
    CategoryRepo categoryRepo;

    @Autowired
    WeeksRepo weeksRepo;

    /* Add Products */
    @PostMapping("/addproducts/{categoryid}")
    public ResponseEntity<?> addproducts(@PathVariable Integer categoryid,@RequestBody Products obj)
    {
        var categoryinfo=categoryRepo.findById(categoryid).orElseThrow(()->new RuntimeException("Categoryid not found"));
       obj.setCategory1(categoryinfo);
        obj.setInwarddate(LocalDateTime.now());
        productsRepo.save(obj);
        return new ResponseEntity<>("Products Added Successfully", HttpStatus.OK);
    }

    /* Display All Products */
    @GetMapping("/getallproducts")
    public ResponseEntity<?> getallproducts()
    {
        List<Products> productlist=productsRepo.findAll();
        return new ResponseEntity<>(productlist,HttpStatus.OK);
    }

    /* Display Particular products based on id */
    @GetMapping("/getproducts/{productid}")
    public ResponseEntity<?> getproducts(@PathVariable Integer productid)
    {
        var productinfo=productsRepo.findById(productid).orElseThrow(()->new RuntimeException("productid not found"));
        return new ResponseEntity<>(productinfo,HttpStatus.OK);
    }

    /* Update Particular Products */
    @PutMapping("/updateproducts/{productid}")
    public ResponseEntity<?> updateproducts(@PathVariable Integer productid,@RequestBody Products obj)
    {
        var productinfo=productsRepo.findById(productid).orElseThrow(()->new RuntimeException("Productid not found"));
        productinfo.setDescripion(obj.getDescripion());
        productinfo.setExpirydate(obj.getExpirydate());
        productinfo.setIngredients(obj.getIngredients());
        productinfo.setPrice(obj.getPrice());
        productinfo.setProductname(obj.getProductname());
        productinfo.setCompanyname(obj.getCompanyname());
        productinfo.setQuantity(obj.getQuantity());
        productinfo.setCategory1(obj.getCategory1());
        productsRepo.save(productinfo);
        return new ResponseEntity<>("Product Updated Successfully",HttpStatus.OK);
    }

    /* Delete Particular Products */
    @DeleteMapping("/deleteproducts/{productid}")
    public ResponseEntity<?> deleteproducts(@PathVariable Integer productid)
    {
        var productinfo=productsRepo.findById(productid).orElseThrow(()->new RuntimeException("Productid not found"));
        productsRepo.delete(productinfo);
        return new ResponseEntity<>("Product Deleted Successfully",HttpStatus.OK);
    }

    /* Get products nearing expiry */
    @GetMapping("/getexpiringproducts/{weekid}")
    public ResponseEntity<List<Products>> getExpiringProducts(@PathVariable Integer weekid) {
        LocalDateTime now = LocalDateTime.now();
        long weekselected = weekid.longValue();
        // Fetch number of days from Weeks entity
        Weeks week = weeksRepo.findById(weekid)
                .orElseThrow(() -> new RuntimeException("Week not found"));
        LocalDateTime futureDate = now.plusDays((weekselected * 7 )-1);

        // Get products expiring within the given date range
        List<Products> expiringProducts = productsRepo.findExpiringProducts(now, futureDate);

        return ResponseEntity.ok(expiringProducts);
    }

    /* Update Products by adding Discounts */
    @PutMapping("/adddiscounts/{productid}")
    public ResponseEntity<?> adddiscounts(@PathVariable Integer productid,@RequestBody Products obj)
    {
        var prodinfo=productsRepo.findById(productid).orElseThrow(()->new RuntimeException("Productid not found"));
        prodinfo.setDiscount(obj.getDiscount());   // Update discount
        prodinfo.setOffer("Y");   // Mark as "Offer Applied"
        // Calculate discounted price
        Integer finalprice=prodinfo.getPrice()-(prodinfo.getPrice()*prodinfo.getDiscount()/100);
        prodinfo.setPrice(finalprice);//Update price with discount
        productsRepo.save(prodinfo);  // Save updated product details
        return new ResponseEntity<>("Offers Updated Successfully",HttpStatus.OK);
    }

    /* View Only Offerering Products - "Y" */
    @GetMapping("/displayofferproducts")
    public ResponseEntity<?> displayofferproducts()
    {
        List<Products> offerlist=productsRepo.findByOffer("Y");
        if(offerlist.isEmpty())
        {
            return new ResponseEntity<>("No Offers Found",HttpStatus.CONFLICT);
        }
        else {
            return new ResponseEntity<>(offerlist, HttpStatus.OK);
        }
    }

    /* Delete the offering Products after Expiry Date Reaches */
    @DeleteMapping("/deleteofferproducts/{productid}")
    public ResponseEntity<String> deleteOfferProducts(@PathVariable Integer productid) {
        LocalDateTime now = LocalDateTime.now();
        var productInfo = productsRepo.findById(productid)
                .orElseThrow(() -> new RuntimeException("Product ID not found"));

        if (productInfo.getExpirydate().isBefore(now)) {
            productsRepo.delete(productInfo);
            return ResponseEntity.ok("Offer closed...");
        } else {
            return ResponseEntity.badRequest().body("Product is not expired, cannot be deleted");
        }
    }


    @GetMapping("/searchProducts")
    public ResponseEntity<List<Products>> searchProducts(@RequestParam(required = false) String searchTerm) {
        if (searchTerm == null || searchTerm.trim().isEmpty()) {
            return ResponseEntity.badRequest().body(Collections.emptyList()); // Handle empty search case
        }

        List<Products> prodlist = productsRepo.findByCompanynameContainingIgnoreCaseOrProductnameContainingIgnoreCase(searchTerm, searchTerm);
        return prodlist.isEmpty() ? ResponseEntity.notFound().build() : ResponseEntity.ok(prodlist);
    }

    /* Display Product Details based on Categoryid */
    @GetMapping("/getprod/{categoryid}")
    public ResponseEntity<?> getprod(@PathVariable Integer categoryid)
    {
        var categoryinfo=categoryRepo.findById(categoryid).orElseThrow(()->new RuntimeException("Category id not found"));
        List<Products> prodlist=categoryinfo.getProduct1();
        return new ResponseEntity<>(prodlist,HttpStatus.OK);
    }


    /* Display Products by productname */
    @GetMapping("/getproductsbyname/{productname}")
    public ResponseEntity<?> getproductsbyname(@PathVariable String productname) {
        System.out.println("Searching for product: " + productname);

        List<Products> productsList = productsRepo.findAll();
        for (Products p : productsList) {
            System.out.println("Database Product: " + p.getProductname());
        }

        Optional<Products> productInfo = productsRepo.findByProductnameIgnoreCase(productname);

        if (productInfo.isEmpty()) {
            System.out.println("No product found for name: " + productname);
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Product not found");
        }

        System.out.println("Product found: " + productInfo.get());
        return ResponseEntity.ok(productInfo.get());
    }


    /* Update Stock Products Quantity,Price,Expirydate */
    @PutMapping("/updatestocks/{productid}")
    public ResponseEntity<?> updatestocks(@PathVariable Integer productid,@RequestBody Products obj)
    {
        var productinfo=productsRepo.findById(productid).orElseThrow(()->new RuntimeException("Productid not found"));
        productinfo.setExpirydate(obj.getExpirydate());
        productinfo.setPrice(obj.getPrice());
        productinfo.setQuantity(obj.getQuantity());
        productsRepo.save(productinfo);
        return new ResponseEntity<>("Stocks Updated Successfully",HttpStatus.OK);
    }
}


