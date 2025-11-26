package com.example.nasaapod.Service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.cache.annotation.CacheEvict;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;
import com.example.nasaapod.model.APODResponse;

import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.Arrays;
import java.util.List;

@Service 
public class ApodService {

    @Autowired
    private RestTemplate restTemplate;

    @Value("${nasa.api.base-url:https://api.nasa.gov}")
    private String nasaBaseUrl;

    @Value("${nasa.api.apod-endpoint:/planetary/apod}")
    private String apodEndpoint;

    private String getApiKey() {
        String key = System.getenv("NASA_API_KEY");
        if (key == null || key.trim().isEmpty()) {
            throw new IllegalStateException("NASA_API_KEY environment variable is not set");
        }
        return key.trim();
    }

    // Get today's APOD
    @Cacheable(value = "apodCache", key = "'today'")
    public APODResponse getToday() {
        return fetchAPODByDate(LocalDate.now());
    }

    // Get APOD by specific date
    @Cacheable(value = "apodCache", key = "#date.toString()")
    public APODResponse getByDate(LocalDate date) {
        return fetchAPODByDate(date);
    }

    // Get recent APODs (last 'count' days)
    @Cacheable(value = "apodCache", key = "'recent_' + #count")
    public List<APODResponse> getRecent(int count) {
        if (count <= 0) {
            throw new RuntimeException("Count must be greater than zero");
        }
        LocalDate endDate = LocalDate.now();
        LocalDate startDate = endDate.minusDays(count - 1);
        return fetchAPODsByDateRange(startDate, endDate);
    }

    // Get APODs by date range
    @Cacheable(value = "apodCache", key = "'range_' + #start.toString() + '_' + #end.toString()")
    public List<APODResponse> getByDateRange(LocalDate start, LocalDate end) {
        validateDateRange(start, end);
        return fetchAPODsByDateRange(start, end);
    }

    // Clear all cache
    @CacheEvict(value = "apodCache", allEntries = true)
    public void clearCache() {
        // cache cleared by annotation
    }

    // fetch single APOD
    private APODResponse fetchAPODByDate(LocalDate date) {
        if (date == null) {
            date = LocalDate.now();
        }
        validateDateNotFuture(date);

        String url = buildAPODUrl(date, null);
        APODResponse response = restTemplate.getForObject(url, APODResponse.class);

        if (response == null) {
            throw new RuntimeException("No APOD data found for date: " + date);
        }

        return response;
    }

    // fetch multiple APODs
    private List<APODResponse> fetchAPODsByDateRange(LocalDate startDate, LocalDate endDate) {
        validateDateRange(startDate, endDate);

        String url = buildAPODUrl(startDate, endDate);
        APODResponse[] responses = restTemplate.getForObject(url, APODResponse[].class);

        if (responses == null || responses.length == 0) {
            throw new RuntimeException("No APOD data found for date range: " + startDate + " to " + endDate);
        }

        return Arrays.asList(responses);
    }

    // Build the NASA APOD URL
    private String buildAPODUrl(LocalDate date, LocalDate endDate) {
        String baseUrl = "https://api.nasa.gov/planetary/apod?api_key=" + getApiKey();
        
        if (date != null && endDate == null) {
            return baseUrl + "&date=" + date.toString();
        } else if (date != null && endDate != null) {
            return baseUrl + "&start_date=" + date.toString() + "&end_date=" + endDate.toString();
        }
        
        return baseUrl;
    }
    
    // Validation helpers
    private void validateDateNotFuture(LocalDate date) {
        if (date.isAfter(LocalDate.now())) {
            throw new RuntimeException("Cannot fetch APOD for future date: " + date);
        }
    }

    private void validateDateRange(LocalDate start, LocalDate end) {
        if (start == null || end == null) {
            throw new RuntimeException("Start date and end date are required");
        }

        if (start.isAfter(end)) {
            throw new RuntimeException("Start date cannot be after end date");
        }

        if (start.isAfter(LocalDate.now())) {
            throw new RuntimeException("Start date cannot be in the future");
        }

        long daysBetween = ChronoUnit.DAYS.between(start, end);
        if (daysBetween < 0) {
            throw new RuntimeException("Invalid date range");
        }

        if (daysBetween > 30) {
            throw new RuntimeException("Date range cannot exceed 30 days");
        }
    }
    
    
    
}