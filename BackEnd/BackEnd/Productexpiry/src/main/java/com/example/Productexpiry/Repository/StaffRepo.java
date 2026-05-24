package com.example.Productexpiry.Repository;

import com.example.Productexpiry.Entity.Staff;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface StaffRepo extends JpaRepository<Staff,Integer>
{
    Optional<Staff> findByEmailid(String emailid);
}
