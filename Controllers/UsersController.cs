
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using UniformApp.Api.DTOs;
using UniformApp.Api.Models;

namespace UniformApp.Api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize]
    public class UsersController : ControllerBase
    {
        private readonly UserManager<ApplicationUser> _um;
        public UsersController(UserManager<ApplicationUser> um) { _um = um; }

        [HttpGet("me")]
        public async Task<ActionResult<ProfileVm>> Me()
        {
            var idStr = User.FindFirst("sub")?.Value;
            if (idStr == null) return Unauthorized();
            var user = await _um.FindByIdAsync(idStr);
            if (user == null) return NotFound();

            return new ProfileVm(
                user.Id, user.Email, user.FullName, user.Department,
                user.ShirtSize, user.PantSize, user.ShoeSize
            );
        }

        [HttpPut("me")]
        public async Task<IActionResult> UpdateMe(UpdateProfileDto dto)
        {
            var idStr = User.FindFirst("sub")?.Value;
            if (idStr == null) return Unauthorized();
            var user = await _um.FindByIdAsync(idStr);
            if (user == null) return NotFound();

            user.FullName = dto.FullName ?? user.FullName;
            user.Department = dto.Department ?? user.Department;
            user.ShirtSize = dto.ShirtSize;
            user.PantSize = dto.PantSize;
            user.ShoeSize = dto.ShoeSize;

            var res = await _um.UpdateAsync(user);
            if (!res.Succeeded) return BadRequest(res.Errors);
            return NoContent();
        }
    }
}
