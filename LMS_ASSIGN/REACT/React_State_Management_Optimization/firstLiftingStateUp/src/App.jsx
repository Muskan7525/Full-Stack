
import React, { useState } from "react";
import CourseSelector from "./components/CourseSelector";
import CourseDisplay from "./components/CourseDisplay";

function App() {

    const [selectedCourse, setSelectedCourse] = useState("");

    return (
        <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-purple-50 to-blue-100 flex items-center justify-center p-5">

            <div className="w-full max-w-xl bg-white rounded-2xl shadow-xl p-8 text-center">

                <h1 className="text-3xl font-bold text-indigo-700 mb-8">
                    Course Management System
                </h1>

                <CourseSelector
                    selectedCourse={selectedCourse}
                    setSelectedCourse={setSelectedCourse}
                />

                <CourseDisplay
                    selectedCourse={selectedCourse}
                />

            </div>

        </div>
    );
}

export default App;
