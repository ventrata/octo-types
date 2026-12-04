/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
/**
 * A staff comment on an order or on one of its bookings. Exactly one of `orderId` and `bookingId` is required: both or
 * neither fails with `BAD_REQUEST`.
 */
export type CreateCommentBody = {
	/**
	 * The comment's text. It is trimmed; a blank one fails with `BAD_REQUEST`.
	 */
	body: string;
	/**
	 * The order to comment on, by its ID. A malformed ID fails with `INVALID_UUID`, an unknown one with
	 * `INVALID_ORDER_ID`.
	 */
	orderId?: string;
	/**
	 * The booking to comment on, by its UUID. A malformed UUID fails with `INVALID_UUID`, an unknown one with
	 * `INVALID_BOOKING_UUID`.
	 */
	bookingId?: string;
};
