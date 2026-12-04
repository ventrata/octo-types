/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ActivityMoneyCard } from './ActivityMoneyCard';
import type { ActivityMoneyMethod } from './ActivityMoneyMethod';
/**
 * Where a refund goes.
 */
export type ActivityApprovalRefundTo = {
	method: ActivityMoneyMethod;
	/**
	 * The card, for the `CARD` method; otherwise null.
	 */
	card: ActivityMoneyCard | null;
};
