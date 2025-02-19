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
    @NotBlank(message = "Title cannot be empty")
    @Size(max=50, min = 2)
    private String title;

    @NotBlank(message = "Content cannot be empty")
    @Size(max=500, min = 2, message = "Content must have 2-500 characters")
    private String content;

    @NotNull
    private boolean microphoneRequired;

    @Min(value = 14, message = "Minimum age is 14")
    @Max(value = 100, message = "Maximum age is 100")
    @NotNull(message = "Message cannot be blank")
    private Integer minimumAge;

    @NotEmpty(message = "Games list cannot be empty")
    @Size(min = 1, message = "There must be at least one game in the list")
    @Valid
    private List<GameDto> games;

}
