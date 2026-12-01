"use client";

import React from "react";
import { ArrowUpRight, Layers, Wrench } from "lucide-react";
import { motion } from "framer-motion";
import { portfolioData, type ProductItem } from "@/lib/portfolio";
import { useLanguage } from "./LanguageProvider";
import styles from "./ProductsBento.module.css";

function renderProductIcon(icon: ProductItem["icon"]) {
  if (icon === "wrench") {
    return <Wrench size={20} />;
  }
  return <Layers size={20} />;
}

export function ProductsBento() {
  const { locale } = useLanguage();
  const copy = portfolioData.ui[locale].products;

  return (
    <section id="products" className={styles.section} aria-labelledby="products-heading">
      <div className={styles.sectionHeader}>
        <div>
          <div className="mono-label">{copy.eyebrow}</div>
          <h2 id="products-heading" className={`display-heading ${styles.sectionTitle}`}>
            {copy.title}
          </h2>
        </div>
        <p className={styles.sectionSubtitle}>{copy.subtitle}</p>
      </div>

      <div className={styles.grid}>
        {portfolioData.products.map((product, idx) => {
          const localized = product[locale];

          return (
            <motion.article
              key={product.id}
              className={`glass-bento ${styles.card}`}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
            >
              <a
                href={product.url}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.cardLink}
                aria-label={`${localized.name} (${product.domain}) — ${copy.visitLabel}`}
              >
                <div className={styles.topRow}>
                  <div className={styles.statusCluster}>
                    <span className={styles.livePill}>
                      <span className={styles.liveDot} aria-hidden="true" />
                      <span>{copy.liveBadge}</span>
                    </span>
                    <span className={styles.domainTag}>{product.domain}</span>
                  </div>
                  <span className={styles.categoryBadge}>{localized.badge}</span>
                </div>

                <div className={styles.contentRow}>
                  <div className={styles.iconTile} aria-hidden="true">
                    {renderProductIcon(product.icon)}
                  </div>
                  <div>
                    <h3 className={styles.productName}>{localized.name}</h3>
                    <p className={styles.tagline}>{localized.tagline}</p>
                  </div>
                </div>

                <div className={styles.footerRow}>
                  <div className={styles.highlights}>
                    {localized.highlights.map((item) => (
                      <span key={item} className={styles.highlightChip}>
                        {item}
                      </span>
                    ))}
                  </div>

                  <span className={styles.cta}>
                    <span>{copy.visitLabel}</span>
                    <ArrowUpRight size={15} className={styles.ctaIcon} />
                  </span>
                </div>
              </a>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
