package com.example.vitresult.repo;

import com.example.vitresult.domain.Mark;
import com.example.vitresult.domain.Student;
import org.springframework.data.jpa.repository.JpaRepository;

import org.springframework.data.jpa.repository.Modifying;

import java.util.List;

public interface MarkRepository extends JpaRepository<Mark, Long> {
    List<Mark> findByStudent(Student student);

    @Modifying
    void deleteByStudent(Student student);
}
