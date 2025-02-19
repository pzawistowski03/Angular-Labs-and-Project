package com.playtogether.backend.feature.game.controller;

import com.playtogether.backend.feature.game.dto.GameDto;
import com.playtogether.backend.feature.game.dto.GameResposneDto;
import com.playtogether.backend.feature.game.service.GameService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.support.ServletUriComponentsBuilder;

import java.net.URI;
import java.util.List;

@RestController
@RequestMapping("/games")
@RequiredArgsConstructor
public class GameController {

    private final GameService gameService;

    @GetMapping()
    public ResponseEntity<List<GameResposneDto>> getAllGames() {
        return ResponseEntity.ok(gameService.getAllGames());
    }

    @PostMapping()
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<GameResposneDto> createGame(@RequestBody @Valid GameDto gameDto) {
        GameResposneDto game = gameService.addGame(gameDto);
        URI location = ServletUriComponentsBuilder
                .fromCurrentRequest()
                .path("/{id}")
                .buildAndExpand(game.getId())
                .toUri();

        return ResponseEntity.created(location).body(game);
    }


}
