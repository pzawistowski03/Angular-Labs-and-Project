package com.playtogether.backend.feature.user.service;


import com.playtogether.backend.feature.user.dto.*;
import com.playtogether.backend.feature.user.mapper.BasicUserMapper;
import com.playtogether.backend.feature.user.mapper.UserMapper;
import com.playtogether.backend.feature.user.repository.UserRepository;
import com.playtogether.backend.configuration.security.JwtService;
import com.playtogether.backend.feature.user.model.User;
import jakarta.persistence.EntityManager;
import jakarta.persistence.EntityNotFoundException;
import jakarta.persistence.PersistenceContext;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.*;


@Service
@RequiredArgsConstructor
public class UserService {

    private final JwtService jwtService;
    private final UserMapper userMapper;
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final BasicUserMapper basicUserMapper;
    private static final String EXCEPTION_MESSAGE = "No user found";

    @PersistenceContext
    private EntityManager entityManager;

    public User getUserByToken(String token) {
        UUID userId = jwtService.extractId(token.replace("Bearer ", ""));
        return userRepository.findById(userId).orElseThrow(() -> new EntityNotFoundException(EXCEPTION_MESSAGE));
    }

    public User getUserByUsername(String username) {
        return userRepository.findByUsername(username).orElseThrow(() -> new EntityNotFoundException("No user found with username: " + username));
    }

    public AuthenticatedUserResponseDto getUser(User user) {
        return userMapper.toAuthenticatedUserResponse(user);
    }

    public AuthenticatedUserResponseDto findByUsername(String username) {
        User user = getUserByUsername(username);

        return userMapper.toAuthenticatedUserResponse(user);
    }

    public AuthenticatedUserResponseDto updateUser(User userDetails, UpdateUserRequest updatedUser) {
        if (updatedUser.getFirstName() != null && !updatedUser.getFirstName().equals(userDetails.getFirstName())) {
            userDetails.setFirstName(updatedUser.getFirstName());
        }
        if (updatedUser.getUsername() != null && !updatedUser.getUsername().equals(userDetails.getUsername())) {
            userDetails.setUsername(updatedUser.getUsername());
        }
        if (updatedUser.getLastName() != null && !updatedUser.getLastName().equals(userDetails.getLastName())) {
            userDetails.setLastName(updatedUser.getLastName());
        }
        if (updatedUser.getEmail() != null && !updatedUser.getEmail().equals(userDetails.getEmail())) {
            userDetails.setEmail(updatedUser.getEmail());
        }
        if (updatedUser.getPassword() != null && !updatedUser.getPassword().equals(userDetails.getPassword())) {
            userDetails.setPassword(passwordEncoder.encode(updatedUser.getPassword()));
        }
        User savedUser = userRepository.save(userDetails);
        return userMapper.toAuthenticatedUserResponse(savedUser);
    }


    @Transactional
    public void deleteById(UUID id) {
        userRepository.deleteById(id);
    }

}
