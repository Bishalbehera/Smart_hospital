const { OpenAI } = require('openai');

let openai = null;
if (process.env.OPENAI_API_KEY) {
  openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
  });
}

// @desc    Real AI Symptom Checker using OpenAI
// @route   POST /api/ai/check
// @access  Private
const checkSymptoms = async (req, res) => {
  const { symptoms } = req.body;

  if (!symptoms) {
    return res.status(400).json({ message: 'Please provide symptoms.' });
  }

  try {
    if (!openai) {
      throw new Error('OpenAI API Key missing');
    }
    const response = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        {
          role: "system",
          content: "You are a professional medical diagnostic assistant. Analyze the user's symptoms and provide: 1. A potential diagnosis (disclaimer included), 2. Severity (High, Medium, Low), 3. Recommended specialist. Format as JSON: { 'analysis': '...', 'severity': '...', 'recommendedSpecialist': '...' }"
        },
        {
          role: "user",
          content: symptoms
        }
      ],
      response_format: { type: "json_object" }
    });

    const result = JSON.parse(response.choices[0].message.content);
    res.json(result);

  } catch (error) {
    console.error('OpenAI Error:', error);
    // Fallback to mock logic if API fails or key is missing
    const symptomsLower = symptoms.toLowerCase();
    let responseText = "Based on your symptoms, we recommend consulting a general physician for a thorough checkup.";
    let severity = "Low";
    let recommendedSpecialist = "General Physician";

    if (symptomsLower.includes('chest pain')) {
      responseText = "URGENT: These symptoms could indicate a cardiac issue. Please visit the emergency room immediately.";
      severity = "High";
      recommendedSpecialist = "Cardiologist";
    }

    res.json({
      analysis: responseText,
      severity,
      recommendedSpecialist,
      isMock: true
    });
  }
};

// @desc    Disease Prediction Module using OpenAI
// @route   POST /api/ai/predict
// @access  Private
const predictDisease = async (req, res) => {
  const { history, vitals, labReports } = req.body;

  try {
    if (!openai) {
      throw new Error('OpenAI API Key missing');
    }
    const response = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        {
          role: "system",
          content: "You are a senior medical consultant. Analyze patient history, vitals, and lab reports to predict the risk of chronic diseases (Diabetes, Hypertension, Heart Disease, etc.). Provide a risk percentage and preventive recommendations. Format as JSON: { 'prediction': '...', 'riskLevel': '...', 'preventiveSteps': ['...', '...'] }"
        },
        {
          role: "user",
          content: `History: ${history}, Vitals: ${JSON.stringify(vitals)}, Lab Reports: ${labReports}`
        }
      ],
      response_format: { type: "json_object" }
    });

    const result = JSON.parse(response.choices[0].message.content);
    res.json(result);
  } catch (error) {
    res.status(500).json({ message: 'Prediction error', error: error.message });
  }
};

module.exports = { checkSymptoms, predictDisease };
