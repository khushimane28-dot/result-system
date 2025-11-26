package com.example.vitresult.dto;

import java.util.List;

public record SemesterResultResponse(
        StudentInfo student,
        List<SubjectComputed> subjects,
        Overall overall
) {
    public record StudentInfo(String name, String regNo, String branch, Integer semester) {}
    public record SubjectComputed(String code, String name, int mse, int ese, double total) {}
    public record Overall(double average) {}
}
