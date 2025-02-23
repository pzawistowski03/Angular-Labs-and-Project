package com.playtogether.backend;

import com.playtogether.backend.configuration.security.JwtService;
import com.playtogether.backend.feature.user.model.User;
import com.playtogether.backend.feature.user.model.role.Role;
import io.jsonwebtoken.JwtException;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.test.util.ReflectionTestUtils;

import java.util.UUID;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

class JwtServiceTest {

    private static final String SECRET = "dGVzdC1vbmx5LWp3dC1rZXktZm9yLXVuaXQtdGVzdHMtMDEyMzQ1Njc4OQ==";

    private JwtService jwtService;
    private User user;

    @BeforeEach
    void setUp() {
        jwtService = new JwtService();
        ReflectionTestUtils.setField(jwtService, "secretKey", SECRET);
        ReflectionTestUtils.setField(jwtService, "jwtExpiration", 60_000L);
        user = User.builder().id(UUID.randomUUID()).role(Role.USER).build();
    }

    @Test
    void issuesTokensThatIdentifyTheUser() {
        String token = jwtService.generateToken(user);

        assertThat(jwtService.extractId(token)).isEqualTo(user.getId());
        assertThat(jwtService.isTokenValid(token, user)).isTrue();
    }

    @Test
    void rejectsTokensIssuedForAnotherUser() {
        String token = jwtService.generateToken(user);
        User other = User.builder().id(UUID.randomUUID()).role(Role.USER).build();

        assertThat(jwtService.isTokenValid(token, other)).isFalse();
    }

    @Test
    void rejectsExpiredTokens() {
        ReflectionTestUtils.setField(jwtService, "jwtExpiration", -1_000L);
        String token = jwtService.generateToken(user);

        assertThatThrownBy(() -> jwtService.extractId(token)).isInstanceOf(JwtException.class);
    }

    @Test
    void rejectsTamperedTokens() {
        String token = jwtService.generateToken(user);
        String tampered = token.substring(0, token.length() - 2) + (token.endsWith("A") ? "BB" : "AA");

        assertThatThrownBy(() -> jwtService.extractId(tampered)).isInstanceOf(JwtException.class);
    }

    @Test
    void rejectsTokensSignedWithAnotherKey() {
        String token = jwtService.generateToken(user);
        JwtService other = new JwtService();
        ReflectionTestUtils.setField(other, "secretKey", "b3RoZXItand0LWtleS1mb3ItdGVzdHMtMDEyMzQ1Njc4OWFiY2RlZg==");
        ReflectionTestUtils.setField(other, "jwtExpiration", 60_000L);

        assertThatThrownBy(() -> other.extractId(token)).isInstanceOf(JwtException.class);
    }
}
