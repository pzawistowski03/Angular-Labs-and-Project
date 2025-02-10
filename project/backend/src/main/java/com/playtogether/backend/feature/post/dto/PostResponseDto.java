package com.playtogether.backend.feature.post.dto;

import com.playtogether.backend.feature.game.dto.GameDto;
import com.playtogether.backend.feature.game.dto.GameResposneDto;
import lombok.*;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class PostResponseDto {
    private UUID id;
    private String title;
    private String content;
    private String ownerUsername;
    private boolean microphoneRequired;
    private Integer minimumAge;
    private LocalDateTime createdAt;
    private List<GameResposneDto> games;
}
