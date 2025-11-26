package com.example.vitresult.dto;

import jakarta.validation.Valid;
import jakarta.validation.constraints.*;
import java.util.List;

public record SemesterResultRequest(
        @Valid @NotNull StudentInfo student,
        @Size(min=4, max=4, message = "Exactly 4 subjects required") List<@Valid SubjectInput> subjects
) {
    public record StudentInfo(
            @NotBlank String name,
            @NotBlank String regNo,
            @NotBlank String branch,
            @Min(1) @Max(10) Integer semester
    ) {}

    public record SubjectInput(
            @NotBlank String code,
            @NotBlank String name,
            @Min(0) @Max(100) Integer mse,
            @Min(0) @Max(100) Integer ese
    ) {}
}
