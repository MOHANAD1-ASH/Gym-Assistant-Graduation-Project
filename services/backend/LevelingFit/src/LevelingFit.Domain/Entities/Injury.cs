using System;
using System.Collections.Generic;
using System.Text;
using LevelingFit.Domain.Enums;

namespace LevelingFit.Domain.Entities
{
    public class Injury
    {
        public Guid UserId { get; set; }
        public Guid InjuryId { get; set; }
        public BodyArea BodyArea { get; set; }
        public string? Notes { get; set; }
        public bool IsActive { get; set; }
        public DateTime ReportedAt { get; set; }

        public User User { get; set; } = null!;
    }
}
