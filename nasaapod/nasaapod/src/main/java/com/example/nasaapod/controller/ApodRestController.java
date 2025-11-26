package com.example.nasaapod.controller;

import com.example.nasaapod.Service.ApodService;
import com.example.nasaapod.model.APODResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/apod")
public class ApodRestController {

    @Autowired
    private ApodService apodService;
    
    public ApodRestController() {
        System.out.println("✅ ApodController is being created!");
    }

   
    // Get today's astronomy picture
    @GetMapping("/today")
    public APODResponse getToday() {
        return apodService.getToday();
    }
    
    @GetMapping("/test")
    public String test() {
        return "NASA APOD Service is working! Time: " + LocalDate.now();
    }

    // Get astronomy picture for a specific date
    @GetMapping("/date/{date}")
    public APODResponse getByDate(@PathVariable @DateTimeFormat(pattern = "yyyy-MM-dd") LocalDate date) {
        return apodService.getByDate(date);
    }

    // Get recent astronomy pictures (last N days)
    @GetMapping("/recent/{count}")
    public List<APODResponse> getRecent(@PathVariable int count) {
        return apodService.getRecent(count);
    }

    // Get astronomy pictures for a date range
    @GetMapping("/range")
    public List<APODResponse> getByDateRange(
            @RequestParam @DateTimeFormat(pattern = "yyyy-MM-dd") LocalDate start,
            @RequestParam @DateTimeFormat(pattern = "yyyy-MM-dd") LocalDate end) {
        return apodService.getByDateRange(start, end);
    }

    // Clear cache (admin endpoint)
    @PostMapping("/clear-cache")
    public String clearCache() {
        apodService.clearCache();
        return "Cache cleared successfully!";
    }
}