import Card from './Card';

interface StatCardProps {
  icon: React.ReactNode;
  label: string;
  value: string | number;
  trend?: 'up' | 'down' | 'neutral';
  trendValue?: string;
}

export default function StatCard({
  icon,
  label,
  value,
  trend,
  trendValue,
}: StatCardProps) {
  const trendColor =
    trend === 'up'
      ? 'text-primary'
      : trend === 'down'
        ? 'text-danger'
        : 'text-muted';

  return (
    <Card>
      <div className="flex items-center gap-2">
        {icon}
        <span className="text-xs text-muted">{label}</span>
      </div>
      <p className="mt-1 text-lg font-bold text-foreground">{value}</p>
      {trendValue && (
        <p className={`text-xs ${trendColor}`}>{trendValue}</p>
      )}
    </Card>
  );
}
