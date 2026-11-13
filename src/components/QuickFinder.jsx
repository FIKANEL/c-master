import React from 'react';
import { HelpCircle, ArrowRight } from 'lucide-react';

export default function QuickFinder({ quickSolutions, onSelectSolution }) {
  return (
    <div className="quick-finder-box">
      <div className="quick-finder-header">
        <HelpCircle size={20} />
        <span>Quick Problem Solver: "Saya ingin..."</span>
      </div>
      <div className="quick-buttons-grid">
        {quickSolutions.map((item) => (
          <button
            key={item.id}
            className="quick-btn"
            onClick={() => onSelectSolution(item.targetId)}
          >
            <ArrowRight size={16} className="quick-btn-icon" />
            <div>
              <div className="quick-btn-title">{item.question}</div>
              <div className="quick-btn-sub">{item.recommendation}</div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
