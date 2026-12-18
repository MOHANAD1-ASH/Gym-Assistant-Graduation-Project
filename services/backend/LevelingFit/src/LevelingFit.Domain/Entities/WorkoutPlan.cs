using LevelingFit.Domain.Enums;
using System;
using System.Collections.Generic;
using System.Text;

namespace LevelingFit.Domain.Entities
{
    public class WorkoutPlan
    {
        public Guid PlanId { get; set; }
        public Guid UserId { get; set; }
        public Guid? PreviousPlanId { get; set; }        
        public DateTime GeneratedAt { get; set; }
        public Goal Goal { get; set; }
        public PlanStatus Status { get; set; }

        public User User { get; set; } = null!;
        public WorkoutPlan? PreviousPlan { get; set; }
        public ICollection<WorkoutDay> Days { get; set; } = new List<WorkoutDay>();
    }
}
