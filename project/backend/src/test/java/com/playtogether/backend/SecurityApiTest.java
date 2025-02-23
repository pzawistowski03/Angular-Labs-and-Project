package com.playtogether.backend;

import org.junit.jupiter.api.Test;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;

import java.util.Map;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

class SecurityApiTest extends PostgresIntegrationTest {

    @Test
    void registersAndAuthenticatesUsers() throws Exception {
        registerUser("someuser1");

        mockMvc.perform(post("/auth/authenticate")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(json(Map.of("email", "someuser1@example.com", "password", "Abcdef1!"))))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.token").isNotEmpty())
                .andExpect(jsonPath("$.user.username").value("someuser1"));
    }

    @Test
    void rejectsPasswordsThatBreakThePolicy() throws Exception {
        mockMvc.perform(post("/auth/register")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(json(Map.of(
                                "username", "someuser1",
                                "firstName", "Test",
                                "lastName", "User",
                                "email", "someuser1@example.com",
                                "password", "abcdefgh"
                        ))))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.code").value("PASSWORD_PATTERN"));
    }

    @Test
    void rejectsDuplicateRegistrations() throws Exception {
        registerUser("someuser1");

        mockMvc.perform(post("/auth/register")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(json(Map.of(
                                "username", "someuser1",
                                "firstName", "Test",
                                "lastName", "User",
                                "email", "someuser1@example.com",
                                "password", "Abcdef1!"
                        ))))
                .andExpect(status().isConflict())
                .andExpect(jsonPath("$.code").value("DATA_EXISTS"));
    }

    @Test
    void rejectsWrongPasswords() throws Exception {
        registerUser("someuser1");

        mockMvc.perform(post("/auth/authenticate")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(json(Map.of("email", "someuser1@example.com", "password", "Wrongpass1!"))))
                .andExpect(status().isUnauthorized())
                .andExpect(jsonPath("$.code").value("BAD_CREDENTIALS"));
    }

    @Test
    void publicProfilesHideTheEmailAddress() throws Exception {
        String token = registerUser("someuser1");
        String other = registerUser("otheruser1");

        mockMvc.perform(get("/users/someuser1").header(HttpHeaders.AUTHORIZATION, bearer(other)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.username").value("someuser1"))
                .andExpect(jsonPath("$.firstName").value("Test"))
                .andExpect(jsonPath("$.email").doesNotExist());

        mockMvc.perform(get("/auth/user").header(HttpHeaders.AUTHORIZATION, bearer(token)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.email").value("someuser1@example.com"));
    }

    @Test
    void ignoresTokensPassedInTheQueryString() throws Exception {
        String token = registerUser("someuser1");

        mockMvc.perform(get("/posts").queryParam("token", bearer(token)))
                .andExpect(status().isUnauthorized());
    }

    @Test
    void onlyAdminsCanCreateGames() throws Exception {
        String user = registerUser("someuser1");
        String admin = registerAdmin("adminuser1");
        String game = json(Map.of("title", "example game"));

        mockMvc.perform(post("/games")
                        .header(HttpHeaders.AUTHORIZATION, bearer(user))
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(game))
                .andExpect(status().isForbidden())
                .andExpect(jsonPath("$.code").value("FORBIDDEN"));

        mockMvc.perform(post("/games")
                        .header(HttpHeaders.AUTHORIZATION, bearer(admin))
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(game))
                .andExpect(status().isCreated());
    }

    @Test
    void rejectsTokensOfDeletedUsers() throws Exception {
        String token = registerUser("someuser1");

        mockMvc.perform(delete("/auth").header(HttpHeaders.AUTHORIZATION, bearer(token)))
                .andExpect(status().isNoContent());

        mockMvc.perform(get("/posts").header(HttpHeaders.AUTHORIZATION, bearer(token)))
                .andExpect(status().isUnauthorized());
    }

    @Test
    void rejectsGarbageTokens() throws Exception {
        mockMvc.perform(get("/posts").header(HttpHeaders.AUTHORIZATION, "Bearer not-a-jwt"))
                .andExpect(status().isUnauthorized());
    }

    @Test
    void servesApiDocumentationWithoutAToken() throws Exception {
        mockMvc.perform(get("/v3/api-docs")).andExpect(status().isOk());
    }

    private String json(Map<String, String> body) throws Exception {
        return objectMapper.writeValueAsString(body);
    }
}
