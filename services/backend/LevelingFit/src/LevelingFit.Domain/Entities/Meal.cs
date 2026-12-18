using System;
using System.Collections.Generic;
using System.Text;
using LevelingFit.Domain.Enums;
using Microsoft.AspNetCore.Http.Features;

namespace LevelingFit.Domain.Entities
{
    public class Meal
    {
        public Guid MealId { get; set; }
        public Guid UserId { get; set; }
        public Guid? ConversationId { get; set; }
        public MealType MealType { get; set; }
        public DateTime LoggedAt { get; set; }
        public MealSourceType SourceType { get; set; }

        public decimal TotalCalories => Items.Sum(item => item.Calories);
        public decimal TotalProtein => Items.Sum(item => item.Protein);
        public decimal TotalCarbs => Items.Sum(item => item.Carbs);
        public decimal TotalFat => Items.Sum(item => item.Fat);

        public User User { get; set; } = null!;
        public Conversation? Conversation { get; set; }
        public ICollection<MealItem> Items { get; set; } = new List<MealItem>();
        public ICollection<FoodPhoto> Photos { get; set; } = new List<FoodPhoto>();
    }
}
