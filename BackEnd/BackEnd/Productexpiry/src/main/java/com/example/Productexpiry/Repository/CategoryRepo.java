package com.example.Productexpiry.Repository;

import com.example.Productexpiry.Entity.Category;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CategoryRepo extends JpaRepository<Category,Integer>
{
}
