export function StatsSection() {
  const stats = [
    { value: '99%', label: 'Client satisfaction', className: '' },
    { value: '14', label: 'Years of experience', className: 'second' },
    { value: '6.5M', label: 'Funding from backers', className: 'third' },
  ]

  return (
    <div className="number-grid">
      {stats.map((stat) => (
        <div key={stat.label} className="text-center">
          <h2 className={`number-about ${stat.className}`}>{stat.value}</h2>
          <div className="sub-text-about">{stat.label}</div>
        </div>
      ))}
    </div>
  )
}
