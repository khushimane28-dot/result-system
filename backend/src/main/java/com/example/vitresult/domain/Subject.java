package com.example.vitresult.domain;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Table(name = "subjects", indexes = @Index(name = "idx_subject_code", columnList = "code", unique = true))
@Getter @Setter @NoArgsConstructor
public class Subject {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable=false, unique=true, length = 32)
    private String code;

    @Column(nullable=false)
    private String name;
}
