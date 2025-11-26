package com.example.nasaapod.model;

import com.fasterxml.jackson.annotation.JsonProperty;

public class APODResponse {
    private String date;
    private String title;
    private String explanation;
    private String url;
    
    @JsonProperty("hdurl")
    private String hdUrl;  
    
    @JsonProperty("media_type")
    private String mediaType;  
    
    @JsonProperty("service_version")
    private String serviceVersion;  
    
    private String copyright;

    // getters and setters 
    public String getDate() { return date; }
    public void setDate(String date) { this.date = date; }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public String getExplanation() { return explanation; }
    public void setExplanation(String explanation) { this.explanation = explanation; }

    public String getUrl() { return url; }
    public void setUrl(String url) { this.url = url; }

    public String getHdUrl() { return hdUrl; }  
    public void setHdUrl(String hdUrl) { this.hdUrl = hdUrl; }

    public String getMediaType() { return mediaType; }  
    public void setMediaType(String mediaType) { this.mediaType = mediaType; }

    public String getServiceVersion() { return serviceVersion; } 
    public void setServiceVersion(String serviceVersion) { this.serviceVersion = serviceVersion; }

    public String getCopyright() { return copyright; }
    public void setCopyright(String copyright) { this.copyright = copyright; }
}