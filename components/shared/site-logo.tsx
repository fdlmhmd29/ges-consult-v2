import Image from 'next/image'
import { cn } from '@/lib/utils'

interface SiteLogoProps {
  className?: string
  mobileClassName?: string
  desktopClassName?: string
  label?: string
  priority?: boolean
}

export function SiteLogo({
  className,
  mobileClassName,
  desktopClassName,
  label = 'PT Greenfield Environment Solution',
  priority = false,
}: SiteLogoProps) {
  return (
    <span className={cn('inline-flex items-center', className)}>
      <span className="sr-only">{label}</span>
      <Image
        src="/logo-mobile.svg"
        alt=""
        aria-hidden="true"
        width={1359}
        height={1359}
        priority={priority}
        className={cn('h-10 w-10 lg:hidden', mobileClassName)}
      />
      <Image
        src="/logo-desktop.svg"
        alt=""
        aria-hidden="true"
        width={7312}
        height={1359}
        priority={priority}
        className={cn('hidden h-9 w-auto lg:block', desktopClassName)}
      />
    </span>
  )
}
