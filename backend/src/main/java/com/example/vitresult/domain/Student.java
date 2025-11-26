package com.example.vitresult.domain;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Table(name = "students", indexes = @Index(name = "idx_reg_no", columnList = "regNo", unique = true))
@Getter @Setter @NoArgsConstructor
public class Student {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable=false)
    private String name;

    @Column(nullable=false, unique=true, length = 32)
    private String regNo;

    @Column(nullable=false, length = 32)
    private String branch;

    private Integer semester;
}
