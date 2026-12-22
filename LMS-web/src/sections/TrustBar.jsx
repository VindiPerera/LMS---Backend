import React from 'react'
import { platformStats } from '../data/contentData.js'
import './TrustBar.css'

export default function TrustBar() {
  const popularLanguages = [
    { name: 'Portrait', code: 'PT', flag: '🧑' },
    { name: 'Landscape', code: 'LS', flag: '🏞️' },
    { name: 'Street', code: 'ST', flag: '🏙️' },
    { name: 'Wildlife', code: 'WL', flag: '🦁' },
    { name: 'Wedding', code: 'WD', flag: '💍' },
    { name: 'Product', code: 'PR', flag: '📦' },
    { name: 'Macro', code: 'MC', flag: '🌸' },
    { name: 'Astro', code: 'AS', flag: '🌌' },
  ]

  return (
    <section className="trustbar">
      <div className="container">
        {/* Subtle trust title */}
        <p className="trustbar__label">
          Trusted by photography students, educators, and creators across the globe
        </p>

        {/* Stats Grid */}
        <div className="trustbar__stats">
          {platformStats.map((stat, idx) => (
            <div key={idx} className="trustbar__stat-item">
              <div className="trustbar__stat-value">{stat.value}</div>
              <div className="trustbar__stat-label">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Floating Language Exchange Tags */}
        <div className="trustbar__chips">
          {popularLanguages.map((lang, index) => (
            <div key={index} className="trustbar__chip">
              <span className="trustbar__chip-flag">{lang.flag}</span>
              <span className="trustbar__chip-name">{lang.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
