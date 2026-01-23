import React, { useState } from "react";
import { mentalHealthKnowledge } from "../utils/knowledge";

const KnowledgeBase = () => {
  const [activeTab, setActiveTab] = useState("faq");
  const [expandedItems, setExpandedItems] = useState([]);

  const toggleItem = (id) => {
    setExpandedItems((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const renderFAQ = () => (
    <div className="knowledge-section">
      <h3>Frequently Asked Questions</h3>
      <div className="faq-list">
        {mentalHealthKnowledge.faq.map((item) => (
          <div key={item.id} className="faq-item glassmorphism-card">
            <button
              className="faq-question"
              onClick={() => toggleItem(`faq-${item.id}`)}
            >
              <span>{item.question}</span>
              <span>
                {expandedItems.includes(`faq-${item.id}`) ? "−" : "+"}
              </span>
            </button>
            {expandedItems.includes(`faq-${item.id}`) && (
              <div className="faq-answer">
                <p>{item.answer}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );

  const renderResources = () => (
    <div className="knowledge-section">
      <h3>Mental Wellness Resources</h3>
      <div className="resources-grid">
        {mentalHealthKnowledge.resources.map((resource) => (
          <div key={resource.id} className="resource-card glassmorphism-card">
            <h4>{resource.title}</h4>
            <p className="resource-description">{resource.description}</p>
            <div className="resource-content">
              {resource.exercises && (
                <ul>
                  {resource.exercises.map((exercise, index) => (
                    <li key={index}>{exercise}</li>
                  ))}
                </ul>
              )}
              {resource.techniques && (
                <ul>
                  {resource.techniques.map((technique, index) => (
                    <li key={index}>{technique}</li>
                  ))}
                </ul>
              )}
              {resource.practices && (
                <ul>
                  {resource.practices.map((practice, index) => (
                    <li key={index}>{practice}</li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderCrisisResources = () => (
    <div className="knowledge-section">
      <h3>Immediate Support Resources</h3>
      <div className="crisis-resources">
        {mentalHealthKnowledge.crisisResources.map((resource) => (
          <div key={resource.name} className="crisis-card glassmorphism-card">
            <h4>{resource.name}</h4>
            <div className="crisis-info">
              <div className="crisis-phone">
                <strong>📞 {resource.phone}</strong>
              </div>
              <div className="crisis-availability">
                <span>⏰ {resource.available}</span>
              </div>
              <p className="crisis-description">{resource.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="knowledge-container">
      <div className="knowledge-header">
        <h1 className=" text-5xl">Mental Wellness Knowledge Base</h1>
        <p className="pt-4">
          Resources, tips, and information to support your mental health journey
        </p>

        <div className="daily-tip glassmorphism-card">
          <h4>💡 Daily Wellness Tip</h4>
          <p>{mentalHealthKnowledge.getRandomTip()}</p>
        </div>
      </div>

      <div className="knowledge-tabs">
        <button
          className={`tab-button ${activeTab === "faq" ? "active" : ""}`}
          onClick={() => setActiveTab("faq")}
        >
          FAQ
        </button>
        <button
          className={`tab-button ${activeTab === "resources" ? "active" : ""}`}
          onClick={() => setActiveTab("resources")}
        >
          Resources
        </button>
        <button
          className={`tab-button ${activeTab === "crisis" ? "active" : ""}`}
          onClick={() => setActiveTab("crisis")}
        >
          Crisis Support
        </button>
      </div>

      <div className="knowledge-content">
        {activeTab === "faq" && renderFAQ()}
        {activeTab === "resources" && renderResources()}
        {activeTab === "crisis" && renderCrisisResources()}
      </div>
    </div>
  );
};

export default KnowledgeBase;
