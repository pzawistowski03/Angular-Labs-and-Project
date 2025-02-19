package com.playtogether.backend.feature.user.dto;


import jakarta.validation.constraints.*;
import lombok.*;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class UpdateUserRequest {

    @Size(max = 25, min = 8, message = "USERNAME_LENGTH")
    @Pattern(regexp = "^[A-Za-z][A-Za-z0-9]*$", message = "USERNAME_PATTERN")
    private String username;

    @Size(max = 25, min = 2, message = "FIRST_NAME_LENGTH")
    @Pattern(
            regexp = "^[a-zA-Z\\xC0-\\uFFFF]+([ \\-']{0,1}[a-zA-Z\\xC0-\\uFFFF]+){0,2}[.]{0,1}$",
            message = "FIRST_NAME_PATTERN")
    private String firstName;

    @Size(max = 25, min = 2, message = "LAST_NAME_LENGTH")
    @Pattern(
            regexp = "^[a-zA-Z\\xC0-\\uFFFF]+([ \\-']{0,1}[a-zA-Z\\xC0-\\uFFFF]+){0,2}[.]{0,1}$",
            message = "LAST_NAME_PATTERN")
    private String lastName;

    @Email(message = "EMAIL_INVALID")
    private String email;

    @Size(min = 8, max = 50, message = "PASSWORD_LENGTH")
    @Pattern(
            regexp = "^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*])[a-zA-Z0-9!@#$%^&*]+$",
            message = "PASSWORD_PATTERN"
    )
    private String password;
}
