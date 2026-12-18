using System;
using System.Collections.Generic;
using System.Text;

namespace LevelingFit.Domain.Entities
{
    public class MealItem
    {
        public Guid MealId { get; set; }
        public int LineNo { get; set; }
        public int FoodId { get; set; }
        public decimal Quantity { get; set; }
        public string Unit { get; set; } = string.Empty;
        public decimal Grams { get; set; }
        public double Confidence { get; set; }           
        public bool UserCorrected { get; set; }
        public string? Assumption { get; set; }          
                                                         
        public decimal Calories { get; set; }
        public decimal Protein { get; set; }
        public decimal Carbs { get; set; }
        public decimal Fat { get; set; }

        public Meal Meal { get; set; } = null!;
        public FoodItem Food { get; set; } = null!;
    }
}
