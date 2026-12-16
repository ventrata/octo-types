/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
/**
 * The new text of a staff comment. Any other field fails with `BAD_REQUEST`.
 */
export type UpdateCommentBody = {
	/**
	 * The comment's new text. It is trimmed; a missing or blank one fails with `BAD_REQUEST`.
	 */
	body: string;
};
