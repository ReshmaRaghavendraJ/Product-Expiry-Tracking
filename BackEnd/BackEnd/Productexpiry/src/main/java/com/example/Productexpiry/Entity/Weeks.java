package com.example.Productexpiry.Entity;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import lombok.Getter;
import lombok.Setter;

@Entity
@Getter
@Setter

public class Weeks
{
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer weekid;
    private Integer noofweeks;
    private Integer noofdays;

    public Weeks()
    {
    }

    public Weeks(Integer weekid, Integer noofweeks, Integer noofdays) {
        this.weekid = weekid;
        this.noofweeks = noofweeks;
        this.noofdays = noofdays;
    }

    public Integer getWeekid() {
        return weekid;
    }

    public void setWeekid(Integer weekid) {
        this.weekid = weekid;
    }

    public Integer getNoofweeks() {
        return noofweeks;
    }

    public void setNoofweeks(Integer noofweeks) {
        this.noofweeks = noofweeks;
    }

    public Integer getNoofdays() {
        return noofdays;
    }

    public void setNoofdays(Integer noofdays) {
        this.noofdays = noofdays;
    }
}
