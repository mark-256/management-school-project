from sqlalchemy.orm import Session
from models import *
from schemas import *
from datetime import date


# ADMIN: Create Class
def create_class(db: Session, data: ClassCreate):
    new_class = Class(**data.dict())
    db.add(new_class)
    db.commit()
    db.refresh(new_class)
    return new_class


# ADMIN: Assign Teacher to Class
def assign_teacher(db: Session, class_id: int, teacher_id: int):
    assignment = ClassAssignment(class_id=class_id, teacher_id=teacher_id)
    db.add(assignment)
    db.commit()
    return {"message": "Teacher assigned"}


# TEACHER: Assign Grade
def assign_grade(db: Session, teacher_id: int, data: GradeCreate):
    grade = Grade(
        student_id=data.student_id,
        class_id=data.class_id,
        teacher_id=teacher_id,
        grade_value=data.grade_value,
        date_assigned=date.today(),
    )
    db.add(grade)
    db.commit()
    return {"message": "Grade assigned"}


# TEACHER: Take Attendance
def take_attendance(db: Session, teacher_id: int, data: AttendanceCreate):
    for record in data.records:
        entry = Attendance(
            student_id=record["student_id"],
            class_id=data.class_id,
            teacher_id=teacher_id,
            date=date.today(),
            status=record["status"],
        )
        db.add(entry)
    db.commit()
    return {"message": "Attendance saved"}


# STUDENT: Schedule
def get_schedule(db: Session, student_id: int):
    query = (
        db.query(Class.name, Class.room_number, User.name.label("teacher"))
        .join(Enrollment, Enrollment.class_id == Class.id)
        .join(ClassAssignment, ClassAssignment.class_id == Class.id)
        .join(User, User.id == ClassAssignment.teacher_id)
        .filter(Enrollment.student_id == student_id)
    )
    return query.all()
