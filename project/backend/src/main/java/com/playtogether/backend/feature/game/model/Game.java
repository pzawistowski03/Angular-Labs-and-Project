package com.playtogether.backend.feature.game.model;

import com.playtogether.backend.feature.post.model.Post;
import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import lombok.*;

import java.util.List;
import java.util.UUID;

@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "games")
public class Game {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    @Column(name = "game_id", updatable = false, nullable = false)
    private UUID id;

    @NotBlank(message = "Game title cannot be empty")
    @Column(nullable = false)
    private String title;

}