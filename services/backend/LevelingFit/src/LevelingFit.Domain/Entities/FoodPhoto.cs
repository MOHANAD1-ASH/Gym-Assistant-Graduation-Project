using System;
using System.Collections.Generic;
using System.Text;

namespace LevelingFit.Domain.Entities
{
    public class FoodPhoto
    {
        public Guid PhotoId { get; set; }
        public Guid MealId { get; set; }
        public string ImageUrl { get; set; } = string.Empty;
        public DateTime UploadedAt { get; set; }
        public double OverallConfidence { get; set; }
        public int ProcessingMs { get; set; }

        public Meal Meal { get; set; } = null!;
    }
}
