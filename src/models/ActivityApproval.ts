/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ActivityAmount } from './ActivityAmount';
import type { ActivityApprovalAction } from './ActivityApprovalAction';
import type { ActivityApprovalDecidedVia } from './ActivityApprovalDecidedVia';
import type { ActivityApprovalRefundTo } from './ActivityApprovalRefundTo';
import type { ActivityApprovalStep } from './ActivityApprovalStep';
/**
 * A step of a request for a refund or a cancellation that needs an approver.
 */
export type ActivityApproval = {
	/**
	 * The approval request's ID. Every step of one request shares it.
	 */
	id: string;
	action: ActivityApprovalAction;
	step: ActivityApprovalStep;
	/**
	 * The amount to refund, for `REFUND`; otherwise null.
	 */
	amount: ActivityAmount | null;
	/**
	 * Where the refund goes, for `REFUND`; otherwise null.
	 */
	refundTo: ActivityApprovalRefundTo | null;
	/**
	 * The `uuid`s of the unit items to cancel, for a `CANCEL` of only some of them; otherwise null.
	 */
	unitItemIds: Array<string> | null;
	/**
	 * The requester's note for the approver, or null.
	 */
	note: string | null;
	/**
	 * Why the request was rejected, for `REJECTED`; otherwise null.
	 */
	decisionReason: string | null;
	/**
	 * How an `APPROVED` or `REJECTED` request was decided, or null when that isn't recorded or for other steps.
	 */
	decidedVia: ActivityApprovalDecidedVia | null;
};
