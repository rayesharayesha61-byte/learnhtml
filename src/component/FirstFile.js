import React from 'react';
const students = [
    {
        id: 1, name: "rayesha", degree: "B.sc"
    },
    {
        id: 2, name: "priya", degree: "BBA"
    }
];
function FirstFile() {
    return (
        <div>
            <h2>student details</h2>
            <table border="1" cellPadding="8">
                <thead>
                    <tr>
                        <th>id</th>
                        <th>name</th>
                        <th>degree</th>
                    </tr>
                </thead>
                <tbody>
 {students.map((student) => (
                <tr key={student.id}>
                    <td>Name:{student.name}</td>
                    <td>Degree:{student.degree}</td>
                    </tr>
             ))}
                </tbody>
            </table>
           
           
        </div>
    );
}
export default FirstFile;