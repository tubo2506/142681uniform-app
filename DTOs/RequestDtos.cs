using System.Collections.Generic;
using UniformApp.Api.Models.Domain;

namespace UniformApp.Api.DTOs
{
    public record RequestItemCreateDto(long ItemId, long? SizeId, int QtyRequested);
    public record RequestCreateDto(RequestType RequestType, string? Dept, string? Reason, List<RequestItemCreateDto> Items, DateOnly? NeededDate);
}
