import type { operations } from './api/schema';
import type {
  IBookableTimeSlot,
  IBookingHistory,
  ICreateBookingRequest,
  IMasterCustomization,
  IPublicBooking,
  IPublicMasterProfile,
  IService,
  IServicePage,
} from './types';

/** Query parameters of a contract operation, derived from the generated OpenAPI types. */
type QueryOf<Op extends keyof operations> = NonNullable<operations[Op]['parameters']['query']>;

/**
 * Serialize contract-typed query parameters, skipping empty values.
 *
 * @param params - Query parameters of a contract operation.
 * @returns Query string prefixed with "?".
 */
function toQueryString<Op extends keyof operations>(params: QueryOf<Op>): string {
  const search = new URLSearchParams();
  for (const [key, value] of Object.entries(params as Record<string, unknown>)) {
    if (value !== undefined && value !== null) search.append(key, String(value));
  }
  return `?${search.toString()}`;
}

export type ApiErrorCode = 'network' | 'conflict' | 'validation' | 'generic';

export class ApiError extends Error {
  readonly statusCode: number;
  readonly errorCode: ApiErrorCode;
  readonly hasServerMessage: boolean;
  readonly response?: unknown;

  constructor(
    message: string,
    statusCode: number,
    response?: unknown,
    errorCode: ApiErrorCode = 'generic',
    hasServerMessage = false
  ) {
    super(message);
    this.name = 'ApiError';
    this.statusCode = statusCode;
    this.errorCode = errorCode;
    this.hasServerMessage = hasServerMessage;
    this.response = response;
  }
}

export class ValidationError extends ApiError {
  constructor(message: string, response?: unknown, hasServerMessage = false) {
    super(message, 422, response, 'validation', hasServerMessage);
    this.name = 'ValidationError';
  }
}

export class NotFoundError extends ApiError {
  constructor(message: string, response?: unknown) {
    super(message, 404, response, 'generic');
    this.name = 'NotFoundError';
  }
}

export class ConflictError extends ApiError {
  constructor(message: string, response?: unknown, hasServerMessage = false) {
    super(message, 409, response, 'conflict', hasServerMessage);
    this.name = 'ConflictError';
  }
}

export class ForbiddenError extends ApiError {
  constructor(message: string, response?: unknown) {
    super(message, 403, response);
    this.name = 'ForbiddenError';
  }
}

export class ServerError extends ApiError {
  constructor(message: string, response?: unknown) {
    super(message, 500, response);
    this.name = 'ServerError';
  }
}

/**
 * Resolve the base URL for API calls.
 * Server-side uses API_URL (internal network); client-side uses relative path (proxied).
 */
function getBaseUrl(): string {
  if (typeof window === 'undefined') {
    return process.env.API_URL || process.env.NEXT_PUBLIC_API_URL || '';
  }
  return process.env.NEXT_PUBLIC_API_URL || '';
}

/**
 * Thin fetch wrapper with error handling.
 */
async function apiFetch<T>(path: string, init?: RequestInit): Promise<T> {
  const baseUrl = getBaseUrl();
  const url = `${baseUrl}${path}`;

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(init?.headers as Record<string, string>),
  };

  if (typeof window === 'undefined' && process.env.INTERNAL_API_TOKEN) {
    headers['x-internal-token'] = process.env.INTERNAL_API_TOKEN;
  }

  let response: Response;
  try {
    response = await fetch(url, {
      ...init,
      headers,
    });
  } catch (networkError) {
    if (networkError instanceof ApiError) {
      throw networkError;
    }
    throw new ApiError('Network error', 0, networkError, 'network', false);
  }

  if (!response.ok) {
    interface ValidationDetail {
      loc: string[];
      msg: string;
    }

    interface ApiErrorData {
      detail?: string | ValidationDetail[];
      message?: string;
    }

    const responseData = (await response.json().catch(() => null)) as ApiErrorData | null;
    const detail = responseData?.detail;
    const serverMessage =
      responseData?.message ||
      (typeof detail === 'string' ? detail : undefined) ||
      (Array.isArray(detail)
        ? detail.map((d: ValidationDetail) => `${d.loc.join('.')}: ${d.msg}`).join('; ')
        : undefined);
    const hasServerMessage = Boolean(serverMessage);
    const message = serverMessage || response.statusText;

    const status = response.status;

    if (status === 404) {
      throw new NotFoundError(message || 'Not found', responseData);
    }

    if (status === 409) {
      throw new ConflictError(message || 'Conflict', responseData, hasServerMessage);
    }

    if (status === 400 || status === 422) {
      throw new ValidationError(message || 'Validation error', responseData, hasServerMessage);
    }

    throw new ApiError(
      message || 'Request failed',
      status,
      responseData,
      'generic',
      hasServerMessage
    );
  }

  if (response.status === 204 || response.headers.get('content-length') === '0') {
    return undefined as T;
  }

  return response.json();
}

