const KEY = "school_db_v1";

function read() {
  const data = localStorage.getItem(KEY);
  return data
    ? JSON.parse(data)
    : {
        classes: [],
        students: [],
        attendance: [],
        users: [],
        lastId: { classes: 0, students: 0, attendance: 0 },
      };
}

function write(data) {
  localStorage.setItem(KEY, JSON.stringify(data));
}

function now() {
  return new Date().toISOString();
}

const db = {
  createClass: (name) => {
    const data = read();
    const id = ++data.lastId.classes;
    const cls = { id, name, teacherId: null, createdAt: now() };
    data.classes.push(cls);
    write(data);
    return cls;
  },
  updateClass: (id, updates) => {
    const data = read();
    const c = data.classes.find((x) => x.id === id);
    if (!c) throw new Error("Class not found");
    Object.assign(c, updates);
    write(data);
    return c;
  },
  deleteClass: (id) => {
    const data = read();
    data.classes = data.classes.filter((x) => x.id !== id);
    write(data);
    return true;
  },

  // students CRUD
  listStudents: () => read().students.slice(),
  createStudent: (username, fullName, password = "student") => {
    const data = read();
    const id = ++data.lastId.students;
    const student = { id, username, fullName, password, createdAt: now() };
    data.students.push(student);
    write(data);
    return student;
  },
  updateStudent: (id, updates) => {
    const data = read();
    const s = data.students.find((x) => x.id === id);
    if (!s) throw new Error("Student not found");
    Object.assign(s, updates);
    write(data);
    return s;
  },
  deleteStudent: (id) => {
    const data = read();
    data.students = data.students.filter((x) => x.id !== id);
    write(data);
    return true;
  },

  // attendance
  listAttendance: () => read().attendance.slice(),
  createAttendance: ({ classId, presentIds }) => {
    const data = read();
    const id = ++data.lastId.attendance;
    const entry = { id, classId, presentIds: presentIds.slice(), date: now() };
    data.attendance.push(entry);
    write(data);
    return entry;
  },

  // auth
  login: (username, password) => {
    const user = db.findUserByUsername(username);
    if (!user || user.password !== password) {
      throw new Error("Invalid credentials");
    }
    return user;
  },

  // utility
  findUserByUsername: (username) =>
    read().users.find((u) => u.username === username),
  getUserById: (id) => read().users.find((u) => u.id === id),
  ensureDefaultUserRecords: () => {
    const data = read();
    if (!data.users.find((u) => u.username === "admin")) {
      data.users.push({
        id: 1,
        username: "admin",
        password: "admin",
        role: "admin",
      });
    }
    if (!data.users.find((u) => u.username === "teacher1")) {
      data.users.push({
        id: 2,
        username: "teacher1",
        password: "teacher",
        role: "teacher",
      });
    }
    if (!data.users.find((u) => u.username === "student1")) {
      data.users.push({
        id: 3,
        username: "student1",
        password: "student",
        role: "student",
      });
    }
    write(data);
  },
  ensureDefaultStudentRecords: () => {
    // ensure students array has a record for demo student1
    const data = read();
    if (!data.students.find((s) => s.username === "student1")) {
      const sid = ++data.lastId.students;
      data.students.push({
        id: sid,
        username: "student1",
        fullName: "Student One",
        password: "student",
        createdAt: now(),
      });
      write(data);
    }
  },
};

// initialize some demo records
db.ensureDefaultUserRecords();
db.ensureDefaultStudentRecords();

export { db };
