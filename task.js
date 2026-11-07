class Student {
    constructor(id, name, grades, attendance) {
        this.id = id;
        this.name = name;
        this.grades = grades;
        this.attendance = attendance;
    }

    calculateAverage() {
        const totalGrades = this.grades.reduce(
            (total, grade) => total + grade,
            0
        );

        return totalGrades / this.grades.length;
    }

    getGrade(average) {
        if (average >= 90) {
            return "A";
        } else if (average >= 80) {
            return "B";
        } else if (average >= 70) {
            return "C";
        } else if (average >= 60) {
            return "D";
        } else if (average >= 50) {
            return "E";
        } else {
            return "F";
        }
    }

    getResult(average) {
        if (average >= 50 && this.attendance >= 75) {
            return "ناجح";
        }

        return "يحتاج مراجعة";
    }
}

// Students data
const studentsList = [
    new Student(101, "Ahmed", [90, 85, 95], 90),
    new Student(102, "Mohamed", [45, 40, 50], 80),
    new Student(103, "Ali", [60, 55, 65], 70),
    new Student(104, "Omar", [48, 45, 40], 85)
];

// Display students reports
console.log("===== Students Reports =====");

studentsList.forEach((student) => {
    const average = student.calculateAverage();

    console.log({
        name: student.name,
        average: average.toFixed(2),
        grade: student.getGrade(average),
        result: student.getResult(average)
    });
});

// Get students who need mercy marks
const strugglingStudents = studentsList.filter((student) => {
    const average = student.calculateAverage();

    return average >= 40 && average <= 49;
});

// Apply mercy marks
const mercyStudents = strugglingStudents.map((student) => {
    const average = student.calculateAverage();

    return {
        id: student.id,
        name: student.name,
        oldAverage: average,
        newAverage: average + 5
    };
});

// Calculate total of new averages
const totalMercyAverages = mercyStudents.reduce(
    (total, student) => total + student.newAverage,
    0
);

// Calculate overall mercy average
const mercyAverage = mercyStudents.length > 0
    ? totalMercyAverages / mercyStudents.length
    : 0;

// Display mercy committee report
console.log("===== Mercy Committee Report =====");

console.log("Students receiving mercy marks:");
console.table(mercyStudents);

console.log("Overall Mercy Average:", mercyAverage.toFixed(2));