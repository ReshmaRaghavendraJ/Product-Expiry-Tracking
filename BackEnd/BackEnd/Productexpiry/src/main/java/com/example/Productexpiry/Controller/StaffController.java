package com.example.Productexpiry.Controller;

import com.example.Productexpiry.Entity.Staff;
import com.example.Productexpiry.Repository.StaffRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@CrossOrigin("*")
public class StaffController
{
    @Autowired
    StaffRepo staffRepo;

    /* Register Staff Details */
    @PostMapping("/Registerstaff")
    public ResponseEntity<?> Registerstaff(@RequestBody Staff obj)
    {
        obj.generatepassword();
        staffRepo.save(obj);
        return new ResponseEntity<>("Staffs added Successfully", HttpStatus.OK);
    }

    /* Staff Login Check */
    @GetMapping("/stafflogincheck/{emailid}/{password}")
    public ResponseEntity<?> stafflogincheck(@PathVariable String emailid,@PathVariable String password)
    {
        try
        {
            Staff staffinfo=staffRepo.findByEmailid(emailid).orElseThrow(()->new RuntimeException("Staff Emailid not found"));
            if(!staffinfo.getPassword().equals(password))
            {
                return new ResponseEntity<>("Staff Password is Incorrect",HttpStatus.UNAUTHORIZED);
            }
            else
            {
                return new ResponseEntity<>(staffinfo,HttpStatus.OK);
            }
        }
        catch (RuntimeException e)
        {
            Map<String,Object> errorResponse=new HashMap<>();
            errorResponse.put("error",e.getMessage());
            return new ResponseEntity<>(errorResponse,HttpStatus.NOT_FOUND);
        }
    }

    /* Display All Staffs */
    @GetMapping("/displaystaffs")
    public ResponseEntity<?> displaystaffs()
    {
        List<Staff> stafflist=staffRepo.findAll();
        return new ResponseEntity<>(stafflist,HttpStatus.OK);
    }

    /* Update Staff Profiles */
    @PutMapping("/updateprofile/{staffid}")
    public ResponseEntity<?> updateprofile(@PathVariable Integer staffid,@RequestBody Staff obj)
    {
        var staffinfo=staffRepo.findById(staffid).orElseThrow(()->new RuntimeException("Staffid not found"));
        staffinfo.setAddress(obj.getAddress());
        staffinfo.setEmailid(obj.getEmailid());
        staffinfo.setQualification(obj.getQualification());
        staffinfo.setName(obj.getName());
        staffinfo.setPassword(obj.getPassword());
        staffinfo.setPhoto(obj.getPhoto());
        staffinfo.setPhoneno(obj.getPhoneno());
        staffRepo.save(staffinfo);
        return new ResponseEntity<>("Staff Detals Updated Successfully",HttpStatus.OK);
    }

    /* Display Particular Staffs Details */
    @GetMapping("/getstaff/{staffid}")
    public ResponseEntity<?> getstaff(@PathVariable Integer staffid)
    {
        var staffinfo=staffRepo.findById(staffid).orElseThrow(()->new RuntimeException("Staffid not found"));
        staffinfo.getPassword();
        staffinfo.generatepassword();
        staffinfo.getAddress();
        staffinfo.getName();
        staffinfo.getPhoneno();
        staffinfo.getEmailid();
        staffinfo.getPhoto();
        return new ResponseEntity<>(staffinfo,HttpStatus.OK);
    }
}
