/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ActivityAboutId } from './ActivityAboutId';
/**
 * Only entries about these bookings or gift cards of the order, canceled ones included: those whose `about.id` is
 * one of them. The order's own entries, without `about`, are left out. Applies with `kinds`. A malformed ID fails
 * with `INVALID_UUID`, and one that isn't a booking or gift card of the order with `BAD_REQUEST`. A cursor sent
 * with other `about` fails with `BAD_REQUEST`.
 */
export type ListOrderActivityFilterParams = Array<ActivityAboutId>;
