using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using UniformApp.Api.Data;

namespace UniformApp.Api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize]
    public class CatalogController : ControllerBase
    {
        private readonly UniformDbContext _db;
        public CatalogController(UniformDbContext db){ _db = db; }

        [HttpGet("items")]
        public async Task<IActionResult> Items() => Ok(await _db.ClothingCatalog.Where(i=>i.IsActive).ToListAsync());

        [HttpGet("items/{id:long}/sizes")]
        public async Task<IActionResult> Sizes(long id) => Ok(await _db.SizeSets.Where(s=>s.ItemId==id).ToListAsync());
    }
}
