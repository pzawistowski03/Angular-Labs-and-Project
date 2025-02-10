package com.playtogether.backend.feature.user.dto;


import com.playtogether.backend.feature.user.model.role.Role;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import lombok.experimental.SuperBuilder;

import java.time.LocalDateTime;
import java.util.UUID;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@SuperBuilder
public class AdminUserDto extends BasicUserDto{
    private UUID id;
    private Role role;
    private LocalDateTime createdAt;
    private String email;
}
