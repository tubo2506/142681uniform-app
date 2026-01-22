using System.ComponentModel.DataAnnotations;

namespace UniformApp.Api.Models.Domain
{
    public enum RequestType { NewEmployee, OfficeEmployee, Visitor, ChangeRequest }
    public enum RequestState { Draft, Submitted, Approved, Rejected, Fulfilled, Closed }

    public class ClothingItem
    {
        public long ItemId { get; set; }
        [MaxLength(50)] public string Code { get; set; } = string.Empty;
        [MaxLength(200)] public string Name { get; set; } = string.Empty;
        [MaxLength(50)] public string Category { get; set; } = string.Empty; // Shirt/Pant/Shoes
        public bool IsActive { get; set; } = true;
        public ICollection<SizeSet> Sizes { get; set; } = new List<SizeSet>();
    }

    public class SizeSet
    {
        public long SizeId { get; set; }
        public long ItemId { get; set; }
        [MaxLength(30)] public string SizeLabel { get; set; } = string.Empty; // S, M, 40, 41…
        public string? Notes { get; set; }
        public ClothingItem? Item { get; set; }
    }

    public class Request
    {
        public long RequestId { get; set; }
        [MaxLength(30)] public string RequestNo { get; set; } = string.Empty;
        public RequestType RequestType { get; set; }
        public RequestState CurrentState { get; set; } = RequestState.Draft;
        public Guid RequestedBy { get; set; }
        [MaxLength(200)] public string? Dept { get; set; }
        public DateOnly? NeededDate { get; set; }
        [MaxLength(500)] public string? Reason { get; set; }
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
        public DateTime? SubmittedAt { get; set; }
        public DateTime? ClosedAt { get; set; }
        public ICollection<RequestItem> Items { get; set; } = new List<RequestItem>();
        public ICollection<Approval> Approvals { get; set; } = new List<Approval>();
    }

    public class RequestItem
    {
        public long RequestItemId { get; set; }
        public long RequestId { get; set; }
        public long ItemId { get; set; }
        public long? SizeId { get; set; }
        public int QtyRequested { get; set; }
        public int? QtyApproved { get; set; }
        public int? QtyIssued { get; set; }
        public Request? Request { get; set; }
        public ClothingItem? Item { get; set; }
        public SizeSet? Size { get; set; }
    }

    public class Approval
    {
        public long ApprovalId { get; set; }
        public long RequestId { get; set; }
        public int StepNo { get; set; }
        public Guid ApproverId { get; set; }
        [MaxLength(10)] public string? Decision { get; set; } // Approved | Rejected
        [MaxLength(500)] public string? Comment { get; set; }
        public DateTime? DecidedAt { get; set; }
        public Request? Request { get; set; }
    }

    public class Warehouse { public int WhId { get; set; } public string Name { get; set; } = string.Empty; }

    public class Stock { public long StockId { get; set; } public int WhId { get; set; } public long ItemId { get; set; } public long? SizeId { get; set; } public int OnHand { get; set; } }

    public class StockMovement
    {
        public long MoveId { get; set; }
        public int WhId { get; set; }
        public long ItemId { get; set; }
        public long? SizeId { get; set; }
        public int Qty { get; set; }
        [MaxLength(20)] public string Type { get; set; } = "Issue"; // Issue/Adjust/Inbound
        public long? RefRequestItemId { get; set; }
        public Guid MovedBy { get; set; }
        public DateTime MovedAt { get; set; } = DateTime.UtcNow;
    }

    public class Notification
    {
        public long NotifyId { get; set; }
        [MaxLength(20)] public string Channel { get; set; } = "Email";
        [MaxLength(200)] public string To { get; set; } = string.Empty;
        [MaxLength(200)] public string Subject { get; set; } = string.Empty;
        public string Body { get; set; } = string.Empty;
        [MaxLength(20)] public string Status { get; set; } = "Queued";
        public DateTime? SentAt { get; set; }
        public long? RefRequestId { get; set; }
    }

    public class AuditLog
    {
        public long LogId { get; set; }
        [MaxLength(50)] public string Entity { get; set; } = string.Empty;
        public string EntityId { get; set; } = string.Empty;
        [MaxLength(20)] public string Action { get; set; } = string.Empty;
        public string? DataBefore { get; set; }
        public string? DataAfter { get; set; }
        public Guid ActorId { get; set; }
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    }
}
