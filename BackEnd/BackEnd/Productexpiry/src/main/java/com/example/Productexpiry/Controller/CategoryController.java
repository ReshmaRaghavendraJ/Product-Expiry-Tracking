package com.example.Productexpiry.Controller;

import com.example.Productexpiry.Entity.Category;
import com.example.Productexpiry.Repository.CategoryRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin("*")
public class CategoryController
{
    @Autowired
    CategoryRepo categoryRepo;

    /* Add Category */
    @PostMapping("/addcategory")
    public ResponseEntity<?> addcategory(@RequestBody Category obj)
    {
        categoryRepo.save(obj);
        return new ResponseEntity<>("Category added Successfully", HttpStatus.OK);
    }

    /* Display All Category */
    @GetMapping("/getallcategory")
    public ResponseEntity<?> getallcategory()
    {
        List<Category> categorylist=categoryRepo.findAll();
        return new ResponseEntity<>(categorylist,HttpStatus.OK);
    }

    /* Delete Particular Category */
    @DeleteMapping("/deletecategory/{categoryid}")
    public ResponseEntity<?> deletecategory(@PathVariable Integer categoryid)
    {
        var categoryinfo=categoryRepo.findById(categoryid).orElseThrow(()->new RuntimeException("Categoryid not found"));
        categoryRepo.delete(categoryinfo);
        return new ResponseEntity<>("Category deleted Successfully",HttpStatus.OK);
    }

    /* Update Category Details */
    @PutMapping("/updatecategory/{categoryid}")
    public ResponseEntity<?> updatecategory(@PathVariable Integer categoryid,@RequestBody Category obj)
    {
        var categoryinfo=categoryRepo.findById(categoryid).orElseThrow(()->new RuntimeException("Categoryid not found"));
        categoryinfo.setCategory(obj.getCategory());
        categoryinfo.setPhoto(obj.getPhoto());
        categoryRepo.save(categoryinfo);
        return new ResponseEntity<>("Category Updated Successfully",HttpStatus.OK);
    }

    /* Display Particular Category details */
    @GetMapping("/getcategory/{categoryid}")
    public ResponseEntity<?> updatecategory(@PathVariable Integer categoryid)
    {
        var categoryinfo=categoryRepo.findById(categoryid).orElseThrow(()->new RuntimeException("Categoryid not found"));
       categoryinfo.getCategory();
       categoryinfo.getPhoto();
        return new ResponseEntity<>(categoryinfo,HttpStatus.OK);
    }
}
