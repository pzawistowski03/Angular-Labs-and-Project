package com.playtogether.backend.feature.user.mapper;

import com.playtogether.backend.feature.user.dto.BasicUserDto;
import com.playtogether.backend.feature.user.model.User;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class BasicUserMapper {

    public BasicUserDto toBasicUserDto(User user) {
        return BasicUserDto.builder()
                .firstName(user.getFirstName())
                .lastName(user.getLastName())
                .username(user.getName())
                .build();
    }
}
