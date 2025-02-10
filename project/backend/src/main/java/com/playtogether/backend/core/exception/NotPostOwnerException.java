package com.playtogether.backend.core.exception;

public class NotPostOwnerException extends RuntimeException {
    public NotPostOwnerException(String message) {
        super(message);
    }
}
