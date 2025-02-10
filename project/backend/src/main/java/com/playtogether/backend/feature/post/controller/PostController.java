package com.playtogether.backend.feature.post.controller;

import com.playtogether.backend.feature.post.dto.CreatePostRequestDto;
import com.playtogether.backend.feature.post.dto.PostResponseDto;
import com.playtogether.backend.feature.post.service.PostService;
import com.playtogether.backend.feature.user.model.User;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.support.ServletUriComponentsBuilder;

import java.net.URI;
import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/posts")
@RequiredArgsConstructor
public class PostController {

    private final PostService postService;

    @GetMapping()
    public ResponseEntity<List<PostResponseDto>> getAllPosts() {
        return ResponseEntity.ok(postService.getAllPosts());
    }

    @GetMapping("{id}")
    public ResponseEntity<PostResponseDto> getPostById(@PathVariable UUID id) {
        return ResponseEntity.ok(postService.getPostById(id));
    }

    @PostMapping()
    public ResponseEntity<PostResponseDto> addPost(
            @AuthenticationPrincipal User user,
            @RequestBody @Valid CreatePostRequestDto requestDto) {
        PostResponseDto post = postService.createPost(user, requestDto);
        URI location = ServletUriComponentsBuilder
                .fromCurrentRequest()
                .path("/{id}")
                .buildAndExpand(post.getId())
                .toUri();

        return ResponseEntity.created(location).body(post);
    }

    @PutMapping("/{id}")
    public ResponseEntity<PostResponseDto> updatePost(
            @AuthenticationPrincipal User user,
            @PathVariable UUID id,
            @RequestBody @Valid CreatePostRequestDto requestDto
    ) {
        PostResponseDto post = postService.updatePost(user, id, requestDto);
        return ResponseEntity.ok(post);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletePost(
            @AuthenticationPrincipal User user,
            @PathVariable UUID id
    ) {
        postService.deletePost(user, id);
        return ResponseEntity.noContent().build();
    }
}
