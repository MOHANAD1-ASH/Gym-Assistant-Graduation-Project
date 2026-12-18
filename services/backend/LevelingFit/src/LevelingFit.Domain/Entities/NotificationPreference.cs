using LevelingFit.Domain.Enums;
using System;
using System.Collections.Generic;
using System.Text;

namespace LevelingFit.Domain.Entities
{
    public class NotificationPreference
    {
        public Guid UserId { get; set; }
        public NotificationType NotificationType { get; set; }
        public bool IsEnabled { get; set; }
        public TimeOnly? PreferredTime { get; set; }
        public int MaxPerDay { get; set; }

        public User User { get; set; } = null!;
    }
}
