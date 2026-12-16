/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ActivityActor } from './ActivityActor';
/**
 * An earlier text of an edited comment.
 */
export type CommentEdit = {
	/**
	 * The earlier text.
	 */
	body: string | null;
	/**
	 * When the earlier text was written: the comment's `utcCreatedAt` for its first text, the edit's time after that.
	 */
	utcEditedAt: string;
	/**
	 * Who wrote the earlier text, or null when it isn't known, as for a comment posted or edited through the API.
	 */
	actor: ActivityActor | null;
};
