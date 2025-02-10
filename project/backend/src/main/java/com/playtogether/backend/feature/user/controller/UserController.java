package com.playtogether.backend.feature.user.controller;

import com.playtogether.backend.feature.user.dto.AuthenticatedUserResponseDto;
import com.playtogether.backend.feature.user.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;


@RestController
@RequestMapping("/users")
@RequiredArgsConstructor
public class UserController {
    private final UserService userService;

    @GetMapping("/{username}")
    public ResponseEntity<AuthenticatedUserResponseDto> getUser(
            @PathVariable String username
    ) {
        return ResponseEntity.ok(userService.findByUsername(username));
    }
}

