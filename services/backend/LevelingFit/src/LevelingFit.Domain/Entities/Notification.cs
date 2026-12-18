using LevelingFit.Domain.Enums;
using System;
using System.Collections.Generic;
using System.Text;

namespace LevelingFit.Domain.Entities
{
    public class Notification
    {
        public Guid NotificationId { get; set; }
        public Guid UserId { get; set; }
        public int TemplateId { get; set; }
        public DateTime SentAt { get; set; }
        public DateTime? ReadAt { get; set; }
        public NotificationStatus Status { get; set; }

        public User User { get; set; } = null!;
        public NotificationTemplate Template { get; set; } = null!;
    }
}
