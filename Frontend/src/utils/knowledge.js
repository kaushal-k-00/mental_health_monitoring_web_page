// Mental Health Knowledge Base - FAQ and Resources
export const mentalHealthKnowledge = {
  faq: [
    {
      id: 1,
      question: "What is emotional assessment?",
      answer: "Emotional assessment helps you understand your emotional patterns, identify strengths, and recognize areas for growth in your mental wellness journey."
    },
    {
      id: 2,
      question: "How often should I take the emotional assessment?",
      answer: "We recommend taking it weekly to track your emotional patterns. Regular assessment helps identify trends and measure progress in your mental wellness."
    },
    {
      id: 3,
      question: "Is my data private and secure?",
      answer: "Yes! All your assessment data is stored locally on your device. We don't send any personal information to external servers."
    },
    {
      id: 4,
      question: "What do the emotion scores mean?",
      answer: "Scores from 1-5 indicate how strongly you experience each emotion: 1 (Not at all) to 5 (Very Strongly). Higher scores help identify your dominant emotional patterns."
    },
    {
      id: 5,
      question: "Can this replace therapy?",
      answer: "No, this tool is for self-awareness and tracking. If you're experiencing serious mental health concerns, please consult a qualified mental health professional."
    }
  ],

  resources: [
    {
      id: 1,
      title: "Mindfulness Techniques",
      description: "Simple exercises to stay present and reduce anxiety",
      exercises: [
        "5-4-3-2-1 Grounding: Name 5 things you see, 4 things you feel, 3 things you hear, 2 things you smell, 1 thing you taste",
        "Deep Breathing: Inhale for 4 seconds, hold for 4, exhale for 6 seconds",
        "Body Scan: Mentally scan your body from head to toe, noticing sensations without judgment"
      ]
    },
    {
      id: 2,
      title: "Emotional Regulation",
      description: "Strategies to manage intense emotions",
      techniques: [
        "RAIN Method: Recognize, Allow, Investigate, Nurture",
        "Emotion Journaling: Write about your feelings to process them",
        "Healthy Distraction: Engage in positive activities when overwhelmed"
      ]
    },
    {
      id: 3,
      title: "Self-Care Practices",
      description: "Daily habits for mental wellness",
      practices: [
        "Sleep: Aim for 7-9 hours of quality sleep",
        "Movement: 30 minutes of moderate activity daily",
        "Social Connection: Regular contact with supportive people",
        "Digital Detox: Scheduled time away from screens"
      ]
    }
  ],

  crisisResources: [
    {
      name: "National Suicide Prevention Lifeline",
      phone: "988",
      available: "24/7",
      description: "Free, confidential support for people in distress"
    },
    {
      name: "Crisis Text Line",
      phone: "Text HOME to 741741",
      available: "24/7",
      description: "Free crisis support via text message"
    },
    {
      name: "SAMHSA National Helpline",
      phone: "1-800-662-4357",
      available: "24/7",
      description: "Treatment referral and information service"
    }
  ],

  getFAQById(id) {
    return this.faq.find(item => item.id === id);
  },

  getRandomTip() {
    const tips = [
      "Practice gratitude by listing 3 things you're thankful for each day",
      "Take regular breaks during work - the Pomodoro technique works well",
      "Stay hydrated - dehydration can affect mood and cognitive function",
      "Spend time in nature - even 10 minutes outdoors can boost mood",
      "Limit social media use - compare less, live more"
    ];
    return tips[Math.floor(Math.random() * tips.length)];
  },

  getEmotionInsight(emotion) {
    const insights = {
      "Anxiety": "Anxiety often comes from worrying about the future. Try grounding techniques to stay present.",
      "Sadness": "Sadness is a natural emotion. Allow yourself to feel it without judgment, and reach out for support.",
      "Joy": "Savor joyful moments! They help build emotional resilience for challenging times.",
      "Anger": "Anger signals boundary violations. Use it as information to set healthy limits.",
      "Fear": "Fear protects us from danger. Assess if the threat is real or perceived.",
      "Calmness": "Calmness is a skill you can cultivate through regular mindfulness practice."
    };
    return insights[emotion] || "Every emotion has value. Notice it without judgment.";
  }
};

export default mentalHealthKnowledge;