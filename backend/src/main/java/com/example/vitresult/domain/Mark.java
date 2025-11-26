package com.example.vitresult.domain;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Table(name = "marks")
@Getter @Setter @NoArgsConstructor
public class Mark {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(optional=false, fetch = FetchType.LAZY)
    private Student student;

    @ManyToOne(optional=false, fetch = FetchType.LAZY)
    private Subject subject;

    @Column(nullable=false)
    private Integer mse; // 0-100

    @Column(nullable=false)
    private Integer ese; // 0-100

    @Column(nullable=false)
    private Double total; // weighted 0.3*MSE + 0.7*ESE
}
