package com.playtogether.backend.feature.post.mapper;

import com.playtogether.backend.feature.game.mapper.GameMapper;
import com.playtogether.backend.feature.post.dto.PostResponseDto;
import com.playtogether.backend.feature.post.model.Post;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;


@Service
@RequiredArgsConstructor
public class PostMapper {

    private final GameMapper gameMapper;

    public PostResponseDto toPostResponseDto(Post post) {
        return PostResponseDto.builder()
                .id(post.getId())
                .title(post.getTitle())
                .content(post.getContent())
                .ownerUsername(post.getOwner().getUsername())
                .microphoneRequired(post.isMicrophoneRequired())
                .minimumAge(post.getMinimumAge())
                .createdAt(post.getCreatedAt())
                .games(post.getGames().stream().map(gameMapper::toResposneDto).toList())
                .build();
    }
}
