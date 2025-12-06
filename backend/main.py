from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session

from database import Base, engine, get_db
from models import User
from schemas import *
from crud import *
from auth import hash_password, verify_password, create_token, get_current_user
from roles import require_role

Base.metadata.create_all(bind=engine)

app = FastAPI()

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:3001", "http://localhost:3005", "http://localhost:3007", "http://localhost:3009"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def root():
    return {"message": "Welcome to School Management API"}


#  AUTH 

@app.post("/register")
def register(user: UserCreate, db: Session = Depends(get_db)):

    existing = db.query(User).filter(User.email == user.email).first()
    if existing:
        raise HTTPException(400, "Email already exists")

    hashed = hash_password(user.password)
    new_user = User(
        name=user.name,
        email=user.email,
        hashed_password=hashed,
        role=user.role
    )
    db.add(new_user)
    db.commit()
    db.refresh(new_user)
    
    return {"message": "User created", "user_id": new_user.id}


@app.post("/login")
def login(form: UserLogin, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.email == form.email).first()

    if not user:
        raise HTTPException(400, "Invalid email")

    if not verify_password(form.password, user.hashed_password):
        raise HTTPException(400, "Invalid password")

    token = create_token(user)

    return {
        "access_token": token,
        "token_type": "bearer",
        "role": user.role,
        "user_id": user.id
    }


#  ADMIN 

@app.post("/classes")
def api_create_class(
    data: ClassCreate,
    user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    require_role(user, ["admin"])
    return create_class(db, data)


@app.post("/classes/{class_id}/assign-teacher")
def api_assign_teacher(
    class_id: int,
    body: AssignTeacher,
    user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    require_role(user, ["admin"])
    return assign_teacher(db, class_id, body.teacher_id)


#  TEACHER 

@app.post("/grades")
def api_assign_grade(
    data: GradeCreate,
    user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    require_role(user, ["teacher"])
    return assign_grade(db, user.id, data)


@app.post("/attendance")
def api_take_attendance(
    data: AttendanceCreate,
    user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    require_role(user, ["teacher"])
    return take_attendance(db, user.id, data)


#  STUDENT 

@app.get("/students/me/schedule")
def api_get_schedule(
    user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    require_role(user, ["student"])
    return get_schedule(db, user.id)
