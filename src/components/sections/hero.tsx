// Hero

import { Container } from '@/components/ui/container';
import { Button } from '@/components/ui/button';
import { PRIMARY_CTA, SECONDARY_CTA } from '@/lib/site';

const REVEAL = 'animate-[fade-up_0.7s_cubic-bezier(0.16,1,0.3,1)_both]';

export function Hero() {
	return (
		<section className="relative overflow-hidden">
			<Container className="grid items-center gap-12 py-20 lg:grid-cols-[1.25fr_.75fr] lg:py-28">
				<div>
					<p
						className={`mb-6 text-xs font-semibold uppercase tracking-[0.2em] text-accent ${REVEAL}`}
					>
						Digital + AI Studio
					</p>
					{/* Relaxed tracking from -0.055em to -0.025em / tight */}
					<h1
						className={`max-w-4xl text-6xl font-medium leading-[0.98] tracking-[-0.025em] sm:text-7xl xl:text-[7.25rem] ${REVEAL}`}
						style={{ animationDelay: '80ms' }}
					>
						Your business deserves a better digital presence.
					</h1>
					<p
						className={`mt-8 max-w-2xl text-lg leading-relaxed text-stone/80 sm:text-xl ${REVEAL}`}
						style={{ animationDelay: '160ms' }}
					>
						We design and build high-performance websites, practical AI systems,
						and custom business platforms for companies ready to operate at a
						higher level.
					</p>
					<div
						className={`mt-10 flex flex-col gap-3 sm:flex-row ${REVEAL}`}
						style={{ animationDelay: '240ms' }}
					>
						<Button href={PRIMARY_CTA.href}>{PRIMARY_CTA.label}</Button>
						<Button href={SECONDARY_CTA.href} variant="secondary">
							{SECONDARY_CTA.label}
						</Button>
					</div>
				</div>

				{/* Refactored Card: Removed forced 500px min-height, added subtle border, tighter rhythm */}
				<div
					className={`relative flex flex-col justify-between overflow-hidden rounded-3xl border border-ink/10 bg-ink p-8 text-white shadow-2xl lg:p-10 ${REVEAL}`}
					style={{ animationDelay: '200ms' }}
				>
					{/* Subtle Grid Pattern Overlay */}
					<div
						className="pointer-events-none absolute inset-0 opacity-15"
						style={{
							backgroundImage:
								'linear-gradient(rgba(255,255,255,.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.15) 1px, transparent 1px)',
							backgroundSize: '32px 32px',
						}}
					/>

					<div className="relative z-10 flex flex-col gap-12">
						<div className="flex items-center justify-between">
							<span className="text-[11px] font-medium uppercase tracking-[0.2em] text-white/50">
								Selected capability
							</span>
							<span className="h-2 w-2 rounded-full bg-accent" />
						</div>

						<div className="space-y-4">
							<p className="text-3xl font-medium tracking-tight sm:text-4xl leading-tight">
								Strategy <span className="text-white/40">→</span> Design{' '}
								<span className="text-white/40">→</span> Software
							</p>
							<p className="max-w-xs text-sm leading-relaxed text-white/60">
								One senior team from the first business question to the final
								shipped experience.
							</p>
						</div>
					</div>
				</div>
			</Container>
		</section>
	);
}