/**
 * Fetch public master profile by token. Called server-side for SSR.
 */
export async function fetchPublicMasterProfile(masterToken: string): Promise<IPublicMasterProfile> {
  return apiFetch<IPublicMasterProfile>(
    `/api/v1/masters/${encodeURIComponent(masterToken)}/public-profile`
  );
}

/**
 * Fetch active services for a master.
 */
export async function fetchServices(masterId: number): Promise<IService[]> {
  const response = await apiFetch<IServicePage>(
    `/api/v1/services${toQueryString<'list_public_services_api_v1_services_get'>({ masterId })}`
  );
  return response.items;
}

/**
 * Fetch available dates for a master.
 */
export async function fetchAvailableDates(masterId: number): Promise<string[]> {
  return apiFetch<string[]>(
    `/api/v1/time-slots/available-dates${toQueryString<'list_available_dates_api_v1_time_slots_available_dates_get'>({ master_id: masterId })}`
  );
}

/**
 * Fetch bookable time slots for a master within an inclusive date range.
 *
 * @param masterId - Master identifier.
 * @param duration - ISO 8601 duration of the selected services.
 * @param startDate - Inclusive range start (YYYY-MM-DD).
 * @param endDate - Inclusive range end (YYYY-MM-DD); defaults to `startDate` (single day).
 * @returns Bookable time slots.
 */
export async function fetchBookableTimeSlots(
  masterId: number,
  duration: string,
  startDate: string,
  endDate: string = startDate
): Promise<IBookableTimeSlot[]> {
  return apiFetch<IBookableTimeSlot[]>(
    `/api/v1/time-slots/bookable${toQueryString<'list_bookable_slots_api_v1_time_slots_bookable_get'>(
      {
        master_id: masterId,
        duration,
        start_date: startDate,
        end_date: endDate,
      }
    )}`
  );
}

/**
 * Fetch master customization settings.
 *
 * @param masterId - Master identifier.
 * @returns Master customization settings.
 */
export async function fetchMasterCustomization(masterId: number): Promise<IMasterCustomization> {
  return apiFetch<IMasterCustomization>(`/api/v1/masters/${masterId}/customization`);
}

/**
 * Create an anonymous booking.
 */
export async function createAnonymousBooking(
  payload: ICreateBookingRequest
): Promise<IBookingHistory> {
  return apiFetch<IBookingHistory>('/api/v1/bookings/anonymous', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

/**
 * Fetch public booking details by booking token.
 */
export async function fetchPublicBooking(bookingToken: string): Promise<IPublicBooking> {
  return apiFetch<IPublicBooking>(`/api/v1/bookings/${encodeURIComponent(bookingToken)}`);
}

/**
 * Cancel a public booking by its obfuscated public token.
 */
export async function cancelPublicBooking(bookingToken: string): Promise<void> {
  await apiFetch<void>(`/api/v1/bookings/${encodeURIComponent(bookingToken)}/cancel`, {
    method: 'PATCH',
  });
}
