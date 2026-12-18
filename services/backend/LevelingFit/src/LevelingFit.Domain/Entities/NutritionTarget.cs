using System;
using System.Collections.Generic;
using System.Text;

namespace LevelingFit.Domain.Entities
{
    public class NutritionTarget
    {
        public Guid TargetId { get; set; }
        public Guid UserId { get; set; }
        public Guid? InBodyRecordId { get; set; }        
        public DateTime EffectiveFrom { get; set; }
        public decimal Bmr { get; set; }                 
        public decimal Tdee { get; set; }                
        public decimal Calories { get; set; }
        public decimal Protein { get; set; }             
        public decimal Carbs { get; set; }               
        public decimal Fat { get; set; }                 

        public User User { get; set; } = null!;
        public InBodyRecord? InBodyRecord { get; set; }
    }
}
