const aiResponses = [
  { keywords: ['fever', 'temperature', 'chills'], reply: 'Based on your symptoms, this could indicate a viral infection or common flu. Monitor your temperature, stay hydrated, and rest. If fever persists beyond 3 days, please consult a doctor.', risk: 'Moderate', recommend: 'General Physician' },
  { keywords: ['headache', 'migraine'], reply: 'Headaches can stem from stress, dehydration, or eye strain. Try resting in a dark room and drinking water. If severe or recurring, a specialist consultation is recommended.', risk: 'Low', recommend: 'General Physician' },
  { keywords: ['rash', 'skin', 'itch'], reply: 'Skin irritation can result from allergies, infections, or environmental exposure. Avoid scratching and keep the area clean. Uploading a photo will help with assessment.', risk: 'Low', recommend: 'Dermatologist' },
  { keywords: ['chest pain', 'breath', 'heart'], reply: 'Chest discomfort or breathing difficulty can be serious. I strongly recommend booking an urgent consultation with a Cardiologist.', risk: 'High', recommend: 'Cardiologist' },
  { keywords: ['stomach', 'nausea', 'vomit', 'diarrhea'], reply: 'Digestive symptoms are often linked to food or water quality. Stay hydrated. If symptoms persist over 48 hours, consult a physician.', risk: 'Moderate', recommend: 'General Physician' },
  { keywords: ['child', 'baby', 'kid'], reply: 'For pediatric symptoms, monitor temperature, appetite, and activity levels closely. A Pediatrician consultation is recommended.', risk: 'Moderate', recommend: 'Pediatrician' },
];

const defaultResponse = {
  reply: 'Thank you for sharing that. Monitor your symptoms closely. For a more accurate assessment, consider booking a consultation with one of our specialists.',
  risk: 'Low',
  recommend: 'General Physician',
};

export const analyzeSymptoms = (req, res) => {
  const { message } = req.body;
  if (!message) return res.status(400).json({ message: 'Message is required.' });

  const lower = message.toLowerCase();
  const match = aiResponses.find((r) => r.keywords.some((k) => lower.includes(k)));
  const result = match || defaultResponse;

  res.json(result);
};

export const analyzeImage = (req, res) => {
  // Placeholder for real image-analysis model integration.
  res.json({
    finding: 'Mild skin inflammation detected with signs consistent with contact dermatitis or minor allergic reaction.',
    confidence: 87,
    recommend: 'Dermatologist',
    risk: 'Low',
  });
};
