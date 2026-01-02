export const SITE_SETTINGS_KEY = 'siteSettings';
export const SITE_SPONSORS_KEY = 'siteSponsors';

/**
 * Persist site settings and notify other windows/components.
 * settings: an object containing any keys you want (name, tagline, sponsors, address, phone, email, etc.)
 */
export function saveSiteSettings(settings: any) {
	try {
		localStorage.setItem(SITE_SETTINGS_KEY, JSON.stringify(settings ?? {}));
		// If sponsors are present, keep them in the dedicated key too (used by Footer/LogoLoop)
		if (settings?.sponsors) {
			try {
				localStorage.setItem(SITE_SPONSORS_KEY, JSON.stringify(settings.sponsors));
			} catch {
				// ignore sponsor storage errors
			}
			// notify same-window listeners about sponsors
			window.dispatchEvent(new CustomEvent('sponsors-updated', { detail: settings.sponsors }));
		}
	} catch {
		// ignore storage errors
	}
	// notify same-window listeners about full settings
	window.dispatchEvent(new CustomEvent('site-settings-updated', { detail: settings ?? {} }));
}

/** Read persisted settings (or null) */
export function getSiteSettings(): any | null {
	try {
		const raw = localStorage.getItem(SITE_SETTINGS_KEY);
		return raw ? JSON.parse(raw) : null;
	} catch {
		return null;
	}
}

/**
 * Subscribe to updates. callback receives the parsed settings object (or null).
 * Returns an unsubscribe function.
 */
export function subscribeSiteSettings(callback: (settings: any | null) => void): () => void {
	const onCustom = (e: any) => callback(e?.detail ?? null);
	const onStorage = (e: StorageEvent) => {
		if (e.key === SITE_SETTINGS_KEY) {
			try {
				callback(e.newValue ? JSON.parse(e.newValue) : null);
			} catch {
				callback(null);
			}
		}
	};

	window.addEventListener('site-settings-updated', onCustom as EventListener);
	window.addEventListener('storage', onStorage);

	// initial call
	try {
		callback(getSiteSettings());
	} catch {
		callback(null);
	}

	return () => {
		window.removeEventListener('site-settings-updated', onCustom as EventListener);
		window.removeEventListener('storage', onStorage);
	};
}
