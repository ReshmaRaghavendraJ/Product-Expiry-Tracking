package com.example.Productexpiry.Entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.security.SecureRandom;

@Entity
@Getter
@Setter

public class Staff
{
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer staffid;
    private String name;
    private String qualification;
    private String emailid;
    private String address;
    private String password;
    private String phoneno;
    @Lob
    @Column(columnDefinition = "LONGTEXT")
    private String photo;

    public Staff()
    {
        generatepassword();
    }

    public void generatepassword()
    {
        String chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
        SecureRandom random = new SecureRandom();
        StringBuilder passwordBuilder = new StringBuilder(8);

        for (int i = 0; i < 8; i++) { // Generate an 8-character password
            int index = random.nextInt(chars.length());
            passwordBuilder.append(chars.charAt(index));
        }
        this.password = passwordBuilder.toString();
    }

    public Staff(Integer staffid, String name, String qualification, String emailid, String address, String password, String phoneno, String photo) {
        this.staffid = staffid;
        this.name = name;
        this.qualification = qualification;
        this.emailid = emailid;
        this.address = address;
        this.password = password;
        this.phoneno = phoneno;
        this.photo = photo;
    }

    public Integer getStaffid() {
        return staffid;
    }

    public void setStaffid(Integer staffid) {
        this.staffid = staffid;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getQualification() {
        return qualification;
    }

    public void setQualification(String qualification) {
        this.qualification = qualification;
    }

    public String getEmailid() {
        return emailid;
    }

    public void setEmailid(String emailid) {
        this.emailid = emailid;
    }

    public String getAddress() {
        return address;
    }

    public void setAddress(String address) {
        this.address = address;
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }

    public String getPhoneno() {
        return phoneno;
    }

    public void setPhoneno(String phoneno) {
        this.phoneno = phoneno;
    }

    public String getPhoto() {
        return photo;
    }

    public void setPhoto(String photo) {
        this.photo = photo;
    }
}
