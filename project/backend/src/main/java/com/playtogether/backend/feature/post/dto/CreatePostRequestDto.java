package com.playtogether.backend.feature.post.dto;

import com.playtogether.backend.feature.game.dto.GameDto;
import jakarta.validation.Valid;
import jakarta.validation.constraints.*;
import lombok.*;

import java.util.List;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class CreatePostRequestDto {
    @NotBlank(message = "TITLE_REQUIRED")
    @Size(max=50, min = 2, message = "TITLE_LENGTH")
    private String title;

    @NotBlank(message = "CONTENT_REQUIRED")
    @Size(max=500, min = 2, message = "CONTENT_LENGTH")
    private String content;

    @NotNull
    private boolean microphoneRequired;

    @Min(value = 14, message = "AGE_MIN")
    @Max(value = 100, message = "AGE_MAX")
    @NotNull(message = "AGE_REQUIRED")
    private Integer minimumAge;

    @NotEmpty(message = "GAMES_REQUIRED")
    @Valid
    private List<GameDto> games;

}
