import React from "react";
import { NewsletterArticle } from "@/data/newsletterData";

interface NewsletterCardProps {
  article: NewsletterArticle;
  onReadMore: (article: NewsletterArticle) => void;
}

export default function NewsletterCard({ article, onReadMore }: NewsletterCardProps) {
  const getCategoryColor = (cat: string) => {
    switch (cat) {
      case "Investment Basics":
        return "cat-basics";
      case "Insurance Awareness":
        return "cat-insurance";
      case "Mutual Funds":
        return "cat-funds";
      case "Gold Investments":
        return "cat-gold";
      case "Savings and Financial Planning":
        return "cat-savings";
      case "Market Education":
        return "cat-market";
      default:
        return "cat-default";
    }
  };

  return (
    <article className="newsletter-card-item">
      <div className="newsletter-card-top">
        <span className={`newsletter-badge ${getCategoryColor(article.category)}`}>
          {article.category}
        </span>
        <span className="newsletter-date-read">
          {article.date} • {article.readTime}
        </span>
      </div>

      <h3 className="newsletter-title">{article.title}</h3>
      <p className="newsletter-desc">{article.shortDescription}</p>

      {/* Key Takeaway Bullet Preview */}
      <div className="newsletter-takeaway-preview">
        <span className="takeaway-label">Key Insight:</span>
        <p className="takeaway-text">{article.keyTakeaways[0]}</p>
      </div>

      <div className="newsletter-card-bottom">
        <div className="author-info">
          <span className="author-avatar">{article.author.avatar}</span>
          <span className="author-name">{article.author.name}</span>
        </div>

        <button
          type="button"
          onClick={() => onReadMore(article)}
          className="read-more-btn"
          aria-label={`Read full article: ${article.title}`}
        >
          Read Article →
        </button>
      </div>
    </article>
  );
}
