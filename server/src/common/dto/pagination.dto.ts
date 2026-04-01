export class PaginationDto {
  page?: number;
  limit?: number;
  sort?: string;
  search?: string;
  priceMax?: number;
  minRating?: number;
}