import React from "react";
import "./ProductManagementSkeleton.css";

export default function ProductManagementSkeleton() {
  return (
    <div className="ProductManagment">
      {/* Header Skeleton */}
      <header className="product-header">
        <div className="product-header-left">
          <div className="skel skel-title"></div>
          <div className="skel skel-subtitle"></div>
        </div>

        <div className="product-header-right">
          <div className="skel skel-avatar"></div>
          <div className="skel skel-name"></div>
        </div>
      </header>

      {/* Table Skeleton */}
      <main className="product-main">
        <div className="product-table-wrapper">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div className="skel-row" key={i}>
              <div className="skel skel-img"></div>
              <div className="skel skel-text"></div>
              <div className="skel skel-text small"></div>
              <div className="skel skel-text small"></div>
              <div className="skel skel-badge"></div>
              <div className="skel skel-toggle"></div>
              <div className="skel skel-action"></div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
