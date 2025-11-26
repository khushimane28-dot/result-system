package com.example.vitresult.controller;

import com.example.vitresult.dto.SemesterResultRequest;
import com.example.vitresult.dto.SemesterResultResponse;
import com.example.vitresult.service.ResultService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/semester-results")
public class ResultController {

    private final ResultService resultService;

    public ResultController(ResultService resultService) {
        this.resultService = resultService;
    }

    @PostMapping
    public ResponseEntity<SemesterResultResponse> create(@Valid @RequestBody SemesterResultRequest request) {
        return ResponseEntity.ok(resultService.saveSemesterResult(request));
    }

    @GetMapping("{regNo}")
    public ResponseEntity<SemesterResultResponse> getByRegNo(@PathVariable("regNo") String regNo) {
        return ResponseEntity.ok(resultService.getByRegNo(regNo));
    }
}
