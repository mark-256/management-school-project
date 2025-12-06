from pydantic import BaseModel, EmailStr
from datetime import date

class UserCreate(BaseModel):
    name: str
    email: EmailStr
    password: str
    role: str


class UserLogin(BaseModel):
    email: str
    password: str


class ClassCreate(BaseModel):
    name: str
    grade_level: int
    room_number: str


class AssignTeacher(BaseModel):
    teacher_id: int


class GradeCreate(BaseModel):
    student_id: int
    class_id: int
    grade_value: str


class AttendanceCreate(BaseModel):
    class_id: int
    records: list  # [{"student_id":1, "status":"Present"}]
