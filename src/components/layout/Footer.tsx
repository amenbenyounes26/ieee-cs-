import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Cpu, Globe, Github, Linkedin, Mail, MapPin, Phone, Calendar, Newspaper, Users, Instagram, ExternalLink } from 'lucide-react';
import { useSite } from '@/contexts/SiteContext';
import LogoLoop from '@/components/ui/LogoLoop';
import { getSiteSettings, subscribeSiteSettings } from '@/lib/siteAdmin';

const Footer = (): JSX.Element => {
	// useSite may provide site metadata (name, contact, sponsors, address, etc.)
	const ctx = useSite?.();
	const site = ctx?.site ?? {};

	// NEW: subscribe to admin-saved global site settings and merge them with context
	const [siteOverrides, setSiteOverrides] = useState(() => getSiteSettings() ?? {});
	useEffect(() => {
		const unsubscribe = subscribeSiteSettings((s) => {
			setSiteOverrides(s ?? {});
		});
		return unsubscribe;
	}, []);

	// mergedSite gives precedence to admin settings saved via siteAdmin
	const mergedSite = useMemo(() => ({ ...(site ?? {}), ...(siteOverrides ?? {}) }), [site, siteOverrides]);

	// use mergedSite in place of site for names, sponsors, contact, etc.
	const siteName = mergedSite?.name ?? 'IEEE TEK-UP CS SBC';

	// Safe sponsors fallback
	const defaultSponsors = [
		{ name: 'ACME Corp', url: 'https://example.com' },
		{ name: 'Tech Foundation', url: 'https://example.org' },
		{ name: 'Local Partner', url: 'https://example.net' }
	];

	// --- New: read sponsors from localStorage / react to updates ---
	const LOCAL_SPONSORS_KEY = 'siteSponsors';
	const [storedSponsors, setStoredSponsors] = useState<any[] | null>(() => {
		try {
			const raw = localStorage.getItem(LOCAL_SPONSORS_KEY);
			return raw ? JSON.parse(raw) : null;
		} catch {
			return null;
		}
	});

	useEffect(() => {
		// storage event for other tabs/windows
		const onStorage = (e: StorageEvent) => {
			if (e.key === LOCAL_SPONSORS_KEY) {
				try {
					setStoredSponsors(e.newValue ? JSON.parse(e.newValue) : null);
				} catch {
					setStoredSponsors(null);
				}
			}
		};
		// custom event for same-window updates from admin UI
		const onCustom = (e: any) => {
			setStoredSponsors(e?.detail ?? null);
		};

		window.addEventListener('storage', onStorage);
		window.addEventListener('sponsors-updated', onCustom as EventListener);

		return () => {
			window.removeEventListener('storage', onStorage);
			window.removeEventListener('sponsors-updated', onCustom as EventListener);
		};
	}, []);

	// sponsors preference: storedSponsors (admin) -> site.sponsors (context) -> defaults
	const sponsors = useMemo(() => {
		if (Array.isArray(storedSponsors) && storedSponsors.length > 0) return storedSponsors;
		if (Array.isArray(mergedSite.sponsors) && mergedSite.sponsors.length > 0) return mergedSite.sponsors;
		return defaultSponsors;
	}, [storedSponsors, mergedSite.sponsors]);

	// Build logos array for the LogoLoop (use image if available, otherwise a node with the sponsor name)
	const logosForLoop = sponsors.map((s: any) =>
		s.logo
			? { src: s.logo, alt: s.name ?? '', href: s.url }
			: { node: <span style={{ fontSize: 14, fontWeight: 600 }}>{s.name}</span>, href: s.url, ariaLabel: s.name }
	).concat(sponsors.map((s: any) =>
		s.logo
			? { src: s.logo, alt: s.name ?? '', href: s.url }
			: { node: <span style={{ fontSize: 14, fontWeight: 600 }}>{s.name}</span>, href: s.url, ariaLabel: s.name }
	)).concat(sponsors.map((s: any) =>
		s.logo
			? { src: s.logo, alt: s.name ?? '', href: s.url }
			: { node: <span style={{ fontSize: 14, fontWeight: 600 }}>{s.name}</span>, href: s.url, ariaLabel: s.name }
	));

	// Contact fallbacks
	const address = mergedSite.address ?? '1 Example St, City, Country';
	const phone = mergedSite.phone ?? '+1 (555) 555-5555';
	const email = mergedSite.email ?? 'info@example.com';

	// Map embed for TEK-UP Private College (replaces previous generic map)
	// Coordinates from provided link: 36.8978205, 10.1900872
	const mapSrc = 'https://www.google.com/maps?q=TEK-UP+Private+College+of+Engineering+%26+Technology&ll=36.8978205,10.1900872&z=17&output=embed';

	return (
		<footer
			className="w-full border-t py-8 bg-background text-foreground"
			role="contentinfo"
			data-testid="site-footer"
		>
			{/* Sponsoring strip above footer */}
			{logosForLoop.length > 0 && (
				<div className="border-b pb-4 mb-6">
					<div className="flex items-center justify-center mb-4">
						<h3 className="text-3xl font-black uppercase text-orange-500">{mergedSite.sponsoringTitle ?? 'Sponsoring'}</h3>
					</div>
					{/* configure LogoLoop options as desired */}
					<div className="flex items-center justify-center">
						<LogoLoop
							logos={logosForLoop}
							speed={80}
							gap={32}
							logoHeight={60}
							pauseOnHover
						/>
					</div>
				</div>
			)}

			{/* Use 4 columns on md+ so items realign cleanly */}
			<div className="container mx-auto grid grid-cols-1 md:grid-cols-4 gap-6 items-start">
				{/* Brand / About */}
				<div className="flex flex-col gap-4 md:col-span-1 items-center text-center">
					{/* Logo row (LogoLoop was moved to the sponsoring strip) */}
					<div className="flex items-center gap-3 justify-center">
						<img
							src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTPRZeANYnSDtahnlScArorapvIx4FbKhJfBQ&s"
							alt="IEEE TEK-UP CS SBC logo"
							className="h-10 object-contain"
						/>
					</div>

					{/* Site name & tagline centered */}
					<div>
						<div className="font-semibold text-lg">{siteName}</div>
						<div className="text-sm text-muted-foreground">
							{site?.tagline ?? 'Pioneering Excellence in Computing and Technology'}
						</div>
					</div>


					{/* Social links centered */}
					<div className="flex items-center gap-3 mt-2">
						<a href={site?.github ?? 'https://github.com'} aria-label="GitHub" className="text-current">
							<Github size={18} />
						</a>
						<a href={site?.linkedin ?? 'https://linkedin.com'} aria-label="LinkedIn" className="text-current">
							<Linkedin size={18} />
						</a>
						<a href={site?.instagram ?? 'https://instagram.com'} aria-label="Instagram" className="text-current">
							<Instagram size={18} />
						</a>
						<a href={`mailto:${email}`} aria-label="Email" className="text-current">
							<Mail size={18} />
						</a>
					</div>
				</div>

				{/* Sponsors */}
				<div className="md:col-span-1">
					<div className="font-medium mb-2">Sponsors</div>
					<ul className="flex flex-col gap-2 text-sm">
						{sponsors.map((s: any, idx: number) => (
							<li key={s.url ?? `${s.name}-${idx}`}>
								<a
									href={s.url ?? '#'}
									target="_blank"
									rel="noopener noreferrer"
									className="hover:underline flex items-center gap-2"
									aria-label={`Sponsor ${s.name}`}
								>
									{/* If sponsor provides a logo URL, show it; otherwise show name */}
									{s.logo ? (
										<img src={s.logo} alt={s.name} className="inline-block h-8 object-contain" />
									) : (
										<span>{s.name}</span>
									)}
								</a>
							</li>
						))}
					</ul>
				</div>

				{/* Contact */}
				<div className="md:col-span-1">
					<div className="font-medium mb-2">Contact</div>

					<div className="text-sm flex flex-col gap-1">
						<div className="flex items-center gap-2">
							<MapPin size={16} />
							<span>{address}</span>
						</div>
						<div className="flex items-center gap-2">
							<Phone size={16} />
							<a href={`tel:${phone}`} className="hover:underline">{phone}</a>
						</div>
						<div className="flex items-center gap-2">
							<Mail size={16} />
							<a href={`mailto:${email}`} className="hover:underline">{email}</a>
						</div>
					</div>
				</div>

				{/* Map - place in its own column and make it responsive */}
				<div className="md:col-span-1">
					<div className="font-medium mb-2">Location</div>
					<div className="w-full rounded overflow-hidden shadow-sm">
						{/* Responsive iframe wrapper */}
						<div style={{ position: 'relative', width: '100%', paddingTop: '56.25%' }}>
							<iframe
								title="TEK-UP Location map"
								src={mapSrc}
								style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', border: 0 }}
								loading="lazy"
								allowFullScreen
								referrerPolicy="no-referrer-when-downgrade"
							/>
						</div>
					</div>
				</div>
			</div>

			{/* Bottom bar */}
			<div className="container mx-auto mt-6 pt-4 border-t flex flex-col md:flex-row items-center justify-between gap-3 text-sm">
				<div className="text-muted-foreground">© {new Date().getFullYear()} {siteName}. All rights reserved.</div>
				<div className="flex items-center gap-4">
					<Link to="/privacy" className="hover:underline">Privacy</Link>
					<Link to="/terms" className="hover:underline">Terms</Link>
					<Link to="/contact" className="hover:underline">Contact</Link>
				</div>
			</div>
		</footer>
	);
};

export default Footer;
