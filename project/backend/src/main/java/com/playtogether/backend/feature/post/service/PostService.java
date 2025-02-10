package com.playtogether.backend.feature.post.service;

import com.playtogether.backend.core.exception.NotPostOwnerException;
import com.playtogether.backend.feature.game.service.GameService;
import com.playtogether.backend.feature.post.dto.CreatePostRequestDto;
import com.playtogether.backend.feature.post.dto.PostResponseDto;
import com.playtogether.backend.feature.post.mapper.PostMapper;
import com.playtogether.backend.feature.post.model.Post;
import com.playtogether.backend.feature.post.repository.PostRepository;
import com.playtogether.backend.feature.user.model.User;
import jakarta.persistence.EntityManager;
import jakarta.persistence.EntityNotFoundException;
import jakarta.persistence.PersistenceContext;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.*;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class PostService {

    private final PostRepository postRepository;
    private final GameService gameService;
    private final PostMapper postMapper;

    @PersistenceContext
    private EntityManager entityManager;

    public List<PostResponseDto> getAllPosts() {
        return postRepository.findAll().stream().map(postMapper::toPostResponseDto).toList();
    }

    public PostResponseDto getPostById(UUID id) {
        Post post = postRepository.findById(id).orElseThrow(() -> new EntityNotFoundException("Post not found with id: " + id));

        return postMapper.toPostResponseDto(post);
    }

    @Transactional
    public PostResponseDto createPost(User owner, CreatePostRequestDto postRequestDto) {
        User managedOwner = entityManager.merge(owner);
        Post newPost = Post.builder()
                .title(postRequestDto.getTitle())
                .content(postRequestDto.getContent())
                .microphoneRequired(postRequestDto.isMicrophoneRequired())
                .minimumAge(postRequestDto.getMinimumAge())
                .owner(managedOwner)
                .games(postRequestDto.getGames().stream()
                        .map(game -> gameService.getGameByTitle(game.getTitle()))
                        .collect(Collectors.toSet()))
                .build();
        Post savedPost = postRepository.saveAndFlush(newPost);
        return postMapper.toPostResponseDto(savedPost);
    }

    @Transactional
    public PostResponseDto updatePost(User owner, UUID id, CreatePostRequestDto postRequestDto) {
        User managedOwner = entityManager.merge(owner);
        Post post = postRepository.findById(id).orElseThrow(() -> new EntityNotFoundException("Post not found with id: " + id));
        if (!(managedOwner.getUsername().equals(post.getOwner().getUsername()))) {
            throw new NotPostOwnerException("User is not owner of this post");
        }

        post.setTitle(postRequestDto.getTitle());
        post.setContent(postRequestDto.getContent());
        post.setMicrophoneRequired(postRequestDto.isMicrophoneRequired());
        post.setMinimumAge(postRequestDto.getMinimumAge());
        post.setGames(new HashSet<>(postRequestDto.getGames().stream()
                .map(game -> gameService.getGameByTitle(game.getTitle()))
                .collect(Collectors.toSet())));
        Post saved = postRepository.saveAndFlush(post);

        return postMapper.toPostResponseDto(saved);
    }

    @Transactional
    public void deletePost(User owner, UUID id) {
        User managedOwner = entityManager.merge(owner);
        Post post = postRepository.findById(id).orElseThrow(() -> new EntityNotFoundException("Post not found with id: " + id));
        if (!(managedOwner.getUsername().equals(post.getOwner().getUsername()))) {
            throw new NotPostOwnerException("User is not owner of this post");
        }
        postRepository.delete(post);
    }
}
