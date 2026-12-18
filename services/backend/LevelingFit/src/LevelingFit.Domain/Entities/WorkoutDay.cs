using System;
using System.Collections.Generic;
using System.Text;

namespace LevelingFit.Domain.Entities
{
    public class WorkoutDay
    {
        public Guid PlanId { get; set; }
        public int DayNo { get; set; }
        public DayOfWeek DayOfWeek { get; set; }
        public string Focus { get; set; } = string.Empty; 

        public WorkoutPlan Plan { get; set; } = null!;
        public ICollection<WorkoutDayExercise> Exercises { get; set; } = new List<WorkoutDayExercise>();
        public ICollection<WorkoutSession> Sessions { get; set; } = new List<WorkoutSession>();
    }
}
