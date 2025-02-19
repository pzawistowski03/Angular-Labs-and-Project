package com.playtogether.backend.feature.user.dto;

import lombok.*;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class PublicUserResponseDto {
    private String username;
    private String firstName;
}
