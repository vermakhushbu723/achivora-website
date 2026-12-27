/**
 * Client reviews, copied word for word from the Google Business Profile.
 * Add one only when it can be read there. While this list is empty the home
 * page shows the "Review us on Google" invitation alone, with no rating.
 */
export interface Review {
  name: string;
  /** Company or city, if the reviewer gives one. */
  detail?: string;
  rating: 1 | 2 | 3 | 4 | 5;
  text: string;
}

export const REVIEWS: readonly Review[] = [];
