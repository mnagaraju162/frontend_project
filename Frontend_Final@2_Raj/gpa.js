document.addEventListener('DOMContentLoaded', function () {
    document.getElementById('credit1').focus();
    document.getElementById('calculateBtn').addEventListener('click', calculateGPA);
    document.getElementById('resetBtn').addEventListener('click', resetForm);
});

function calculateGPA() {
    let totalQualityPoints = 0;
    let totalCredits = 0;
    let coursesEntered = 0;

    const gradePoints = {
        'A': 4.0, 'A+': 4.0, 'A-': 3.7,
        'B': 3.0, 'B+': 3.3, 'B-': 2.7,
        'C': 2.0, 'C+': 2.3, 'C-': 1.7,
        'D': 1.0, 'D+': 1.3, 'D-': 0.7,
        'F': 0.0
    };
    for (let i = 1; i <= 5; i++) {
        const creditInput = document.getElementById('credit' + i);
        const gradeInput = document.getElementById('grade' + i);

        const credits = parseFloat(creditInput.value);
        const grade = gradeInput.value.toUpperCase().trim();

        if (credits > 0 && grade in gradePoints) {
            totalQualityPoints += credits * gradePoints[grade];
            totalCredits += credits;
            coursesEntered++;
        } else if ((credits > 0 && !grade) || (!credits && grade)) {
            alert('Please enter both credit hours and grade for Course ' + i + ' or leave both empty.');
            return;
        }
    }
    if (coursesEntered < 2) {
        alert('Please enter at least 2 courses with both credits and valid grades (A, B, C, D, F).');
        return;
    }
    const gpa = totalQualityPoints / totalCredits;
    document.getElementById('gpaResult').textContent = gpa.toFixed(2);
}

function resetForm() {
    for (let i = 1; i <= 5; i++) {
        document.getElementById('credit' + i).value = '';
        document.getElementById('grade' + i).value = '';
    }
    document.getElementById('gpaResult').textContent = '';
    document.getElementById('credit1').focus();
}