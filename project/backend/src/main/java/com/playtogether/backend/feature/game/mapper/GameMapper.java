package com.playtogether.backend.feature.game.mapper;

import com.playtogether.backend.feature.game.dto.GameDto;
import com.playtogether.backend.feature.game.dto.GameResposneDto;
import com.playtogether.backend.feature.game.model.Game;
import org.springframework.stereotype.Service;

@Service
public class GameMapper {
    public GameDto toDto(Game game) {
        return GameDto.builder()
                .title(game.getTitle())
                .build();
    }

    public GameResposneDto toResposneDto(Game game) {
        return GameResposneDto.builder()
                .title(game.getTitle())
                .id(game.getId())
                .build();
    }
}
