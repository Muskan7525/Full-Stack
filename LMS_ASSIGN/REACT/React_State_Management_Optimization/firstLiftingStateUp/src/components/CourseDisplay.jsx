
import React from "react";

function CourseDisplay({ selectedCourse }) {

    return (
        <div className="mt-6 p-5 bg-indigo-50 rounded-xl border border-indigo-200">

            <h2 className="text-xl font-bold text-indigo-700 mb-3">
                Selected Course Details
            </h2>

            {selectedCourse ? (

                <div className="bg-white p-4 rounded-lg shadow-sm">

                    <p className="text-gray-500 text-sm">
                        Your Selected Course
                    </p>

                    <h3 className="text-lg font-semibold text-green-600 mt-2">
                        {selectedCourse}
                    </h3>

                </div>

            ) : (

                <p className="text-gray-500">
                    Please select a course.
                </p>

            )}

        </div>
    );
}

export default CourseDisplay;
