package com.playtogether.backend.core.handler.exception;

public class TokenUserMismatchException extends RuntimeException {
    public TokenUserMismatchException(String message) {
        super(message);
    }
}