import React from "react";
import { useAssessmentResult } from "../../contexts/AssessmentResultContext";

const CombinedMentalHealthReport = () => {
  const { mentalGameResult, emotionalAssessmentResult } = useAssessmentResult();

  const noData = !mentalGameResult && !emotionalAssessmentResult;

  return (
    <div className="min-h-400px bg-gradient-to-br from-indigo-50 via-indigo-800 to-purple-50 py-10 px-4">
      <div className="max-w-4xl mx-auto space-y-8 bg-red-400">

        {/* ================= NO DATA ================= */}
        {noData && (
          <div className="bg-gray-400 shadow-xl rounded-2xl p-8 text-center border">
            <h1 className="text-3xl font-bold text-indigo-600 mb-4">
              🧠 Mental Health Report
            </h1>
            <p className="text-gray-600 mb-6">
              You haven’t completed any assessment yet.
            </p>

            <div className="flex flex-col md:flex-row justify-center gap-4">
              <div className="bg-indigo-100 rounded-xl p-5 w-full md:w-1/2">
                <h3 className="font-semibold text-indigo-700 mb-2">
                  Emotional Assessment
                </h3>
                <p className="text-sm text-gray-600">
                  Understand your emotions and mental patterns.
                </p>
              </div>

              <div className="bg-purple-100 rounded-xl p-5 w-full md:w-1/2">
                <h3 className="font-semibold text-purple-700 mb-2">
                  Mental Games
                </h3>
                <p className="text-sm text-gray-600">
                  Improve focus, memory, and reduce stress.
                </p>
              </div>
            </div>

            <p className="mt-6 text-gray-500 text-sm">
              👉 Complete any one to unlock your report
            </p>
          </div>
        )}

        {/* ================= MENTAL GAMES ================= */}
        {mentalGameResult && (
          <div className="bg-white shadow-lg rounded-2xl p-6 border">
            <h2 className="text-2xl font-semibold text-indigo-700 mb-4">
              🎮 Mental Games Performance
            </h2>

            <div className="flex items-center justify-between mb-4">
              <span className="text-gray-600">Overall Score</span>
              <span className="text-3xl font-bold text-indigo-600">
                {mentalGameResult.overall}
              </span>
            </div>

            <p className="mb-4">
              <strong>Mood:</strong>{" "}
              {mentalGameResult.mood.text} {mentalGameResult.mood.emoji}
            </p>

            {Object.entries(mentalGameResult.categories).map(([key, value]) => (
              <div key={key} className="mb-3">
                <div className="flex justify-between text-sm mb-1">
                  <span className="capitalize">{key}</span>
                  <span>{value}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-indigo-600 h-2 rounded-full"
                    style={{ width: `${value}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ================= EMOTIONAL ASSESSMENT ================= */}
        {emotionalAssessmentResult && (
          <div className="bg-white shadow-lg rounded-2xl p-6 border text-black">
            <h2 className="text-2xl font-semibold text-purple-700 mb-4">
              ❤️ Emotional Profile
            </h2>

            <ul className="space-y-3">
              {emotionalAssessmentResult.top3.map((e) => (
                <li
                  key={e.emotion}
                  className="flex justify-between bg-purple-50 p-3 rounded-lg"
                >
                  <span className="font-medium">{e.emotion}</span>
                  <span className="text-purple-700 font-semibold">
                    {e.score}/5
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* ================= PARTIAL SUGGESTION ================= */}
        {(mentalGameResult || emotionalAssessmentResult) &&
          !(mentalGameResult && emotionalAssessmentResult) && (
            <div className="bg-yellow-50 border-l-4 border-yellow-400 p-5 rounded-xl">
              <h3 className="font-semibold text-yellow-800 mb-2">
                🔔 Complete One More Step
              </h3>
              <p className="text-sm text-yellow-700">
                You have completed one activity. To unlock a deeper combined
                insight, complete the remaining assessment.
              </p>
            </div>
          )}

        {/* ================= FINAL INSIGHT ================= */}
        {mentalGameResult && emotionalAssessmentResult && (
          <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-6 rounded-2xl shadow-xl">
            <h2 className="text-2xl font-bold mb-2">🤖 AI Insight</h2>
            <p className="text-sm opacity-90">
              Your cognitive performance and emotional awareness indicate a
              healthy and balanced mental state. Keep practicing mindfulness
              and self-care to maintain well-being.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CombinedMentalHealthReport;
