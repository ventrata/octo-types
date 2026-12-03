/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { BookingContact } from './BookingContact';
import type { SettlementMethod } from './SettlementMethod';
export type UpdateOrderBody = {
	/**
	 * Optional expiration duration for the order, in minutes.
	 */
	expirationMinutes?: number;
	/**
	 * Whether to send a receipt to the customer's email.
	 */
	emailReceipt?: boolean;
	/**
	 * Contact information for the order.
	 */
	contact?: BookingContact;
	quote?: boolean;
	settlementMethod?: SettlementMethod;
	notes?: string | null;
	/**
	 * Replaces the order's public note. The text is trimmed; an empty string or null deletes the note. Left out, the
	 * note doesn't change. Writing the note's current text changes nothing.
	 */
	publicNote?: string | null;
	/**
	 * Replaces the order's private note, as `publicNote` does the public one.
	 */
	privateNote?: string | null;
	/**
	 * Optional ISO 4217 currency code for the order.
	 */
	currency?: string;
};
