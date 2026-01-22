namespace UniformApp.Api.DTOs
{
    public record RegisterDto(string Email, string Password, string? FullName, string? Department);
    public record LoginDto(string Email, string Password);
}
