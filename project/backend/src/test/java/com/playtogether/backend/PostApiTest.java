package com.playtogether.backend;

import com.fasterxml.jackson.databind.JsonNode;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.ResultActions;

import java.util.List;
import java.util.Map;

import static org.hamcrest.Matchers.contains;
import static org.hamcrest.Matchers.hasItems;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.content;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

class PostApiTest extends PostgresIntegrationTest {

    private static final String GAME = "example game";
    private static final String OTHER_GAME = "other game";

    private String admin;
    private String owner;

    @BeforeEach
    void createUsersAndGames() throws Exception {
        admin = registerAdmin("adminuser1");
        owner = registerUser("ownerusr1");
        createGame(GAME);
        createGame(OTHER_GAME);
    }

    @Test
    void listsNewestPostsFirstWithPageMetadata() throws Exception {
        createPosts(12);

        listPosts("").andExpect(status().isOk())
                .andExpect(jsonPath("$.page.totalElements").value(12))
                .andExpect(jsonPath("$.page.totalPages").value(2))
                .andExpect(jsonPath("$.page.size").value(10))
                .andExpect(jsonPath("$.content.length()").value(10))
                .andExpect(jsonPath("$.content[0].title").value("example title 12"));
    }

    @Test
    void returnsTheRemainingPostsOnTheNextPage() throws Exception {
        createPosts(12);

        listPosts("?page=1").andExpect(status().isOk())
                .andExpect(jsonPath("$.page.number").value(1))
                .andExpect(jsonPath("$.content.length()").value(2));
    }

    @Test
    void filtersByTitleIgnoringCase() throws Exception {
        createPost("example ALPHA title", 18, false, OTHER_GAME);
        createPost("example beta title", 18, false, GAME);

        listPosts("?title=alpha").andExpect(status().isOk())
                .andExpect(jsonPath("$.content.length()").value(1))
                .andExpect(jsonPath("$.content[0].title").value("example ALPHA title"));
    }

    @Test
    void treatsLikeWildcardsInTheTitleAsPlainText() throws Exception {
        createPost("100% example", 18, false, GAME);
        createPost("1000 example", 18, false, GAME);

        listPosts("?title=100%").andExpect(status().isOk())
                .andExpect(jsonPath("$.content.length()").value(1))
                .andExpect(jsonPath("$.content[0].title").value("100% example"));
    }

    @Test
    void filtersByGameAndMicrophone() throws Exception {
        createPost("example title without mic", 18, false, GAME);
        createPost("example title with mic", 18, true, GAME);
        createPost("other game with mic", 18, true, OTHER_GAME);

        listPosts("?game=" + GAME + "&microphone=true").andExpect(status().isOk())
                .andExpect(jsonPath("$.content.length()").value(1))
                .andExpect(jsonPath("$.content[0].title").value("example title with mic"));
    }

    @Test
    void sortsByMinimumAge() throws Exception {
        createPost("example title c", 30, false, GAME);
        createPost("example title a", 15, false, GAME);
        createPost("example title b", 20, false, GAME);

        listPosts("?sort=minimumAge,asc").andExpect(status().isOk())
                .andExpect(jsonPath("$.content[*].title")
                        .value(contains("example title a", "example title b", "example title c")));
    }

    @Test
    void rejectsUnknownSortProperties() throws Exception {
        listPosts("?sort=owner,asc").andExpect(status().isBadRequest())
                .andExpect(content().contentTypeCompatibleWith("application/problem+json"))
                .andExpect(jsonPath("$.code").value("INVALID_REQUEST"));
    }

    @Test
    void capsThePageSize() throws Exception {
        listPosts("?size=500").andExpect(status().isOk())
                .andExpect(jsonPath("$.page.size").value(50));
    }

    @Test
    void requiresAuthentication() throws Exception {
        mockMvc.perform(get("/posts")).andExpect(status().isUnauthorized());
    }

    @Test
    void reportsEveryValidationFailureAsACode() throws Exception {
        Map<String, Object> invalid = Map.of(
                "title", "Valid title",
                "content", "Valid content",
                "microphoneRequired", false,
                "minimumAge", 5,
                "games", List.of()
        );

        mockMvc.perform(post("/posts")
                        .header(HttpHeaders.AUTHORIZATION, bearer(owner))
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(invalid)))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.errors").value(hasItems("AGE_MIN", "GAMES_REQUIRED")));
    }

    @Test
    void onlyTheOwnerCanChangeOrDeleteAPost() throws Exception {
        String postId = createPost("example title", 18, false, GAME);
        String stranger = registerUser("otheruser1");

        mockMvc.perform(delete("/posts/" + postId).header(HttpHeaders.AUTHORIZATION, bearer(stranger)))
                .andExpect(status().isForbidden())
                .andExpect(jsonPath("$.code").value("NOT_POST_OWNER"));

        mockMvc.perform(put("/posts/" + postId)
                        .header(HttpHeaders.AUTHORIZATION, bearer(stranger))
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(postBody("changed title", 18, false, GAME)))
                .andExpect(status().isForbidden());

        mockMvc.perform(delete("/posts/" + postId).header(HttpHeaders.AUTHORIZATION, bearer(owner)))
                .andExpect(status().isNoContent());

        mockMvc.perform(get("/posts/" + postId).header(HttpHeaders.AUTHORIZATION, bearer(owner)))
                .andExpect(status().isNotFound())
                .andExpect(jsonPath("$.code").value("NOT_FOUND"));
    }

    @Test
    void ownersCanUpdateTheirPosts() throws Exception {
        String postId = createPost("example title", 18, false, GAME);

        mockMvc.perform(put("/posts/" + postId)
                        .header(HttpHeaders.AUTHORIZATION, bearer(owner))
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(postBody("updated title", 21, true, OTHER_GAME)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.title").value("updated title"))
                .andExpect(jsonPath("$.minimumAge").value(21))
                .andExpect(jsonPath("$.games[0].title").value(OTHER_GAME));
    }

    private ResultActions listPosts(String query) throws Exception {
        return mockMvc.perform(get("/posts" + query).header(HttpHeaders.AUTHORIZATION, bearer(owner)));
    }

    private void createGame(String title) throws Exception {
        mockMvc.perform(post("/games")
                        .header(HttpHeaders.AUTHORIZATION, bearer(admin))
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of("title", title))))
                .andExpect(status().isCreated());
    }

    private void createPosts(int count) throws Exception {
        for (int i = 1; i <= count; i++) {
            createPost(String.format("example title %02d", i), 18, i % 2 == 0, i % 2 == 0 ? GAME : OTHER_GAME);
        }
    }

    private String createPost(String title, int minimumAge, boolean microphone, String game) throws Exception {
        String response = mockMvc.perform(post("/posts")
                        .header(HttpHeaders.AUTHORIZATION, bearer(owner))
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(postBody(title, minimumAge, microphone, game)))
                .andExpect(status().isCreated())
                .andReturn().getResponse().getContentAsString();
        JsonNode json = objectMapper.readTree(response);
        return json.get("id").asText();
    }

    private String postBody(String title, int minimumAge, boolean microphone, String game) throws Exception {
        return objectMapper.writeValueAsString(Map.of(
                "title", title,
                "content", "example content",
                "microphoneRequired", microphone,
                "minimumAge", minimumAge,
                "games", List.of(Map.of("title", game))
        ));
    }
}
