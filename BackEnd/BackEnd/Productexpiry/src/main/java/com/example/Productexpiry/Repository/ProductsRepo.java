package com.example.Productexpiry.Repository;

import com.example.Productexpiry.Entity.Products;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

public interface ProductsRepo extends JpaRepository<Products,Integer>
{

    @Query("SELECT p FROM Products p WHERE p.expirydate BETWEEN :now AND :futureDate")
    List<Products> findExpiringProducts(@Param("now") LocalDateTime now, @Param("futureDate") LocalDateTime futureDate);

    List<Products> findByOffer(String y);


    List<Products> findByCompanynameContainingIgnoreCaseOrProductnameContainingIgnoreCase(String companyName, String productName);


    @Query("SELECT p FROM Products p WHERE TRIM(LOWER(p.productname)) = TRIM(LOWER(:productname))")
    Optional<Products> findByProductnameIgnoreCase(@Param("productname") String productname);



}
