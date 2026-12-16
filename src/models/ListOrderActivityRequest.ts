/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ActivityAboutId } from './ActivityAboutId';
import type { ActivityKind } from './ActivityKind';
export type ListOrderActivityRequest = {
	/**
	 * The order's ID.
	 */
	orderId: string;
	/**
	 * Only entries of these kinds. An unknown kind fails with `BAD_REQUEST`.
	 */
	kinds?: Array<ActivityKind>;
	/**
	 * The most entries per response, from 1 to 100. Defaults to 100.
	 */
	limit?: number;
	/**
	 * The cursor from the previous response's Octo-Next-Page header, sent with the same query. A cursor sent with other
	 * `kinds` fails with `BAD_REQUEST`.
	 */
	page?: string;
	/**
	 * Only entries about these bookings or gift cards of the order, canceled ones included: those whose `about.id` is
	 * one of them. The order's own entries, without `about`, are left out. Applies with `kinds`. A malformed ID fails
	 * with `INVALID_UUID`, and one that isn't a booking or gift card of the order with `BAD_REQUEST`. A cursor sent
	 * with other `about` fails with `BAD_REQUEST`.
	 */
	about?: Array<ActivityAboutId>;
};
