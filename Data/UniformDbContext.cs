using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;
using UniformApp.Api.Models;
using UniformApp.Api.Models.Domain;

namespace UniformApp.Api.Data
{
    public class UniformDbContext : IdentityDbContext<ApplicationUser, IdentityRole<Guid>, Guid>
    {
        public UniformDbContext(DbContextOptions<UniformDbContext> options) : base(options) { }

        public DbSet<ClothingItem> ClothingCatalog => Set<ClothingItem>();
        public DbSet<SizeSet> SizeSets => Set<SizeSet>();
        public DbSet<Request> Requests => Set<Request>();
        public DbSet<RequestItem> RequestItems => Set<RequestItem>();
        public DbSet<Approval> Approvals => Set<Approval>();
        public DbSet<Warehouse> Warehouses => Set<Warehouse>();
        public DbSet<Stock> Stocks => Set<Stock>();
        public DbSet<StockMovement> StockMovements => Set<StockMovement>();
        public DbSet<Notification> Notifications => Set<Notification>();
        public DbSet<AuditLog> AuditLogs => Set<AuditLog>();


        protected override void OnModelCreating(ModelBuilder b)
        {
            base.OnModelCreating(b);

            // 🔑 Khai báo khóa chính rõ ràng cho các entity không theo convention
            b.Entity<ClothingItem>().HasKey(x => x.ItemId);
            b.Entity<SizeSet>().HasKey(x => x.SizeId);
            b.Entity<Request>().HasKey(x => x.RequestId);
            b.Entity<RequestItem>().HasKey(x => x.RequestItemId);
            b.Entity<Approval>().HasKey(x => x.ApprovalId);
            b.Entity<Warehouse>().HasKey(x => x.WhId);
            b.Entity<Stock>().HasKey(x => x.StockId);
            b.Entity<StockMovement>().HasKey(x => x.MoveId);
            b.Entity<Notification>().HasKey(x => x.NotifyId);
            b.Entity<AuditLog>().HasKey(x => x.LogId);

            // 🔗 Quan hệ
            b.Entity<Request>().HasIndex(x => x.RequestNo).IsUnique();

            b.Entity<SizeSet>()
                .HasOne(s => s.Item)
                .WithMany(i => i.Sizes)
                .HasForeignKey(s => s.ItemId);

            b.Entity<RequestItem>()
                .HasOne(ri => ri.Request)
                .WithMany(r => r.Items)
                .HasForeignKey(ri => ri.RequestId);

            b.Entity<RequestItem>()
                .HasOne(ri => ri.Item)
                .WithMany()
                .HasForeignKey(ri => ri.ItemId);

            b.Entity<RequestItem>()
                .HasOne(ri => ri.Size)
                .WithMany()
                .HasForeignKey(ri => ri.SizeId);
        }

    }
}
