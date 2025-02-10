package com.playtogether.backend.auth;

import com.playtogether.backend.feature.user.dto.AuthenticatedUserResponseDto;
import com.playtogether.backend.feature.user.dto.UpdateUserRequest;
import com.playtogether.backend.feature.user.model.User;
import com.playtogether.backend.feature.user.service.UserService;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.support.ServletUriComponentsBuilder;

import java.net.URI;

@RestController
@RequestMapping("/auth")
@RequiredArgsConstructor
@Tag(name = "Authentication")
public class AuthenticationController {

    private final UserService userService;
    private final AuthenticationService authService;

    @PostMapping("/register")
    public ResponseEntity<AuthenticationResponse> register (
            @RequestBody @Valid RegisterRequest request
    ) {
        URI location = ServletUriComponentsBuilder
                .fromCurrentRequest()
                .path("/{username}")
                .buildAndExpand(request.getUsername())
                .toUri();
        return ResponseEntity.created(location).body(authService.register(request));
    }

    @PostMapping("/authenticate")
    public ResponseEntity<AuthenticationResponse> authenticate (
            @RequestBody @Valid AuthenticationRequest request
    ) {
        return ResponseEntity.ok(authService.authenticate(request));
    }

    @GetMapping("/user")
    public ResponseEntity<AuthenticatedUserResponseDto> getCurrentUser(
            @AuthenticationPrincipal User user
    ) {
        return ResponseEntity.ok(userService.getUser(user));
    }


    @PatchMapping()
    public ResponseEntity<AuthenticatedUserResponseDto> updateUser(
            @AuthenticationPrincipal User userDetails,
            @Valid @RequestBody UpdateUserRequest updatedUser
    ) {
        AuthenticatedUserResponseDto updatedUserData = userService.updateUser(userDetails, updatedUser);
        return ResponseEntity.ok(updatedUserData);
    }

    @DeleteMapping()
    public ResponseEntity<Void> deleteUser(
            @AuthenticationPrincipal User user
    ) {
        userService.deleteById(user.getId());
        return ResponseEntity.noContent().build();
    }
}
