namespace UniformApp.Api.DTOs
{

    public record ProfileVm(
            Guid Id, string? Email, string? FullName, string? Department,
            string? ShirtSize, string? PantSize, string? ShoeSize
        );

    public record UpdateProfileDto(
        string? FullName, string? Department,
        string? ShirtSize, string? PantSize, string? ShoeSize
    );
}
