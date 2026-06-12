package com.project.siwargi.exception;

// Syarat OOP: Custom Exception
public class ResourceNotFoundException extends RuntimeException {
    
    public ResourceNotFoundException(String message) {
        super(message);
    }
}