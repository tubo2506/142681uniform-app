using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Security.Claims;
using UniformApp.Api.Data;
using UniformApp.Api.DTOs;
using UniformApp.Api.Models.Domain;

namespace UniformApp.Api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize]
    public class RequestsController : ControllerBase
    {
        private readonly UniformDbContext _db;
        public RequestsController(UniformDbContext db){ _db = db; }

        [HttpPost]
        public async Task<IActionResult> Create(RequestCreateDto dto)
        {
            var uidStr = User.FindFirstValue(ClaimTypes.NameIdentifier) ?? User.FindFirst("sub")?.Value;
            if (uidStr == null) return Unauthorized();
            var uid = Guid.Parse(uidStr);
            var req = new Request{
                RequestNo = $"REQ-{DateTime.UtcNow:yyyyMMddHHmmss}-{Guid.NewGuid().ToString("N")[..6]}",
                RequestType = dto.RequestType, Dept = dto.Dept, Reason = dto.Reason,
                NeededDate = dto.NeededDate, RequestedBy = uid
            };
            foreach (var it in dto.Items){
                req.Items.Add(new RequestItem{ ItemId = it.ItemId, SizeId = it.SizeId, QtyRequested = it.QtyRequested });
            }
            _db.Requests.Add(req);
            await _db.SaveChangesAsync();
            return Ok(new { req.RequestId, req.RequestNo });
        }

        [HttpGet]
        public async Task<IActionResult> List([FromQuery] RequestState? state, [FromQuery] RequestType? type)
        {
            var q = _db.Requests.Include(r=>r.Items).AsQueryable();
            if (state.HasValue) q = q.Where(r=>r.CurrentState == state);
            if (type.HasValue) q = q.Where(r=>r.RequestType == type);
            var data = await q.OrderByDescending(r=>r.CreatedAt).Take(100).ToListAsync();
            return Ok(data);
        }

        [HttpPut("{id:long}/submit")]
        public async Task<IActionResult> Submit(long id)
        {
            var req = await _db.Requests.FindAsync(id);
            if (req == null) return NotFound();
            if (req.CurrentState != RequestState.Draft) return BadRequest("Only Draft can be submitted");
            req.CurrentState = RequestState.Submitted;
            req.SubmittedAt = DateTime.UtcNow;
            await _db.SaveChangesAsync();
            return Ok();
        }

        [HttpPut("{id:long}/approve")]
        public async Task<IActionResult> Approve(long id)
        {
            var req = await _db.Requests.FindAsync(id);
            if (req == null) return NotFound();
            req.CurrentState = RequestState.Approved;
            await _db.SaveChangesAsync();
            return Ok();
        }

        [HttpPut("{id:long}/reject")]
        public async Task<IActionResult> Reject(long id)
        {
            var req = await _db.Requests.FindAsync(id);
            if (req == null) return NotFound();
            req.CurrentState = RequestState.Rejected;
            await _db.SaveChangesAsync();
            return Ok();
        }

        [HttpPut("{id:long}/fulfill")]
        public async Task<IActionResult> Fulfill(long id)
        {
            var req = await _db.Requests.FindAsync(id);
            if (req == null) return NotFound();
            if (req.CurrentState != RequestState.Approved) return BadRequest("Only Approved can be fulfilled");
            req.CurrentState = RequestState.Fulfilled;
            await _db.SaveChangesAsync();
            return Ok();
        }
    }
}
