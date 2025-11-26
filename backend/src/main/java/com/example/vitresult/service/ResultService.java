package com.example.vitresult.service;

import com.example.vitresult.domain.Mark;
import com.example.vitresult.domain.Student;
import com.example.vitresult.domain.Subject;
import com.example.vitresult.dto.SemesterResultRequest;
import com.example.vitresult.dto.SemesterResultResponse;
import com.example.vitresult.repo.MarkRepository;
import com.example.vitresult.repo.StudentRepository;
import com.example.vitresult.repo.SubjectRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.DoubleSummaryStatistics;
import java.util.List;

@Service
public class ResultService {
    private final StudentRepository studentRepo;
    private final SubjectRepository subjectRepo;
    private final MarkRepository markRepo;

    public ResultService(StudentRepository studentRepo, SubjectRepository subjectRepo, MarkRepository markRepo) {
        this.studentRepo = studentRepo;
        this.subjectRepo = subjectRepo;
        this.markRepo = markRepo;
    }

    private double computeTotal(int mse, int ese) {
        // total = 0.3 * MSE + 0.7 * ESE
        return Math.round(((0.3 * mse) + (0.7 * ese)) * 10.0) / 10.0;
    }

    @Transactional
    public SemesterResultResponse saveSemesterResult(SemesterResultRequest req) {
        // Upsert student
        Student student = studentRepo.findByRegNo(req.student().regNo())
                .orElseGet(Student::new);
        student.setName(req.student().name());
        student.setRegNo(req.student().regNo());
        student.setBranch(req.student().branch());
        student.setSemester(req.student().semester());
        student = studentRepo.saveAndFlush(student);

        // Replace existing marks for this student to keep 4 subjects clean
        markRepo.deleteByStudent(student);

        List<SemesterResultResponse.SubjectComputed> computed = new ArrayList<>();
        for (var s : req.subjects()) {
            Subject subject = subjectRepo.findByCode(s.code()).orElseGet(Subject::new);
            subject.setCode(s.code());
            subject.setName(s.name());
            subject = subjectRepo.save(subject);

            Mark mark = new Mark();
            mark.setStudent(student);
            mark.setSubject(subject);
            mark.setMse(s.mse());
            mark.setEse(s.ese());
            mark.setTotal(computeTotal(s.mse(), s.ese()));
            markRepo.save(mark);

            computed.add(new SemesterResultResponse.SubjectComputed(
                    subject.getCode(), subject.getName(), s.mse(), s.ese(), mark.getTotal()
            ));
        }

        DoubleSummaryStatistics stats = computed.stream().mapToDouble(SemesterResultResponse.SubjectComputed::total).summaryStatistics();
        double average = stats.getAverage();

        return new SemesterResultResponse(
                new SemesterResultResponse.StudentInfo(student.getName(), student.getRegNo(), student.getBranch(), student.getSemester()),
                computed,
                new SemesterResultResponse.Overall(average)
        );
    }

    @Transactional(readOnly = true)
    public SemesterResultResponse getByRegNo(String regNo) {
        Student student = studentRepo.findByRegNo(regNo)
                .orElseThrow(() -> new IllegalArgumentException("Student not found"));

        var marks = markRepo.findByStudent(student);
        if (marks.isEmpty()) {
            throw new IllegalArgumentException("No results found for this student");
        }

        List<SemesterResultResponse.SubjectComputed> computed = marks.stream().map(m ->
                new SemesterResultResponse.SubjectComputed(
                        m.getSubject().getCode(), m.getSubject().getName(), m.getMse(), m.getEse(), m.getTotal()
                )
        ).toList();

        DoubleSummaryStatistics stats = computed.stream().mapToDouble(SemesterResultResponse.SubjectComputed::total).summaryStatistics();
        double average = stats.getAverage();

        return new SemesterResultResponse(
                new SemesterResultResponse.StudentInfo(student.getName(), student.getRegNo(), student.getBranch(), student.getSemester()),
                computed,
                new SemesterResultResponse.Overall(average)
        );
    }
}
