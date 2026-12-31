
import React from "react";

function CourseSelector({ selectedCourse, setSelectedCourse }) {

    return (
        <div className="mb-6">

            <h2 className="text-xl font-semibold text-gray-700 mb-4">
                Select Your Course
            </h2>

            <select
                value={selectedCourse}
                onChange={(e) => setSelectedCourse(e.target.value)}
                className="w-full p-3 border-2 border-indigo-300 rounded-lg outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-200 bg-white text-gray-700"
            >

                <option value="">
                    -- Select Course --
                </option>

                <option value="React Fundamentals">
                    React Fundamentals
                </option>

                <option value="JavaScript Programming">
                    JavaScript Programming
                </option>

                <option value="Web Development Basics">
                    Web Development Basics
                </option>

            </select>

        </div>
    );
}

export default CourseSelector;
