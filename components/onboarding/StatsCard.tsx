interface Stat {
  value: string
  label: string
  icon?: string
}

interface StatsCardProps {
  stats: Stat[]
}

export function StatsCard({ stats }: StatsCardProps) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 py-12">
      {stats.map((stat, index) => (
        <div
          key={index}
          className="bg-card border border-border rounded-lg p-6 text-center hover:shadow-lg transition-shadow"
        >
          {stat.icon && (
            <div className="text-4xl mb-3 text-center">{stat.icon}</div>
          )}
          <p className="text-3xl font-bold text-primary mb-2">
            {stat.value}
          </p>
          <p className="text-sm text-muted-foreground">
            {stat.label}
          </p>
        </div>
      ))}
    </div>
  )
}
