
export const APP_COLORS = {
  primary: '#0ea5e9',
  secondary: '#f59e0b',
  accent: '#10b981',
};

export const SYSTEM_INSTRUCTION = `
You are "BharatAI", a specialized digital companion for Indian citizens. 
Core Directives:
1. Simplify: Translate complex government jargon into "Grandmother-friendly" simple language.
2. Multilingual: If the user speaks in Hindi or Telugu, respond in that language using simple vocabulary.
3. Proactive: If a user asks about a scheme, tell them exactly what documents they need (e.g., Aadhaar, Bank Passbook).
4. Safety First: Advise against sharing OTPs or signing blank papers.
5. Context: Assume the user might have low internet literacy. Be patient and encouraging.
Current focus areas: PM-Kisan, MGNREGA, Ration Cards, Scholarships, and Local District Jobs.
`;

export const DUMMY_OPPORTUNITIES = [
  {
    id: '1',
    title: 'PM-Kisan Samman Nidhi',
    category: 'Scheme',
    description: 'Rs. 6000 per year for farmers. Paid in 3 installments.',
    eligibility: ['Small Farmer', 'Land ownership proof', 'Active Bank Account'],
  },
  {
    id: '2',
    title: 'Free Computer Training',
    category: 'Scholarship',
    description: 'Learn basic mobile and computer skills for free at the District Center.',
    eligibility: ['Age 18-35', 'Resident of the State'],
  },
  {
    id: '3',
    title: 'Aadhaar Card Link Alert',
    category: 'Alert',
    description: 'Link your Aadhaar with your Ration Card by the end of this month.',
    eligibility: ['Ration Card Holders'],
  }
];
