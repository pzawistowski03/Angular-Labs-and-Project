package com.playtogether.backend.auth;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class AuthenticationRequest {
    @Email(message = "EMAIL_INVALID")
    @NotEmpty(message = "EMAIL_REQUIRED")
    @NotBlank(message = "EMAIL_REQUIRED")
    private String email;
    @NotEmpty(message = "PASSWORD_REQUIRED")
    @NotBlank(message = "PASSWORD_REQUIRED")
    @Size(min = 8, message = "Password should be 8 characters long minimum")
    private String password;
}
