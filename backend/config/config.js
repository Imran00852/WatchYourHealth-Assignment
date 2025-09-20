export const reportConfig = {
  // Health Risk Assessment
  as_hr_02: {
    title: "Health Risk Assessment Report",
    sections: [
      "Overview",
      "Body Composition",
      "Vital Signs",
      "Exercise Performance",
      "Recommendations",
    ],
    fieldMappings: {
      overallHealthScore: "accuracy",
      bmi: "bodyCompositionData.BMI",
      bodyFat: "bodyCompositionData.BFC",
      heartRate: "vitalsMap.vitals.heart_rate",
      bloodPressureSys: "vitalsMap.vitals.bp_sys",
      bloodPressureDia: "vitalsMap.vitals.bp_dia",
      oxySat: "vitalsMap.vitals.oxy_sat_prcnt",
      respRate: "vitalsMap.vitals.resp_rate",
      wellnessScore: "vitalsMap.wellness_score",
    },
    classifications: {
      bmi: [
        { range: [0, 18.5], label: "Underweight" },
        { range: [18.5, 24.9], label: "Normal" },
        { range: [25, 29.9], label: "Overweight" },
        { range: [30, 100], label: "Obese" },
      ],
      heartRate: [
        { range: [0, 60], label: "Low" },
        { range: [60, 100], label: "Normal" },
        { range: [100, 200], label: "High" },
      ],
      oxySat: [
        { range: [0, 94], label: "Low" },
        { range: [95, 100], label: "Normal" },
      ],
    },
  },

  // Cardiac Assessment
  as_card_01: {
    title: "Cardiac Assessment Report",
    sections: [
      "Overview",
      "Cardiac Fitness",
      "Exercise Tolerance",
      "Heart Health Summary",
    ],
    fieldMappings: {
      overallHealthScore: "accuracy",
      bmi: "bodyCompositionData.BMI",
      cardiacOutput: "vitalsMap.metadata.cardiovascular.cardiac_out",
      heartRate: "vitalsMap.vitals.heart_rate",
      map: "vitalsMap.metadata.cardiovascular.map",
      prq: "vitalsMap.metadata.cardiovascular.prq",
      vo2max: "vitalsMap.metadata.physiological_scores.vo2max",
      stressIndex: "vitalsMap.metadata.heart_scores.stress_index",
    },
    classifications: {
      vo2max: [
        { range: [0, 30], label: "Poor" },
        { range: [30, 50], label: "Average" },
        { range: [50, 80], label: "Excellent" },
      ],
      stressIndex: [
        { range: [0, 1], label: "Low Stress" },
        { range: [1, 2], label: "Normal Stress" },
        { range: [2, 10], label: "High Stress" },
      ],
    },
  },

  //flexibility assessment for testing
  as_flex_01: {
    title: "Flexibility & Mobility Report",
    sections: [
      "Summary",
      "Flexibility Metrics",
      "Joint Health",
      "Trainer Recommendations",
    ],
    fieldMappings: {
      flexibilityScore: "accuracy",
      reachDistance: "exercises.4.setList.0.additionalFields.1.fieldValue", // Stand and reach distance
      squatReps: "exercises.3.correctReps", // total squats done
      kneeHealth: "exercises.1.analysisList.1", // pick a random analysis line
    },
    classifications: {
      flexibilityScore: [
        { range: [0, 40], label: "Poor" },
        { range: [40, 70], label: "Average" },
        { range: [70, 100], label: "Excellent" },
      ],
      squatReps: [
        { range: [0, 10], label: "Low Strength" },
        { range: [11, 30], label: "Moderate Strength" },
        { range: [31, 100], label: "High Strength" },
      ],
    },
  },
};
