package com.example.Productexpiry.Controller;

import com.example.Productexpiry.Entity.Billed;
import com.example.Productexpiry.Repository.BilledRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.Map;

@RestController
@CrossOrigin("*")

public class BilledController
{
    @Autowired
    BilledRepo billedRepo;

    /* Add Billed Details */
    @PostMapping("/addbilleddetails")
    public ResponseEntity<?> addbilleddetails(@RequestBody Billed obj)
    {
        obj.setDatetime(LocalDateTime.now());
        Billed billinfo=billedRepo.save(obj);
        Map<String, Object> response = new HashMap<>();
        response.put("message", "Billed details added successfully");
        response.put("billno", billinfo.getBillno());
        return new ResponseEntity<>(response, HttpStatus.OK);
    }
}
