package com.playtogether.backend.feature.game.service;

import com.playtogether.backend.feature.game.dto.GameDto;
import com.playtogether.backend.feature.game.dto.GameResposneDto;
import com.playtogether.backend.feature.game.mapper.GameMapper;
import com.playtogether.backend.feature.game.model.Game;
import com.playtogether.backend.feature.game.repository.GameRepository;
import jakarta.persistence.EntityNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class GameService {
    private final GameRepository gameRepository;
    private final GameMapper gameMapper;
    public List<GameResposneDto> getAllGames() {
        List<Game> games = gameRepository.findAll();
        return games.stream().map(gameMapper::toResposneDto).toList();
    }

    public Game getGameByTitle(String title) {
        return gameRepository.findByTitle(title).orElseThrow(() -> new EntityNotFoundException("Game not found with title: " + title));
    }

    @Transactional
    public GameResposneDto addGame(GameDto gameDto) {
        Game newGame = Game.builder()
                .title(gameDto.getTitle())
                .build();
        Game savedGame = gameRepository.save(newGame);

        return gameMapper.toResposneDto(savedGame);
    }


}
