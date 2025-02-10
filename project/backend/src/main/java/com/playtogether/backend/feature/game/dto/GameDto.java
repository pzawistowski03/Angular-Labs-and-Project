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
    @NotBlank(message = "Game title cannot be empty")
    private String title;
}
