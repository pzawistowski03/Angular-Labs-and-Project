package com.playtogether.backend.auth;

import com.playtogether.backend.feature.user.dto.AuthenticatedUserResponseDto;
import lombok.*;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class AuthenticationResponse {
    private String token;
    private AuthenticatedUserResponseDto user;
}
