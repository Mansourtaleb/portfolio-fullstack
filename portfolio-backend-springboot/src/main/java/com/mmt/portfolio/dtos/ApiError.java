package com.mmt.portfolio.dtos;

import java.time.Instant;
import java.util.Map;

public class ApiError {
    public Instant timestamp = Instant.now();
    public int status;
    public String error;
    public String message;
    public Map<String, String> fieldErrors;

    public ApiError(int status, String error, String message, Map<String,String> fieldErrors) {
        this.status = status; this.error = error; this.message = message; this.fieldErrors = fieldErrors;
    }
}
