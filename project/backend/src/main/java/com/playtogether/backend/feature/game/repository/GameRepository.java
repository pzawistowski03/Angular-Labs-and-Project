package com.playtogether.backend.feature.game.repository;

import com.playtogether.backend.feature.game.model.Game;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;
import java.util.UUID;

public interface GameRepository extends JpaRepository<Game, UUID> {
    Optional<Game> findByTitle(String title);
}
