export type StudentInfo = {
  name: string
  regNo: string
  branch: string
  semester?: number
}

export type SubjectInput = {
  code: string
  name: string
  mse: number
  ese: number
}

export type SubjectComputed = SubjectInput & {
  total: number
}

export type SemesterResultRequest = {
  student: StudentInfo
  subjects: SubjectInput[] // expect exactly 4
}

export type SemesterResultResponse = {
  student: StudentInfo
  subjects: SubjectComputed[]
  overall: {
    average: number // 0-100
  }
}
