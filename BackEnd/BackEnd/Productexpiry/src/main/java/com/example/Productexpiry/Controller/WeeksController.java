package com.example.Productexpiry.Controller;

import com.example.Productexpiry.Entity.Weeks;
import com.example.Productexpiry.Repository.WeeksRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin("*")
public class WeeksController
{
    @Autowired
    WeeksRepo weeksRepo;

    /* Add Weeks */
    @PostMapping("/addnoofweeks")
    public ResponseEntity<?> addnoofweeks(@RequestBody Weeks obj)
    {
        weeksRepo.save(obj);
        return new ResponseEntity<>("Weeks added Successfully", HttpStatus.OK);
    }

    /* Display all Weeks */
    @GetMapping("/displayweeks")
    public ResponseEntity<?> displayweeks()
    {
        List<Weeks> weeksList=weeksRepo.findAll();
        return new ResponseEntity<>(weeksList,HttpStatus.OK);
    }
}
