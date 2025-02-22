package com.playtogether.backend.feature.game.dto;


import jakarta.validation.constraints.NotBlank;
import lombok.*;
import lombok.experimental.SuperBuilder;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@SuperBuilder
public class GameDto {
    @NotBlank(message = "GAME_TITLE_REQUIRED")
    private String title;
}
