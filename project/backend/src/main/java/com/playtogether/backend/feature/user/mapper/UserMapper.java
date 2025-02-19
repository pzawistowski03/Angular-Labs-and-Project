package com.playtogether.backend.feature.user.mapper;


import com.playtogether.backend.feature.user.dto.AuthenticatedUserResponseDto;
import com.playtogether.backend.feature.user.dto.PublicUserResponseDto;
import com.playtogether.backend.feature.user.model.User;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class UserMapper {
    public AuthenticatedUserResponseDto toAuthenticatedUserResponse(User user) {
        return AuthenticatedUserResponseDto
                .builder()
                .firstName(user.getFirstName())
                .lastName(user.getLastName())
                .email(user.getEmail())
                .username(user.getUsername())
                .build();
    }

    public PublicUserResponseDto toPublicUserResponse(User user) {
        return PublicUserResponseDto
                .builder()
                .username(user.getUsername())
                .firstName(user.getFirstName())
                .build();
    }
}
