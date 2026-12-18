using System;
using System.Collections.Generic;
using System.Text;
using LevelingFit.Domain.Enums;

namespace LevelingFit.Domain.Entities
{
    public class FoodItem
    {
        public int FoodId { get; set; }
        public string Name { get; set; } = string.Empty;
        public FoodSource Source { get; set; }           
        public decimal ServingSize { get; set; }
        public string ServingUnit { get; set; } = string.Empty;
        public bool IsActive { get; set; }

        public ICollection<MealItem> MealItems { get; set; } = new List<MealItem>();
    }
}
