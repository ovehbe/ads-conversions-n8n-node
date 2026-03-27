import { createHash } from 'crypto';

export function sha256Hash(value: string): string {
	return createHash('sha256').update(value).digest('hex');
}

export function normalizeAndHashEmail(email: string): string {
	const normalized = email.trim().toLowerCase();
	return sha256Hash(normalized);
}

export function normalizeAndHashPhone(phone: string): string {
	const normalized = phone.replace(/[^0-9]/g, '');
	return sha256Hash(normalized);
}

export function normalizeAndHashName(name: string): string {
	const normalized = name.trim().toLowerCase();
	return sha256Hash(normalized);
}

export function normalizeAndHashCity(city: string): string {
	const normalized = city.trim().toLowerCase().replace(/[^a-z\u00C0-\u024F]/g, '');
	return sha256Hash(normalized);
}

export function normalizeAndHashState(state: string): string {
	const normalized = state.trim().toLowerCase().replace(/[^a-z0-9]/g, '');
	return sha256Hash(normalized);
}

export function normalizeAndHashZip(zip: string): string {
	const normalized = zip.trim().toLowerCase().replace(/[\s-]/g, '');
	return sha256Hash(normalized);
}

export function normalizeAndHashCountry(country: string): string {
	const normalized = country.trim().toLowerCase();
	return sha256Hash(normalized);
}

export function normalizeAndHashGender(gender: string): string {
	const normalized = gender.trim().toLowerCase().charAt(0);
	return sha256Hash(normalized);
}

export function normalizeAndHashDob(dob: string): string {
	const normalized = dob.replace(/[^0-9]/g, '');
	return sha256Hash(normalized);
}

/**
 * Builds the Facebook user_data object with hashed PII fields.
 * Non-PII fields (fbc, fbp, client_ip_address, client_user_agent) are passed through unhashed.
 */
export function buildFacebookUserData(params: {
	email?: string;
	phone?: string;
	firstName?: string;
	lastName?: string;
	city?: string;
	state?: string;
	zip?: string;
	country?: string;
	dateOfBirth?: string;
	gender?: string;
	externalId?: string;
	fbc?: string;
	fbp?: string;
	clientIpAddress?: string;
	clientUserAgent?: string;
}): Record<string, string | string[]> {
	const userData: Record<string, string | string[]> = {};

	if (params.email) userData.em = [normalizeAndHashEmail(params.email)];
	if (params.phone) userData.ph = [normalizeAndHashPhone(params.phone)];
	if (params.firstName) userData.fn = [normalizeAndHashName(params.firstName)];
	if (params.lastName) userData.ln = [normalizeAndHashName(params.lastName)];
	if (params.city) userData.ct = [normalizeAndHashCity(params.city)];
	if (params.state) userData.st = [normalizeAndHashState(params.state)];
	if (params.zip) userData.zp = [normalizeAndHashZip(params.zip)];
	if (params.country) userData.country = [normalizeAndHashCountry(params.country)];
	if (params.dateOfBirth) userData.db = [normalizeAndHashDob(params.dateOfBirth)];
	if (params.gender) userData.ge = [normalizeAndHashGender(params.gender)];
	if (params.externalId) userData.external_id = [sha256Hash(params.externalId)];
	if (params.fbc) userData.fbc = params.fbc;
	if (params.fbp) userData.fbp = params.fbp;
	if (params.clientIpAddress) userData.client_ip_address = params.clientIpAddress;
	if (params.clientUserAgent) userData.client_user_agent = params.clientUserAgent;

	return userData;
}

/**
 * Builds Google Ads user identifiers array with hashed values for enhanced conversions.
 */
export function buildGoogleAdsUserIdentifiers(params: {
	email?: string;
	phone?: string;
	firstName?: string;
	lastName?: string;
	streetAddress?: string;
	city?: string;
	state?: string;
	country?: string;
	postalCode?: string;
}): Array<Record<string, unknown>> {
	const identifiers: Array<Record<string, unknown>> = [];

	if (params.email) {
		identifiers.push({
			hashedEmail: normalizeAndHashEmail(params.email),
		});
	}

	if (params.phone) {
		identifiers.push({
			hashedPhoneNumber: normalizeAndHashPhone(params.phone),
		});
	}

	const addressParts: Record<string, string> = {};
	if (params.firstName) addressParts.hashedFirstName = normalizeAndHashName(params.firstName);
	if (params.lastName) addressParts.hashedLastName = normalizeAndHashName(params.lastName);
	if (params.streetAddress) addressParts.hashedStreetAddress = sha256Hash(params.streetAddress.trim().toLowerCase());
	if (params.city) addressParts.city = params.city;
	if (params.state) addressParts.state = params.state;
	if (params.country) addressParts.countryCode = params.country;
	if (params.postalCode) addressParts.postalCode = params.postalCode;

	if (Object.keys(addressParts).length > 0) {
		identifiers.push({ addressInfo: addressParts });
	}

	return identifiers;
}
