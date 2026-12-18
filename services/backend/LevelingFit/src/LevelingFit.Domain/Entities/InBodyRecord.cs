using System;
using System.Collections.Generic;
using System.Text;
using LevelingFit.Domain.Enums;

namespace LevelingFit.Domain.Entities
{
    public class InBodyRecord
    {
        public Guid RecordId { get; set; }
        public Guid UserId { get; set; }
        public DateTime MeasuredAt { get; set; }
        public decimal Weight { get; set; }
        public decimal? MuscleMass { get; set; }
        public decimal? BodyFatPct { get; set; }
        public decimal? water { get; set; }
        public decimal? MeasuredBmr { get; set; }
        public InBodyRecord Source { get; set; }
        public string? ReportImageUrl { get; set; }
        public bool Confirmed { get; set; }
        public decimal? Waist { get; set; }
        public decimal? Chest { get; set; }
        public decimal? Hips { get; set; }

        public User User { get; set; } = null!;
        public ICollection<NutritionTarget> NutritionTargets { get; set; } = new List<NutritionTarget>();
    }
}
