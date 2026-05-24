package com.example.Productexpiry.Repository;

import com.example.Productexpiry.Entity.Billed;
import org.springframework.data.jpa.repository.JpaRepository;

public interface BilledRepo extends JpaRepository<Billed,Integer>
{
}
