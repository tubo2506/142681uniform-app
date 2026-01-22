using Microsoft.AspNetCore.Identity;
using System;

namespace UniformApp.Api.Models
{
    public class ApplicationUser : IdentityUser<Guid>
    {
        public string? FullName { get; set; }
        public string? Department { get; set; }
        public bool IsActive { get; set; } = true;


        // ⇩ Thêm mới (thông tin cá nhân)
        public string? ShirtSize { get; set; }   // S, M, L, ...
        public string? PantSize { get; set; }   // 28, 30, 32...
        public string? ShoeSize { get; set; }   // 39, 40, 41...

    }
}
