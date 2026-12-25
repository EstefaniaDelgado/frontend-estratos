import {
  ArrowRight,
  Bell,
  Check,
  CircleAlert,
  Download,
  Droplet,
  Flame,
  Mail,
  TriangleAlert,
  WifiOff,
  Zap,
} from 'lucide-react'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import type { ReactNode } from 'react'
import { Logo } from '@/components/layout/Logo'
import { MAIN_CONTENT_ID } from '@/lib/routes'
import { ThemeToggle } from '@/components/layout/ThemeToggle'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { Card } from '@/components/ui/Card'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { Field } from '@/components/ui/Field'
import { IconButton } from '@/components/ui/IconButton'
import { IconTile } from '@/components/ui/IconTile'
import { ImagePlaceholder } from '@/components/ui/ImagePlaceholder'
import { PasswordField } from '@/components/ui/PasswordField'
import { cn } from '@/lib/cn'
import { formatConsumption } from '@/lib/format'

/*
 * Internal page to compare tokens and components with the design sheets 1, 2 and 3.
 * It is not part of the product, so its texts live here and not in src/texts.
 */
export const metadata: Metadata = {
  title: 'Stratos · Sistema de diseño',
  robots: { index: false, follow: false },
}

const COLORS = [
  ['page', 'bg-page'],
  ['solid', 'bg-solid'],
  ['glass', 'bg-glass'],
  ['line', 'bg-line'],
  ['input', 'bg-input'],
  ['fg', 'bg-fg'],
  ['muted', 'bg-muted'],
  ['accent', 'bg-accent'],
  ['accent-soft', 'bg-accent-soft'],
  ['brand-gradient', 'bg-brand-gradient'],
  ['brand-green', 'bg-brand-green'],
  ['water', 'bg-water'],
  ['gas', 'bg-gas'],
  ['energy', 'bg-energy'],
  ['success', 'bg-success'],
  ['warning', 'bg-warning'],
  ['danger', 'bg-danger'],
  ['danger-solid', 'bg-danger-solid'],
] as const

const TEXT_STYLES = [
  ['display', 'text-display'],
  ['display-auth', 'text-display-auth'],
  ['heading-section', 'text-heading-section'],
  ['heading-page', 'text-heading-page'],
  ['kpi', 'text-kpi'],
  ['heading-card', 'text-heading-card'],
  ['lead', 'text-lead'],
  ['body', 'text-body'],
  ['body-sm', 'text-body-sm'],
  ['label', 'text-label'],
  ['caption', 'text-caption'],
] as const

const RADII = [
  ['tag · 8', 'rounded-tag'],
  ['filter · 10', 'rounded-filter'],
  ['control · 12', 'rounded-control'],
  ['card · 16', 'rounded-card'],
] as const

const SHADOWS = [
  ['card', 'shadow-card'],
  ['button', 'shadow-button'],
  ['float', 'shadow-float'],
] as const

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <Card as="section" className="flex flex-col gap-6 p-6">
      <h2 className="text-heading-card">{title}</h2>
      {children}
    </Card>
  )
}

