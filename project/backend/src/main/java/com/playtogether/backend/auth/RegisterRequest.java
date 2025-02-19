package com.playtogether.backend.auth;

import jakarta.validation.constraints.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;



@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class RegisterRequest {

    @NotBlank(message = "USERNAME_REQUIRED")
    @Size(min = 8, max = 25, message = "USERNAME_LENGTH")
    @Pattern(
            regexp = "^[A-Za-z][A-Za-z0-9_]{7,29}$",
            message = "USERNAME_PATTERN"
    )
    private String username;

    @NotBlank(message = "FIRST_NAME_REQUIRED")
    @Size(max = 25, min = 2, message = "FIRST_NAME_LENGTH")
    @Pattern(
            regexp = "^[a-zA-Z\\xC0-\\uFFFF]+([ \\-']{0,1}[a-zA-Z\\xC0-\\uFFFF]+){0,2}[.]{0,1}$",
            message = "FIRST_NAME_PATTERN")
    private String firstName;

    @NotBlank(message = "LAST_NAME_REQUIRED")
    @Size(max = 25, min = 2, message = "LAST_NAME_LENGTH")
    @Pattern(
            regexp = "^[a-zA-Z\\xC0-\\uFFFF]+([ \\-']{0,1}[a-zA-Z\\xC0-\\uFFFF]+){0,2}[.]{0,1}$",
            message = "LAST_NAME_PATTERN")
    private String lastName;

    @Email(message = "EMAIL_INVALID")
    @NotEmpty(message = "EMAIL_REQUIRED")
    @NotBlank(message = "EMAIL_REQUIRED")
    private String email;

    @NotBlank(message = "PASSWORD_REQUIRED")
    @Size(min = 8, max=50, message = "PASSWORD_LENGTH")
    @Pattern(
            regexp = "^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*])[a-zA-Z0-9!@#$%^&*]+$",
            message = "PASSWORD_PATTERN"
    )
    private String password;
}
