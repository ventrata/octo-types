/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
/**
 * The query of `GET /orders/summary`: the same parameters as `GET /orders`, which select the same orders and fail
 * with the same errors. There is no paging: the figures cover every matching order.
 */
export type OrdersSummaryQueryParams = {
	/**
	 * Free text. An order is listed when the text matches, at once, its ID; its reference; its voucher code; its
	 * customer's email address, code or mobile number, or the start of their first or last name, or part of their
	 * company; or, for four digits, the last four digits of a card that paid for it.
	 *
	 * The ID, email address, code, mobile number and card digits must match exactly. The reference matches whole, in any
	 * case, without dashes and with `O` for `0` and `I` or `L` for `1`; the voucher code matches whole, in any case. Either
	 * matches in part only with the SQL wildcards `%` and `_` (`%4K2Q%` is any reference containing `4K2Q`). The voucher
	 * code, names and company need at least three characters.
	 *
	 * `search` combines with the other query parameters and `filters`: an order is listed only when it meets them too.
	 * With `search`, none of the other query parameters is required, and unconfirmed orders are listed too.
	 */
	search?: string;
	contactEmailAddress?: string;
	contactLastName?: string;
	contactPhoneNumber?: string;
	supplierReference?: string;
	utcCreatedAtEnd?: string;
	utcCreatedAtStart?: string;
	utcUpdatedAtEnd?: string;
	utcUpdatedAtStart?: string;
	/**
	 * A JSON object of conditions, applied on top of the other query parameters. An order is listed when it meets every
	 * condition. With `filters`, none of the other query parameters is required.
	 *
	 * A condition is `{ "<field>": { "<operator>": <value> } }`. Strings take the operators `equals`, `not_equals`, `in`,
	 * `not_in`, `is_null`, `contains`, `starts_with` and `ends_with`; `in` and `not_in` take a list. Booleans take
	 * `equals`, `not_equals`, `in`, `not_in` and `is_null`, with `true` or `false`. Numbers take `equals`, `not_equals`,
	 * `in`, `not_in`, `is_null`, `greater_than`, `greater_than_or_equal`, `less_than` and `less_than_or_equal`.
	 *
	 * The order's own fields include:
	 *
	 * - `confirmed`: a boolean, `true` once the order is confirmed. Unlike the created, updated and contact query parameters,
	 * `filters` also lists unconfirmed orders unless it has this condition.
	 * - `balance`, `paid` and `refunded`: numbers, the amount still due, paid and refunded, in the order's currency and in
	 * its major unit (`12.5` is 12.50), not in the minor units of `pricing`.
	 *
	 * An order with a balance due:
	 *
	 * `{ "balance": { "greater_than": 0 } }`
	 *
	 * A condition on the order's bookings names the `bookings` association and how many of them must match: `any`,
	 * `none` or `all`. An order with any booking in a status:
	 *
	 * `{ "bookings": { "any": { "status": { "in": ["confirmed", "balance_due"] } } } }`
	 *
	 * An order with any booking for one of several products, so an order with bookings for two products matches either:
	 *
	 * `{ "bookings": { "any": { "product_id": { "in": ["<product id>", "<product id>"] } } } }`
	 *
	 * A booking's `booking_type` is `individual` (a standalone booking), `package` (a package booking) or `option` (a
	 * booking inside a package). Another value fails with `BAD_REQUEST`. An order with a package booking:
	 *
	 * `{ "bookings": { "any": { "booking_type": { "equals": "package" } } } }`
	 *
	 * A booking's `tour_time` is its departure's local time of day, as a zero-padded `HH:MM` or `HH:MM:SS` (with up to six
	 * decimals), compared as a time, and takes the same operators as numbers. A time in another form, such as `9:00`,
	 * fails with `BAD_REQUEST` and "Invalid TimeOfDay value". An untimed (all-day) or open-dated booking has no
	 * `tour_time`: `equals`, `in` without `null` and the ordering operators never match it, `not_equals` and `not_in`
	 * without `null` always do, and `is_null` with `true` finds it. Both ends of a window can share one object, and both
	 * are inclusive. An order with any booking departing from 09:00 to 14:15:
	 *
	 * `{ "bookings": { "any": { "tour_time": { "greater_than_or_equal": "09:00", "less_than_or_equal": "14:15" } } } }`
	 *
	 * ID fields such as `product_id` take UUIDs. An unknown ID matches no orders, and so does `in` with an empty list. A
	 * value that isn't a UUID fails with `BAD_REQUEST` and "Invalid UUID".
	 *
	 * Booking statuses here are the dashboard's own, not OCTO's: `pending`, `expired`, `balance_due`, `confirmed`,
	 * `cancelled`, `part_redeemed`, `redeemed`, `upgraded`, `duplicate`, `noshow`, `pending_confirmation`, `rejected`,
	 * `quote`, `fraud`, `disputed`, `part_checked_in`, `checked_in`. OCTO's `CONFIRMED` is `confirmed`, `balance_due`,
	 * `part_checked_in` and `checked_in`; its `CANCELLED` is `cancelled`, `duplicate`, `fraud` and `disputed`.
	 *
	 * Conditions combine under `and` or `or`, each taking a list, and `not` negates one:
	 *
	 * `{ "and": [{ "bookings": { "any": { "status": { "in": ["confirmed"] } } } }, { "bookings": { "any": { "product_id": { "in": ["<product id>", "<product id>"] } } } }] }`
	 *
	 * A value that isn't a JSON object fails with `BAD_REQUEST` and "Filters must be a JSON object".
	 */
	filters?: string;
};
