
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using UniformApp.Api.Data;

namespace UniformApp.Api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize]
    public class NotificationsController : ControllerBase
    {
        private readonly UniformDbContext _db;
        public NotificationsController(UniformDbContext db) { _db = db; }

        // GET /api/notifications?unreadOnly=true
        [HttpGet]
        public async Task<IActionResult> List([FromQuery] bool unreadOnly = false)
        {
            var email = User.FindFirst("email")?.Value ?? string.Empty;
            var q = _db.Notifications.AsQueryable().Where(n => n.To == email);
            if (unreadOnly) q = q.Where(n => n.Status != "Read");
            var list = await q.OrderByDescending(n => n.SentAt ?? DateTime.UtcNow)
                              .Take(20).ToListAsync();
            return Ok(list);
        }

        // PUT /api/notifications/{id}/read
        [HttpPut("{id:long}/read")]
        public async Task<IActionResult> MarkRead(long id)
        {
            var email = User.FindFirst("email")?.Value ?? string.Empty;
            var noti = await _db.Notifications.FirstOrDefaultAsync(n => n.NotifyId == id && n.To == email);
            if (noti == null) return NotFound();
            noti.Status = "Read";
            noti.SentAt = noti.SentAt ?? DateTime.UtcNow;
            await _db.SaveChangesAsync();
            return NoContent();
        }
    }
}
