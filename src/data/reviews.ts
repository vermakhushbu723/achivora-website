/**
 * Clients who sent us a 5-star rating by message (list supplied by the owner,
 * 27 Dec 2026). These are not Google reviews and must not be presented as
 * such, nor put in rating schema. Add words only if the client wrote them.
 */
export interface Review {
  name: string;
  rating: 1 | 2 | 3 | 4 | 5;
}

export const REVIEWS: readonly Review[] = [
  'Ram',
  'Surendra',
  'Vinod',
  'Jagdish Prasad',
  'Meena',
  'Pratibha',
  'Pooja',
  'Monica',
  'Ankush',
  'Priyanshu',
  'Aman',
].map((name) => ({ name, rating: 5 }));
