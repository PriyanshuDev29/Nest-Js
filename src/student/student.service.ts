import { Injectable, NotFoundException } from '@nestjs/common';

@Injectable()
export class StudentService {

    private students = [
        { id: 1, name: "Mohan", age: 23 },      //findIndex = 0
        { id: 2, name: "Rohan", age: 24 }       //findIndex = 1
    ]

    //GET


    getAllStudents() {
        return this.students;
    }

    getStudentsById(id: number) {
        const student = this.students.find((s) => s.id === id);
        if (!student) throw new NotFoundException("Student Not Found");
        return student;
    }

    //POST

    createStudent(data: { name: string; age: number }) {
        const newStudent = {
            id: Date.now(),
            ...data             //For opening the data variable as it itself is an object
        }
        this.students.push(newStudent);
        return newStudent;
    }


    //PUT

    updateStudent(id: number, data: { name: string, age: number }) {

        const studentIndex = this.students.findIndex((s) => s.id === id);
        if (studentIndex == -1) throw new NotFoundException("Student Not Found")
        this.students[studentIndex] = { id, ...data };
        return this.students[studentIndex]
    }

    //PATCH

    patchStudent(id: number, data: Partial<{ name: string, age: number }>) {
        const student = this.getStudentsById(id);   // Uses the above defined function to find the target student
        Object.assign(student, data)                // Will change only that data of student which is provided to be changed.
        return student
    }

    //DELETE

    deleteStudent(id: number) {
        const studentIndex = this.students.findIndex((s) => s.id === id);
        if (studentIndex == -1) throw new NotFoundException("Student Not Found")
        const deleted = this.students.splice(studentIndex, 1);      //Will delete from the given index till next 1 index.

        //deleted will be an array
        return { message: "Data has been deleted", student: deleted[0] }
    }

}