export default function DesignSystemPage() {
  if (process.env.NODE_ENV === 'production' && process.env.SHOW_UI_PAGE !== 'true') notFound()

  return (
    <main id={MAIN_CONTENT_ID} className="mx-auto flex max-w-326 flex-col gap-6 px-5 py-6 md:px-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Logo />
        <ThemeToggle />
      </div>
      <Eyebrow>Uso interno</Eyebrow>
      <h1 className="text-heading-page">Sistema de diseño</h1>

      <Section title="Color">
        <ul className="grid grid-cols-2 gap-4 md:grid-cols-4 xl:grid-cols-6">
          {COLORS.map(([name, className]) => (
            <li key={name} className="flex flex-col gap-2 text-caption">
              <span className={cn('h-14 rounded-control border border-line', className)} />
              {name}
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Tipografía">
        <ul className="flex flex-col gap-4">
          {TEXT_STYLES.map(([name, className]) => (
            <li key={name} className="flex flex-col gap-1">
              <span className="text-caption text-muted">{name}</span>
              <span className={cn('break-words', className)}>
                Consumo {formatConsumption(1240, 'energy')}
              </span>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Radios y sombras">
        <ul className="grid grid-cols-2 gap-6 md:grid-cols-4">
          {RADII.map(([name, className]) => (
            <li
              key={name}
              className={cn(
                'flex h-20 items-center justify-center border border-accent bg-solid text-caption',
                className,
              )}
            >
              {name}
            </li>
          ))}
          {SHADOWS.map(([name, className]) => (
            <li
              key={name}
              className={cn(
                'flex h-20 items-center justify-center rounded-card bg-solid text-caption',
                className,
              )}
            >
              {name}
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Botones">
        <div className="flex flex-wrap gap-4">
          <Button>Guardar</Button>
          <Button disabled>Guardar</Button>
          <Button isLoading>Guardando</Button>
          <ButtonLink href="/" size="lg">
            Hero <ArrowRight aria-hidden size={18} />
          </ButtonLink>
        </div>
        <div className="flex flex-wrap gap-4">
          <Button variant="secondary">Ver panel</Button>
          <Button variant="secondary" disabled>
            Ver panel
          </Button>
          <Button variant="secondary" isLoading>
            Cargando
          </Button>
        </div>
        <div className="flex flex-wrap gap-4">
          <Button variant="soft" size="sm">
            <Download aria-hidden size={18} /> Exportar
          </Button>
          <Button variant="soft" size="sm" disabled>
            <Download aria-hidden size={18} /> Exportar
          </Button>
          <Button variant="soft" size="sm" isLoading>
            Exportando
          </Button>
        </div>
        <div className="flex flex-wrap gap-4">
          <IconButton icon={Bell} label="Notificaciones" />
          <IconButton icon={Bell} label="Notificaciones deshabilitadas" disabled />
          <IconButton icon={Bell} label="Actualizando" isLoading />
        </div>
      </Section>

      <Section title="Campos">
        <div className="grid gap-x-5 gap-y-2 md:grid-cols-2 xl:grid-cols-3">
          <Field label="Correo corporativo" icon={Mail} placeholder="nombre@empresa.com" />
          <Field
            label="Correo disponible"
            icon={Mail}
            defaultValue="maria.rodriguez@acme.co"
            success="Disponible"
          />
          <Field
            label="Correo con error"
            icon={Mail}
            defaultValue="maria.rodriguez@"
            error="Escribe un correo válido"
          />
          <PasswordField label="Contraseña" defaultValue="contraseña" />
          <Field label="Con ayuda" hint="Como aparece en tu factura" />
          <Field label="Sitio" defaultValue="Edificio Central" disabled />
        </div>
      </Section>

      <Section title="Etiquetas e íconos">
        <div className="flex flex-wrap gap-2">
          <Badge tone="success" icon={Check}>
            En línea
          </Badge>
          <Badge tone="warning" icon={TriangleAlert}>
            Advertencia
          </Badge>
          <Badge tone="danger" icon={CircleAlert}>
            Falla
          </Badge>
          <Badge tone="neutral" icon={WifiOff}>
            Sin señal
          </Badge>
          <Badge tone="water" icon={Droplet}>
            Agua
          </Badge>
          <Badge tone="gas" icon={Flame}>
            Gas
          </Badge>
          <Badge tone="energy" icon={Zap}>
            Energía
          </Badge>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <IconTile icon={Droplet} tone="water" />
          <IconTile icon={Flame} tone="gas" />
          <IconTile icon={Zap} tone="energy" />
          <IconTile icon={Bell} tone="accent" />
          <IconTile icon={Droplet} tone="water" size="sm" />
        </div>
      </Section>

      <Section title="Espacio para imágenes">
        <ImagePlaceholder
          label="Foto de sector, 170 px de alto"
          className="h-42.5 w-full max-w-72 rounded-filter"
        />
      </Section>
    </main>
  )
}
