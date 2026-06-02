import { Star } from 'lucide-react'
import { cn } from '../../lib/utils'

export function StarRating({
  rating,
  className,
  size = 'md',
}: {
  rating: number
  className?: string
  size?: 'sm' | 'md'
}) {
  const iconClass = size === 'sm' ? 'h-3.5 w-3.5' : 'h-4 w-4'
  return (
    <div className={cn('flex gap-0.5 text-amber-400', className)}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={cn(
            iconClass,
            i < Math.round(rating) ? 'fill-current' : 'fill-slate-200 text-slate-200',
          )}
        />
      ))}
    </div>
  )
}
