export class PaginationDto {
    private constructor(
        public readonly page: number,
        public readonly limit: number,
    ) {}

    static create(
        page: number = 1,
        limit: number = 10,
    ): [string?, PaginationDto?] {
        if (isNaN(page) || isNaN(limit))
            return ['The page and limit must be a number'];

        if (page <= 0) return ['The page number must be grater than 0'];
        if (limit <= 0) return ['The limit number must be grater than 0'];

        return [undefined!, new PaginationDto(page, limit)];
    }
}
