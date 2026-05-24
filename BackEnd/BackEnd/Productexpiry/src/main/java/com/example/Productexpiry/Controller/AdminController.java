package com.example.Productexpiry.Controller;

import com.example.Productexpiry.Entity.Admin;
import com.example.Productexpiry.Repository.AdminRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RestController;

import java.util.HashMap;
import java.util.Map;

@RestController
@CrossOrigin("*")

public class AdminController
{
    @Autowired
    AdminRepo adminRepo;
    /* Admin Login Check */
    @GetMapping("/adminlogincheck/{emailid}/{password}")
    public ResponseEntity<?> adminlogincheck(@PathVariable String emailid,@PathVariable String password)
    {
        try {
            Admin admininfo = adminRepo.findByEmailid(emailid).orElseThrow(() -> new RuntimeException("Emailid not found"));
            if (!admininfo.getPassword().equals(password)) {
                return new ResponseEntity<>("Admin Password is Incorrect", HttpStatus.UNAUTHORIZED);
            } else {
                return new ResponseEntity<>(admininfo, HttpStatus.OK);
            }
        }
        catch (RuntimeException e)
        {
            Map<String,Object> errorResponse=new HashMap<>();
            errorResponse.put("error",e.getMessage());
            return new ResponseEntity<>(errorResponse,HttpStatus.NOT_FOUND);
        }
    }
}
