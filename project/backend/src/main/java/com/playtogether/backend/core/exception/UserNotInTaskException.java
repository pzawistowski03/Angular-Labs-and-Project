package com.playtogether.backend.core.handler.exception;

public class UserNotInTaskException extends RuntimeException {
    public UserNotInTaskException(String message) {
        super(message);
    }
}
