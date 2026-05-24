package com.example.Productexpiry.Repository;

import com.example.Productexpiry.Entity.Sales;
import org.springframework.data.jpa.repository.JpaRepository;

public interface SalesRepo extends JpaRepository<Sales,Integer>
{

}
